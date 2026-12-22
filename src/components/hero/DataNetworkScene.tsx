import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface PointerNormalized {
  x: number;
  y: number;
  active: boolean;
}

interface DataNetworkSceneProps {
  pointerRef: MutableRefObject<PointerNormalized>;
  nodeCount: number;
  reducedMotion: boolean;
}

interface NodeSeed {
  baseX: number;
  baseY: number;
  baseZ: number;
  phase: number;
  speed: number;
  amplitude: number;
  baseScale: number;
  isHub: boolean;
}

const CONNECTION_DISTANCE = 1.62;
const CURSOR_RADIUS = 1.9;
const MAX_EDGES = 260;

// Deterministic PRNG so the constellation is balanced on every load
function createSeededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function DataNetworkScene({
  pointerRef,
  nodeCount,
  reducedMotion,
}: DataNetworkSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const linesGeometryRef = useRef<THREE.BufferGeometry>(null);

  const seeds = useMemo<NodeSeed[]>(() => {
    const rand = createSeededRandom(4207);
    const list: NodeSeed[] = [];

    for (let i = 0; i < nodeCount; i++) {
      // Fibonacci sphere distribution with radial variation for an intentional data graph
      const t = (i + 0.5) / nodeCount;
      const phi = Math.acos(1 - 2 * t);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 1.15 + rand() * 1.45;

      const baseX = radius * Math.sin(phi) * Math.cos(theta) * 1.25;
      const baseY = radius * Math.cos(phi) * 0.92;
      const baseZ = radius * Math.sin(phi) * Math.sin(theta) * 0.95;

      const isHub = i % 7 === 0;
      list.push({
        baseX,
        baseY,
        baseZ,
        phase: rand() * Math.PI * 2,
        speed: 0.35 + rand() * 0.45,
        amplitude: 0.08 + rand() * 0.1,
        baseScale: isHub ? 0.068 : 0.036 + rand() * 0.02,
        isHub,
      });
    }
    return list;
  }, [nodeCount]);

  // Pre-allocated buffers — zero allocations inside useFrame
  const positionsArray = useMemo(() => new Float32Array(nodeCount * 3), [nodeCount]);
  const linePositions = useMemo(() => new Float32Array(MAX_EDGES * 2 * 3), []);
  const lineColors = useMemo(() => new Float32Array(MAX_EDGES * 2 * 3), []);

  const scratch = useMemo(
    () => ({
      dummy: new THREE.Object3D(),
      color: new THREE.Color(),
      slateColor: new THREE.Color('#64748B'),
      hubColor: new THREE.Color('#94A3B8'),
      cyanColor: new THREE.Color('#38C6D9'),
      edgeBase: new THREE.Color('#334155'),
      edgeActive: new THREE.Color('#38C6D9'),
      cursorSmooth: new THREE.Vector3(0, 0, 0),
      targetRotX: 0,
      targetRotY: 0,
    }),
    []
  );

  // Reusable function to compute node transforms and proximity edges for a given time
  const updateNetwork = (elapsed: number, delta: number) => {
    const mesh = instancedRef.current;
    const lineGeo = linesGeometryRef.current;
    const group = groupRef.current;
    if (!mesh || !lineGeo || !group) return;

    const pointer = pointerRef.current;
    const lerpFactor = reducedMotion ? 1 : 1 - Math.exp(-Math.min(delta, 0.05) * 6);

    const targetCursorX = pointer.active ? pointer.x * 2.7 : 0;
    const targetCursorY = pointer.active ? pointer.y * 1.9 : 0;
    scratch.cursorSmooth.x += (targetCursorX - scratch.cursorSmooth.x) * lerpFactor;
    scratch.cursorSmooth.y += (targetCursorY - scratch.cursorSmooth.y) * lerpFactor;

    if (!reducedMotion) {
      scratch.targetRotY = elapsed * 0.09 + (pointer.active ? pointer.x * 0.28 : 0);
      scratch.targetRotX = pointer.active ? -pointer.y * 0.2 : Math.sin(elapsed * 0.25) * 0.06;
      group.rotation.y += (scratch.targetRotY - group.rotation.y) * lerpFactor;
      group.rotation.x += (scratch.targetRotX - group.rotation.x) * lerpFactor;
    }

    const cx = scratch.cursorSmooth.x;
    const cy = scratch.cursorSmooth.y;

    for (let i = 0; i < nodeCount; i++) {
      const seed = seeds[i];
      const driftX = reducedMotion ? 0 : Math.sin(elapsed * seed.speed + seed.phase) * seed.amplitude;
      const driftY = reducedMotion ? 0 : Math.cos(elapsed * seed.speed * 0.85 + seed.phase) * seed.amplitude;
      const driftZ = reducedMotion ? 0 : Math.sin(elapsed * seed.speed * 0.65 + seed.phase * 1.3) * seed.amplitude;

      let x = seed.baseX + driftX;
      let y = seed.baseY + driftY;
      const z = seed.baseZ + driftZ;

      const dx = cx - x;
      const dy = cy - y;
      const distSq = dx * dx + dy * dy;
      let influence = 0;

      if (pointer.active && !reducedMotion && distSq < CURSOR_RADIUS * CURSOR_RADIUS) {
        const dist = Math.sqrt(distSq);
        influence = 1 - dist / CURSOR_RADIUS;
        // Subtle magnetic pull toward cursor
        x += dx * influence * 0.14;
        y += dy * influence * 0.14;
      }

      positionsArray[i * 3] = x;
      positionsArray[i * 3 + 1] = y;
      positionsArray[i * 3 + 2] = z;

      const scale = seed.baseScale * (1 + influence * 0.65);
      scratch.dummy.position.set(x, y, z);
      scratch.dummy.scale.setScalar(scale);
      scratch.dummy.updateMatrix();
      mesh.setMatrixAt(i, scratch.dummy.matrix);

      const baseCol = seed.isHub ? scratch.hubColor : scratch.slateColor;
      scratch.color.copy(baseCol).lerp(scratch.cyanColor, seed.isHub ? Math.max(0.45, influence) : influence);
      mesh.setColorAt(i, scratch.color);
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

    // Build proximity edges within fixed MAX_EDGES budget
    let edgeIndex = 0;
    const maxDistSq = CONNECTION_DISTANCE * CONNECTION_DISTANCE;

    for (let i = 0; i < nodeCount && edgeIndex < MAX_EDGES; i++) {
      const ax = positionsArray[i * 3];
      const ay = positionsArray[i * 3 + 1];
      const az = positionsArray[i * 3 + 2];

      for (let j = i + 1; j < nodeCount && edgeIndex < MAX_EDGES; j++) {
        const bx = positionsArray[j * 3];
        const by = positionsArray[j * 3 + 1];
        const bz = positionsArray[j * 3 + 2];

        const dx = ax - bx;
        const dy = ay - by;
        const dz = az - bz;
        const dSq = dx * dx + dy * dy + dz * dz;

        if (dSq < maxDistSq) {
          const offset = edgeIndex * 6;
          linePositions[offset] = ax;
          linePositions[offset + 1] = ay;
          linePositions[offset + 2] = az;
          linePositions[offset + 3] = bx;
          linePositions[offset + 4] = by;
          linePositions[offset + 5] = bz;

          const midX = (ax + bx) * 0.5;
          const midY = (ay + by) * 0.5;
          const cDistSq = (midX - cx) * (midX - cx) + (midY - cy) * (midY - cy);
          const cursorBoost =
            pointer.active && !reducedMotion && cDistSq < CURSOR_RADIUS * CURSOR_RADIUS
              ? 1 - Math.sqrt(cDistSq) / CURSOR_RADIUS
              : 0;

          const proximityFade = 1 - Math.sqrt(dSq) / CONNECTION_DISTANCE;
          const mix = Math.min(1, cursorBoost * 0.9 + (seeds[i].isHub && seeds[j].isHub ? 0.35 : 0));

          scratch.color.copy(scratch.edgeBase).lerp(scratch.edgeActive, mix);
          const intensity = 0.35 + proximityFade * 0.65;

          lineColors[offset] = scratch.color.r * intensity;
          lineColors[offset + 1] = scratch.color.g * intensity;
          lineColors[offset + 2] = scratch.color.b * intensity;
          lineColors[offset + 3] = scratch.color.r * intensity;
          lineColors[offset + 4] = scratch.color.g * intensity;
          lineColors[offset + 5] = scratch.color.b * intensity;

          edgeIndex++;
        }
      }
    }

    lineGeo.setDrawRange(0, edgeIndex * 2);
    const posAttr = lineGeo.getAttribute('position') as THREE.BufferAttribute;
    const colAttr = lineGeo.getAttribute('color') as THREE.BufferAttribute;
    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
  };

  // Initial static placement (important for reduced-motion / demand frameloop)
  useEffect(() => {
    updateNetwork(0, 0.016);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodeCount, reducedMotion]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    updateNetwork(state.clock.elapsedTime, delta);
  });

  return (
    <group ref={groupRef}>
      <instancedMesh ref={instancedRef} args={[undefined, undefined, nodeCount]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>

      <lineSegments>
        <bufferGeometry ref={linesGeometryRef}>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[lineColors, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.55}
          depthWrite={false}
          toneMapped={false}
        />
      </lineSegments>
    </group>
  );
}
