import {
  Component,
  Suspense,
  useEffect,
  useState,
  type ErrorInfo,
  type MutableRefObject,
  type ReactNode,
} from 'react';
import { Canvas } from '@react-three/fiber';
import { DataNetworkScene, type PointerNormalized } from './DataNetworkScene';
import { NetworkFallbackSvg } from './NetworkFallbackSvg';

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Graceful fallback handled by render
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface DataNetworkCanvasProps {
  pointerRef: MutableRefObject<PointerNormalized>;
  inViewport: boolean;
  reducedMotion: boolean;
}

export function DataNetworkCanvas({
  pointerRef,
  inViewport,
  reducedMotion,
}: DataNetworkCanvasProps) {
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsCompact(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const nodeCount = isCompact ? 36 : 64;
  const frameloop = reducedMotion || !inViewport ? 'demand' : 'always';

  return (
    <SceneErrorBoundary fallback={<NetworkFallbackSvg />}>
      <div
        className="relative h-full w-full select-none"
        style={{ pointerEvents: 'none' }}
        aria-hidden="true"
      >
        <Suspense
          fallback={
            <div className="flex h-full w-full items-center justify-center rounded-[16px] border border-white/[0.06] bg-[#0D0F16]">
              <span className="font-mono text-xs text-[#64748B]">
                Inicializando grafo 3D...
              </span>
            </div>
          }
        >
          <Canvas
            dpr={isCompact ? 1 : [1, 1.5]}
            frameloop={frameloop}
            camera={{ position: [0, 0, 6.2], fov: 42, near: 0.1, far: 30 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            fallback={<NetworkFallbackSvg />}
          >
            <DataNetworkScene
              pointerRef={pointerRef}
              nodeCount={nodeCount}
              reducedMotion={reducedMotion}
            />
          </Canvas>
        </Suspense>
      </div>
    </SceneErrorBoundary>
  );
}
