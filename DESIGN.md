# DESIGN.md — Portfolio Profesional (Fran Morales)

> **Propuesta de arquitectura, sistema de tokens, dirección visual, escena 3D y micro-interacciones.**
> Basado en `content.md` y guiado por las skills `frontend-design`, `design-taste-frontend`, `emil-design-eng` y `3d-web-experience`.

---

## 1. Dirección de Arte y Posicionamiento

- **Sujeto y audiencia:** Portfolio técnico de **Francisco José Morales Estévez (Fran Morales)** — *Data & Desarrollador Web Frontend* (Granada, España), dirigido a equipos de ingeniería, CTOs y tech leads que buscan un perfil híbrido capaz de unir **analítica/ingeniería de datos (Python, SQL, Power BI, IA)** con **producto frontend rápido y visual (React, JS, PHP)**.
- **Concepto visual:** *Cyber-minimalismo de telemetría* — una interfaz oscura de precisión, inspirada en herramientas de observabilidad de datos y editores técnicos modernos, donde la estructura geométrica y el contraste tipográfico hacen el trabajo pesado en lugar de los adornos.
- **Un único elemento protagonista:** La escena 3D del Hero (una red de nodos y enlaces de datos procedural, ligera y reactiva al cursor) que materializa el puente *Datos → Interfaz* sin competir con la legibilidad del titular ni bloquear el scroll.

### Revisión crítica (Anti-clichés antes de programar)

| Patrón genérico evitado | Decisión tomada para este portfolio |
| --- | --- |
| 3 tarjetas idénticas en fila para servicios o proyectos | **Bento Grid asimétrico** de 12 columnas con jerarquía de tamaños (`7+5`, `5+7`, `4+8`), densidades distintas y radios diferenciados según jerarquía. |
| Resaltar una palabra del titular con gradiente o cursiva | Titular limpio en una sola familia geométrica, con jerarquía por escala y peso; el contraste viene del espacio negativo y la métrica. |
| Numeración decorativa (`01 / 02 / 03`) y etiquetas `ALL-CAPS` en cada bloque | Sin numeración arbitraria (solo años reales en la cronología de experiencia y formación); etiquetas en *sentence case* o monospace técnico puntual solo donde aporta contexto de sistema. |
| Glows de neón púrpura/verde ácido y `hover:scale` en cada tarjeta | Un único acento cian arquitectónico de baja saturación (`#38C6D9`), bordes translúcidos de `1px` y estados `:hover` discretos restringidos a `@media (hover: hover) and (pointer: fine)`. |
| Animaciones de entrada repetitivas en cada sección | Una sola entrada coreografiada en el Hero; en el resto de la página, transiciones cortas (`< 240ms`) ligadas a acciones reales del usuario. |

---

## 2. Sistema de Tokens (`tokens.css` + `tailwind.config`)

### 2.1 Paleta de Color (6 valores base + semántica)

| Token CSS | Hex / RGBA | Rol |
| --- | --- | --- |
| `--bg-obsidian` | `#090A0F` | Lienzo principal de la aplicación y fondo del Canvas WebGL |
| `--bg-graphite` | `#11131C` | Superficie primaria de módulos del Bento Grid |
| `--bg-graphite-elevated` | `#171A26` | Superficie elevada (hover interactivo, controles activos, modal/drawer) |
| `--border-subtle` | `rgba(255, 255, 255, 0.08)` | Bordes translúcidos base de `1px` para delimitar celdas |
| `--border-active` | `rgba(56, 198, 217, 0.32)` | Borde resaltado en foco, pestaña activa o celda seleccionada |
| `--text-primary` | `#F1F5F9` | Titulares, cifras KPI y texto de lectura principal (contraste > 14:1 sobre `#090A0F`) |
| `--text-secondary` | `#94A3B8` | Párrafos descriptivos y subtítulos (contraste > 6.5:1 sobre `#11131C`) |
| `--text-muted` | `#64748B` | Fechas, metadatos de ubicación y etiquetas secundarias |
| `--accent-cyan` | `#38C6D9` | Acento único: nodos activos en la red 3D, CTA principal, indicador de foco |
| `--accent-cyan-soft` | `rgba(56, 198, 217, 0.12)` | Fondo sutil de etiquetas seleccionadas y estado activo |
| `--signal-online` | `#34D399` | Reservado exclusivamente para el indicador de disponibilidad laboral |

### 2.2 Tipografía (2 familias distintas)

- **Geométrica (Display + Cuerpo):** `Plus Jakarta Sans` (`400`, `500`, `600`, `700`) — geometría limpia con excelente legibilidad tanto en titulares grandes como en lectura prolongada.
- **Monospace (Métricas, fechas, etiquetas de stack y coordenadas):** `JetBrains Mono` (`400`, `500`) con `font-variant-numeric: tabular-nums` para alineación exacta de KPIs y rangos de años.

| Token | Tamaño (`clamp`) | Line-height | Tracking | Uso |
| --- | --- | --- | --- | --- |
| `--text-display` | `clamp(2.5rem, 5.2vw, 4.25rem)` | `1.06` | `-0.03em` | Titular principal del Hero |
| `--text-h2` | `clamp(1.5rem, 2.5vw, 2.125rem)` | `1.18` | `-0.02em` | Encabezados de sección |
| `--text-h3` | `1.125rem` (`18px`) | `1.3` | `-0.01em` | Títulos de celda Bento / roles |
| `--text-body` | `1rem` (`16px`) | `1.6` | `0` | Texto descriptivo (`max-w-[65ch]`) |
| `--text-kpi` | `clamp(1.75rem, 3vw, 2.5rem)` | `1.05` | `-0.02em` | Cifras clave (`+8`, `+200`, `+100%`) en `JetBrains Mono` |
| `--text-mono-sm` | `0.8125rem` (`13px`) | `1.4` | `0.01em` | Etiquetas de stack, fechas, ubicación |

### 2.3 Espaciado, Radios y Profundidad

- **Contenedor máximo:** `1200px` (`max-w-6xl`), padding lateral `20px` (móvil) / `32px` (desktop).
- **Ritmo del Bento Grid:** `gap: 16px` en desktop (`12px` en móvil), secciones separadas por `80px–112px`.
- **Radios diferenciados por jerarquía** (evitando uniformidad de plantilla):
  - `--radius-bento`: `16px` (contenedores principales del Bento)
  - `--radius-control`: `10px` (botones y pestañas)
  - `--radius-chip`: `6px` (etiquetas monospace de stack)
- **Profundidad sin sombras pesadas:** separación mediante contraste tonal (`#090A0F` → `#11131C` → `#171A26`) y borde interior superior sutil `inset 0 1px 0 rgba(255, 255, 255, 0.05)`.

### 2.4 Tokens de Movimiento (`emil-design-eng`)

```css
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);       /* Entradas, botones, foco */
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);   /* Desplazamiento de indicador de pestaña */
  --duration-press: 140ms;                          /* Feedback táctil :active scale(0.97) */
  --duration-ui: 200ms;                             /* Transiciones de estado UI (< 300ms) */
  --duration-panel: 260ms;                          /* Cambio de capa / panel interactivo */
}
```

- **Reglas obligatorias de interacción:**
  - Nunca usar `transition: all`; declarar siempre propiedades explícitas (`transform`, `opacity`, `border-color`, `background-color`).
  - Feedback táctil en elementos pulsables: `:active { transform: scale(0.97); }`.
  - Nunca animar desde `scale(0)` (mínimo `scale(0.96)` + `opacity: 0`).
  - Indicador de capa de stack animado mediante `clip-path` o `transform` (compositor GPU, sin reflow).
  - En `@media (prefers-reduced-motion: reduce)`: se eliminan desplazamientos y rotación continua 3D; se mantienen únicamente transiciones suaves de `opacity`/`color`.

---

## 3. Estructura y Layout (Wireframe ASCII)

Alineación **a la izquierda** en todo el sitio (lectura natural para recruiters y perfiles técnicos).

```text
+-------------------------------------------------------------------------+
| [Navbar fija mínima]  Fran Morales          Trabajo  Stack  Trayectoria |
|                                                          [Contactar]    |
+-------------------------------------------------------------------------+
| HERO (min-h-[88svh])                                                    |
|  +---------------------------------+  +-------------------------------+ |
|  | Granada, ES · Disponible        |  |                               | |
|  |                                 |  |   Escena 3D React Three Fiber | |
|  | Data & Desarrollador            |  |   (Red procedural de nodos y  | |
|  | Web Frontend                    |  |    enlaces reactiva al cursor)| |
|  |                                 |  |                               | |
|  | +8 años transformando datos     |  |   [Fallback SVG si no WebGL]  | |
|  | complejos en interfaces web     |  |                               | |
|  | rápidas y visuales...           |  |                               | |
|  |                                 |  +-------------------------------+ |
|  | [Ver proyectos] [LinkedIn]      |                                    |
|  +---------------------------------+                                    |
|  +-----------------------+-----------------------+--------------------+ |
|  | +8 años               | +200 alumnos          | +50% a +100% SEO   | |
|  | experiencia en tech   | formados en web/IA    | tráfico orgánico   | |
|  +-----------------------+-----------------------+--------------------+ |
+-------------------------------------------------------------------------+
| BENTO GRID ASIMÉTRICO — PROYECTOS Y CAPACIDADES (12 cols)               |
|  +----------------------------------------+  +------------------------+ |
|  | [7 cols] Caso Destacado 1              |  | [5 cols] Stack Técnico | |
|  | E-commerce & Crecimiento SEO           |  | Selector interactivo   | |
|  | (+50% a +100% tráfico orgánico)        |  | por 4 capas:           | |
|  | WordPress · PrestaShop · SEO Técnico   |  | [Data & IA][Web][UI]   | |
|  |                                        |  | [DevOps]               | |
|  +----------------------------------------+  +------------------------+ |
|  +------------------------+  +----------------------------------------+ |
|  | [5 cols] Caso 2        |  | [7 cols] Caso 3                        | |
|  | Pipeline Data → UI     |  | Laboratorio Técnico Web, Datos e IA    | |
|  | Python · SQL · PowerBI |  | Escuela Arte Granada (+200 alumnos)    | |
|  | React · Dashboards     |  | Entornos reales de empresa             | |
|  +------------------------+  +----------------------------------------+ |
+-------------------------------------------------------------------------+
| TRAYECTORIA & FORMACIÓN (Bento 12 cols: 7 + 5)                          |
|  +----------------------------------------+  +------------------------+ |
|  | [7 cols] Experiencia (cronología real) |  | [5 cols] Formación     | |
|  | 2018–Act  Docente Técnico (EAG)        |  | 2025 Máster Big Data   | |
|  | 2018–2020 Resp. Dept. Web (Moka)       |  | 2025 CFGS DAW          | |
|  | 2017–Act  Freelance Web                |  | 2016 Diseño Web (EAG)  | |
|  |                                        |  | 2013 CFGM SMR          | |
|  |                                        |  | --- Idiomas ---        | |
|  |                                        |  | ES Nativo · EN Técnico | |
|  +----------------------------------------+  +------------------------+ |
+-------------------------------------------------------------------------+
| CONTACTO & FOOTER                                                       |
|  +--------------------------------------------------------------------+ |
|  | ¿Buscas un perfil híbrido Data + Frontend?                         | |
|  | [Copiar email]  [LinkedIn]  [Teléfono]   (placeholders marcados)   | |
|  +--------------------------------------------------------------------+ |
+-------------------------------------------------------------------------+
```

> **Nota sobre proyectos y placeholders:** `content.md` detalla la experiencia real y métricas comprobables, pero no incluye todavía enlaces o nombres de repositorios/clientes concretos. Los 3 bloques de casos del Bento se construirán estrictamente sobre las áreas reales descritas en `content.md` y se señalarán los campos editables en `src/data/portfolio.ts` (email, teléfono, URLs de demo/GitHub) para que puedas rellenarlos en un único archivo.

---

## 4. Especificación de la Escena 3D (`3d-web-experience`)

- **Geometría procedural (cero modelos `.glb` pesados):**
  - `64` nodos en desktop (`36` en móvil) distribuidos en una nube topológica tridimensional ligera mediante un único `<instancedMesh>` (`1 draw call`).
  - Conexiones dinámicas por umbral de distancia renderizadas en un único `<lineSegments>` (`BufferGeometry` pre-asignada, `1 draw call`).
  - **Total: 2 draw calls**, `< 2,000` triángulos, carga instantánea sin bloqueos de red.
- **Interactividad con el cursor:**
  - El puntero del Hero actualiza un vector 3D suavizado con amortiguación exponencial (*spring-like lerp* en `useFrame`, sin crear objetos `THREE.Vector3` dentro del bucle).
  - Los nodos cercanos al cursor aumentan ligeramente su escala e iluminan su color hacia `--accent-cyan` (`#38C6D9`), creando la sensación de explorar un grafo de datos vivo.
- **Rendimiento, scroll y fallbacks:**
  - Sin `OrbitControls` para nunca secuestrar el scroll vertical de la página.
  - `dpr={[1, 1.5]}` en desktop y `dpr={1}` en dispositivos táctiles.
  - `IntersectionObserver` pausa el bucle de render (`frameloop="demand"`) cuando el Hero sale del viewport.
  - En `prefers-reduced-motion: reduce`, la red se renderiza en una composición estática limpia (1 solo frame).
  - **Resiliencia:** `SceneErrorBoundary` + `Suspense` con indicador discreto + `Canvas fallback={<NetworkFallbackSvg />}` para entornos sin WebGL.

---

## 5. Arquitectura de Archivos Propuesta

```text
c:\Users\EAG\Desktop\port\
├── DESIGN.md                        # Este documento (tokens, layout y decisiones)
├── content.md                       # Fuente original de contenidos
├── index.html                       # Carga de fuentes (Plus Jakarta Sans + JetBrains Mono) y metadatos SEO
├── package.json                     # React 19, Vite, Tailwind CSS v4, Three.js, R3F, Drei, Lucide
├── vite.config.ts
├── tsconfig.json
└── src/
    ├── main.tsx
    ├── App.tsx                      # Composición principal de secciones y landmarks accesibles
    ├── index.css                    # Tokens CSS (@theme), utilidades de movimiento y reduced-motion
    ├── data/
    │   └── portfolio.ts             # Todos los datos tipados extraídos de content.md (único punto de edición)
    ├── hooks/
    │   ├── useReducedMotion.ts      # Detecta prefers-reduced-motion de forma reactiva
    │   └── useInViewport.ts         # Pausa el Canvas 3D cuando el Hero no es visible
    └── components/
        ├── layout/
        │   ├── Navbar.tsx           # Barra superior mínima con navegación por anclas y acceso directo a contacto
        │   └── Footer.tsx           # Cierre limpio con enlaces y estado de disponibilidad
        ├── hero/
        │   ├── HeroSection.tsx      # Layout editorial + KPIs HUD + integración del Canvas 3D
        │   ├── DataNetworkCanvas.tsx# Wrapper Canvas R3F + ErrorBoundary + Suspense + detección reduced-motion
        │   ├── DataNetworkScene.tsx # InstancedMesh de nodos + LineSegments reactivos al cursor
        │   └── NetworkFallbackSvg.tsx # Fallback vectorial estático para entornos sin WebGL
        ├── bento/
        │   ├── BentoSection.tsx     # Grid asimétrico de 12 columnas (Proyectos + Stack interactivo)
        │   ├── ProjectCard.tsx      # Celda de proyecto con jerarquía diferenciada (featured vs compact)
        │   └── StackExplorer.tsx    # Selector interactivo de las 4 capas de stack con transición GPU
        ├── career/
        │   ├── CareerSection.tsx    # Grid 7+5 para Experiencia y Formación/Idiomas
        │   ├── ExperienceTimeline.tsx # Cronología técnica con fechas en monospace
        │   └── EducationCard.tsx    # Titulaciones (2013–2025) + bloque de idiomas
        └── contact/
            └── ContactSection.tsx   # CTA final con botón de copiar email con feedback táctil (sin modal intrusivo)
```

---

## 6. Siguiente paso

Una vez valides esta arquitectura y paleta de tokens (o me indiques cualquier ajuste en colores, tipografía o proyectos concretos), inicializo el proyecto React + Vite + Tailwind + React Three Fiber e implemento la aplicación completa siguiendo este documento.
