interface DiagramFrameProps {
  label: string;
  caption?: string;
  children: React.ReactNode;
}

function DiagramFrame({ label, caption, children }: DiagramFrameProps) {
  return (
    <figure className="mt-5 overflow-hidden rounded-xl border border-line bg-background">
      <div className="flex items-center justify-between border-b border-line bg-surface-subtle/60 px-3.5 py-2">
        <span className="font-mono text-[11px] font-medium text-subtle">
          {label}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent-text">
          <span
            className="h-1.5 w-1.5 rounded-full bg-accent"
            aria-hidden="true"
          />
          Architecture
        </span>
      </div>
      <div className="overflow-x-auto px-3 py-3 sm:px-4 sm:py-4">{children}</div>
      {caption ? (
        <figcaption className="border-t border-line px-3.5 py-2 font-mono text-[11px] text-subtle">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function SyncLabDiagram() {
  return (
    <DiagramFrame
      label="synclab.flow"
      caption="WebSocket room sync · Operational transformation · @AI chat · Whiteboard · Containerized with Docker"
    >
      <svg
        viewBox="0 0 760 132"
        role="img"
        aria-label="SyncLab architecture: Client connects bidirectionally to WebSocket Gateway, OT Engine, Room State, and Docker Runner"
        className="mx-auto block h-auto w-full min-w-[600px] max-w-[980px] md:min-w-0 select-none"
      >
        <title>SyncLab System Architecture</title>
        <defs>
          <marker
            id="sl-arrow-end"
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto"
          >
            <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent)" />
          </marker>
          <marker
            id="sl-arrow-start"
            viewBox="0 0 8 8"
            refX="1"
            refY="4"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto"
          >
            <path d="M8,1 L1,4 L8,7 Z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* Sync pipeline boundary */}
        <rect
          x="162"
          y="10"
          width="434"
          height="108"
          rx="12"
          fill="var(--accent-soft)"
          stroke="var(--accent-border)"
          strokeDasharray="4 3"
        />
        <text
          x="379"
          y="28"
          textAnchor="middle"
          fill="var(--accent-text)"
          fontSize="10"
          fontWeight="600"
          className="font-mono"
        >
          Real-time sync pipeline
        </text>

        {/* Bidirectional connectors */}
        <line
          x1="130"
          y1="72"
          x2="176"
          y2="72"
          stroke="var(--accent)"
          strokeWidth="1.6"
          className="arch-flow"
          markerStart="url(#sl-arrow-start)"
          markerEnd="url(#sl-arrow-end)"
        />
        <line
          x1="294"
          y1="72"
          x2="320"
          y2="72"
          stroke="var(--accent)"
          strokeWidth="1.6"
          className="arch-flow"
          markerStart="url(#sl-arrow-start)"
          markerEnd="url(#sl-arrow-end)"
        />
        <line
          x1="438"
          y1="72"
          x2="464"
          y2="72"
          stroke="var(--accent)"
          strokeWidth="1.6"
          className="arch-flow"
          markerStart="url(#sl-arrow-start)"
          markerEnd="url(#sl-arrow-end)"
        />
        <line
          x1="582"
          y1="72"
          x2="626"
          y2="72"
          stroke="var(--accent)"
          strokeWidth="1.6"
          className="arch-flow"
          markerStart="url(#sl-arrow-start)"
          markerEnd="url(#sl-arrow-end)"
        />

        {/* Node 1: Client */}
        <g>
          <rect
            x="10"
            y="41"
            width="120"
            height="62"
            rx="10"
            fill="var(--surface)"
            stroke="var(--border-strong)"
          />
          <text
            x="70"
            y="68"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12.5"
            fontWeight="600"
          >
            Client
          </text>
          <text
            x="70"
            y="86"
            textAnchor="middle"
            fill="var(--ink-subtle)"
            fontSize="10"
            className="font-mono"
          >
            React · Room UI
          </text>
        </g>

        {/* Node 2: WebSocket Gateway */}
        <g>
          <rect
            x="176"
            y="41"
            width="118"
            height="62"
            rx="10"
            fill="var(--surface)"
            stroke="var(--accent-border)"
          />
          <text
            x="235"
            y="68"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
          >
            WS Gateway
          </text>
          <text
            x="235"
            y="86"
            textAnchor="middle"
            fill="var(--ink-subtle)"
            fontSize="10"
            className="font-mono"
          >
            NestJS · Sync
          </text>
        </g>

        {/* Node 3: OT Engine */}
        <g>
          <rect
            x="320"
            y="41"
            width="118"
            height="62"
            rx="10"
            fill="var(--surface)"
            stroke="var(--accent-border)"
          />
          <text
            x="379"
            y="68"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
          >
            OT Engine
          </text>
          <text
            x="379"
            y="86"
            textAnchor="middle"
            fill="var(--ink-subtle)"
            fontSize="9.5"
            className="font-mono"
          >
            Conflict Resolve
          </text>
        </g>

        {/* Node 4: Room State */}
        <g>
          <rect
            x="464"
            y="41"
            width="118"
            height="62"
            rx="10"
            fill="var(--surface)"
            stroke="var(--accent-border)"
          />
          <text
            x="523"
            y="68"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
          >
            Room State
          </text>
          <text
            x="523"
            y="86"
            textAnchor="middle"
            fill="var(--ink-subtle)"
            fontSize="9.5"
            className="font-mono"
          >
            Files · Board · @AI
          </text>
        </g>

        {/* Node 5: Code Execution */}
        <g>
          <rect
            x="626"
            y="41"
            width="124"
            height="62"
            rx="10"
            fill="var(--surface)"
            stroke="var(--border-strong)"
          />
          <text
            x="688"
            y="68"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
          >
            Code Execution
          </text>
          <text
            x="688"
            y="86"
            textAnchor="middle"
            fill="var(--ink-subtle)"
            fontSize="9.5"
            className="font-mono"
          >
            20+ Languages
          </text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

export function MyStepDiagram() {
  return (
    <DiagramFrame
      label="mystep.architecture"
      caption="Local docker-compose also provisions PostgreSQL 16 & MinIO (S3) for task photo proofs"
    >
      <svg
        viewBox="0 0 760 332"
        role="img"
        aria-label="MyStep architecture: Expo Mobile Client and Next.js Web Admin Portal connect via Bearer JWT and HttpOnly Cookie BFF relay to NestJS 12 Backend API with KeycloakGuard, PrismaRbacIdentityResolver, 7 domain modules, backed by Keycloak 26, MySQL with Prisma, and Redis cache"
        className="mx-auto block h-auto w-full min-w-[620px] max-w-[980px] md:min-w-0 select-none"
      >
        <title>MyStep System Architecture</title>
        <defs>
          <marker
            id="ms-arrow"
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto"
          >
            <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* Row 1: Clients */}
        <g>
          <rect
            x="12"
            y="10"
            width="332"
            height="72"
            rx="10"
            fill="var(--surface)"
            stroke="var(--border-strong)"
          />
          <text
            x="178"
            y="34"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12.5"
            fontWeight="600"
          >
            Mobile Client
          </text>
          <text
            x="178"
            y="52"
            textAnchor="middle"
            fill="var(--ink-subtle)"
            fontSize="10"
            className="font-mono"
          >
            Expo SDK 58 · RN 0.88 · TanStack Query
          </text>
          <text
            x="178"
            y="68"
            textAnchor="middle"
            fill="var(--accent-text)"
            fontSize="9.5"
            className="font-mono"
          >
            SecureStore · i18next (en/hi)
          </text>
        </g>

        <g>
          <rect
            x="416"
            y="10"
            width="332"
            height="72"
            rx="10"
            fill="var(--surface)"
            stroke="var(--border-strong)"
          />
          <text
            x="582"
            y="34"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12.5"
            fontWeight="600"
          >
            Web Admin Portal
          </text>
          <text
            x="582"
            y="52"
            textAnchor="middle"
            fill="var(--ink-subtle)"
            fontSize="10"
            className="font-mono"
          >
            Next.js 16 · React 19 · Turborepo
          </text>
          <text
            x="582"
            y="68"
            textAnchor="middle"
            fill="var(--accent-text)"
            fontSize="9.5"
            className="font-mono"
          >
            BFF Auth · proxy.js · /relay-api
          </text>
        </g>

        {/* Connectors: Clients -> Backend */}
        <line
          x1="178"
          y1="82"
          x2="178"
          y2="122"
          stroke="var(--accent)"
          strokeWidth="1.6"
          className="arch-flow"
          markerEnd="url(#ms-arrow)"
        />
        <text
          x="188"
          y="106"
          fill="var(--ink-subtle)"
          fontSize="9.5"
          className="font-mono"
        >
          Bearer JWT
        </text>

        <line
          x1="582"
          y1="82"
          x2="582"
          y2="122"
          stroke="var(--accent)"
          strokeWidth="1.6"
          className="arch-flow"
          markerEnd="url(#ms-arrow)"
        />
        <text
          x="592"
          y="106"
          fill="var(--ink-subtle)"
          fontSize="9.5"
          className="font-mono"
        >
          HttpOnly Cookies → Bearer
        </text>

        {/* Row 2: NestJS Backend API */}
        <rect
          x="12"
          y="122"
          width="736"
          height="106"
          rx="12"
          fill="var(--accent-soft)"
          stroke="var(--accent-border)"
          strokeDasharray="4 3"
        />
        <text
          x="380"
          y="141"
          textAnchor="middle"
          fill="var(--accent-text)"
          fontSize="10.5"
          fontWeight="600"
          className="font-mono"
        >
          NestJS 12 Backend API · TypeScript · Prisma ORM
        </text>

        {/* Security pipeline */}
        <rect
          x="26"
          y="150"
          width="366"
          height="32"
          rx="7"
          fill="var(--surface)"
          stroke="var(--accent-border)"
        />
        <text
          x="209"
          y="170"
          textAnchor="middle"
          fill="var(--ink)"
          fontSize="9.5"
          fontWeight="600"
          className="font-mono"
        >
          KeycloakGuard (Introspect · RS256 JWKS / UserInfo)
        </text>

        <line
          x1="392"
          y1="166"
          x2="418"
          y2="166"
          stroke="var(--accent)"
          strokeWidth="1.5"
          markerEnd="url(#ms-arrow)"
        />

        <rect
          x="418"
          y="150"
          width="316"
          height="32"
          rx="7"
          fill="var(--surface)"
          stroke="var(--accent-border)"
        />
        <text
          x="576"
          y="170"
          textAnchor="middle"
          fill="var(--ink)"
          fontSize="9.5"
          fontWeight="600"
          className="font-mono"
        >
          PrismaRbacIdentityResolver (Multi-Company)
        </text>

        {/* Module pills */}
        <g className="font-mono" fontSize="10" fontWeight="500">
          <rect x="26" y="192" width="70" height="24" rx="6" fill="var(--surface)" stroke="var(--border-strong)" />
          <text x="61" y="208" textAnchor="middle" fill="var(--ink)">Auth</text>

          <rect x="102" y="192" width="70" height="24" rx="6" fill="var(--surface)" stroke="var(--border-strong)" />
          <text x="137" y="208" textAnchor="middle" fill="var(--ink)">User</text>

          <rect x="178" y="192" width="98" height="24" rx="6" fill="var(--surface)" stroke="var(--border-strong)" />
          <text x="227" y="208" textAnchor="middle" fill="var(--ink)">Company</text>

          <rect x="282" y="192" width="82" height="24" rx="6" fill="var(--surface)" stroke="var(--border-strong)" />
          <text x="323" y="208" textAnchor="middle" fill="var(--ink)">Group</text>

          <rect x="370" y="192" width="72" height="24" rx="6" fill="var(--surface)" stroke="var(--border-strong)" />
          <text x="406" y="208" textAnchor="middle" fill="var(--ink)">Rbac</text>

          <rect x="448" y="192" width="176" height="24" rx="6" fill="var(--surface)" stroke="var(--border-strong)" />
          <text x="536" y="208" textAnchor="middle" fill="var(--ink)">UserGroupCompany</text>

          <rect x="630" y="192" width="104" height="24" rx="6" fill="var(--surface)" stroke="var(--border-strong)" />
          <text x="682" y="208" textAnchor="middle" fill="var(--ink)">Keycloak</text>
        </g>

        {/* Connectors: Backend -> Infrastructure */}
        <line
          x1="130"
          y1="228"
          x2="130"
          y2="258"
          stroke="var(--accent)"
          strokeWidth="1.6"
          className="arch-flow"
          markerEnd="url(#ms-arrow)"
        />
        <line
          x1="380"
          y1="228"
          x2="380"
          y2="258"
          stroke="var(--accent)"
          strokeWidth="1.6"
          className="arch-flow"
          markerEnd="url(#ms-arrow)"
        />
        <line
          x1="630"
          y1="228"
          x2="630"
          y2="258"
          stroke="var(--accent)"
          strokeWidth="1.6"
          className="arch-flow"
          markerEnd="url(#ms-arrow)"
        />

        {/* Row 3: Identity & Persistence */}
        <g>
          <rect
            x="12"
            y="258"
            width="236"
            height="62"
            rx="10"
            fill="var(--surface)"
            stroke="var(--border-strong)"
          />
          <text
            x="130"
            y="284"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
          >
            Keycloak 26
          </text>
          <text
            x="130"
            y="302"
            textAnchor="middle"
            fill="var(--ink-subtle)"
            fontSize="9.5"
            className="font-mono"
          >
            OIDC / RBAC Admin Sync
          </text>
        </g>

        <g>
          <rect
            x="262"
            y="258"
            width="236"
            height="62"
            rx="10"
            fill="var(--surface)"
            stroke="var(--border-strong)"
          />
          <text
            x="380"
            y="284"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
          >
            MySQL (Prisma)
          </text>
          <text
            x="380"
            y="302"
            textAnchor="middle"
            fill="var(--ink-subtle)"
            fontSize="9.5"
            className="font-mono"
          >
            Users · Groups · Companies
          </text>
        </g>

        <g>
          <rect
            x="512"
            y="258"
            width="236"
            height="62"
            rx="10"
            fill="var(--surface)"
            stroke="var(--border-strong)"
          />
          <text
            x="630"
            y="284"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
          >
            Redis (ioredis)
          </text>
          <text
            x="630"
            y="302"
            textAnchor="middle"
            fill="var(--ink-subtle)"
            fontSize="9.5"
            className="font-mono"
          >
            Cap Cache + Memory Fallback
          </text>
        </g>
      </svg>
    </DiagramFrame>
  );
}

export function UrlShortenerDiagram() {
  return (
    <DiagramFrame
      label="url-shortener.flow"
      caption="Built at Hidden Brains Infotech · Horizontal scaling behind load balancer"
    >
      <svg
        viewBox="0 0 760 144"
        role="img"
        aria-label="URL shortener architecture: Request flows through Load Balancer to horizontal App Nodes, Base62 encode and decode logic, and Indexed Database lookup"
        className="mx-auto block h-auto w-full min-w-[580px] max-w-[980px] md:min-w-0 select-none"
      >
        <title>URL Shortener System Architecture</title>
        <defs>
          <marker
            id="us-arrow"
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto"
          >
            <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* Request -> Load Balancer */}
        <line
          x1="128"
          y1="66"
          x2="162"
          y2="66"
          stroke="var(--accent)"
          strokeWidth="1.6"
          className="arch-flow"
          markerEnd="url(#us-arrow)"
        />

        {/* Load Balancer -> Horizontal Nodes */}
        <path
          d="M292,66 L312,66 L312,36 L334,36"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
          className="arch-flow"
          markerEnd="url(#us-arrow)"
        />
        <path
          d="M292,66 L312,66 L312,96 L334,96"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
          className="arch-flow"
          markerEnd="url(#us-arrow)"
        />

        {/* Horizontal Nodes -> Base62 */}
        <path
          d="M446,36 L466,36 L466,66 L486,66"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
          className="arch-flow"
          markerEnd="url(#us-arrow)"
        />
        <path
          d="M446,96 L466,96 L466,66 L486,66"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
          className="arch-flow"
          markerEnd="url(#us-arrow)"
        />

        {/* Base62 -> Indexed DB */}
        <line
          x1="606"
          y1="66"
          x2="634"
          y2="66"
          stroke="var(--accent)"
          strokeWidth="1.6"
          className="arch-flow"
          markerEnd="url(#us-arrow)"
        />

        {/* Horizontal nodes boundary */}
        <rect
          x="324"
          y="8"
          width="132"
          height="128"
          rx="12"
          fill="var(--accent-soft)"
          stroke="var(--accent-border)"
          strokeDasharray="4 3"
        />
        <text
          x="390"
          y="129"
          textAnchor="middle"
          fill="var(--accent-text)"
          fontSize="9.5"
          fontWeight="600"
          className="font-mono"
        >
          Horizontal scaling
        </text>

        {/* Node 1: Request */}
        <g>
          <rect
            x="10"
            y="36"
            width="118"
            height="60"
            rx="10"
            fill="var(--surface)"
            stroke="var(--border-strong)"
          />
          <text
            x="69"
            y="62"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
          >
            Request
          </text>
          <text
            x="69"
            y="80"
            textAnchor="middle"
            fill="var(--ink-subtle)"
            fontSize="10"
            className="font-mono"
          >
            GET /:code
          </text>
        </g>

        {/* Node 2: Load Balancer */}
        <g>
          <rect
            x="162"
            y="36"
            width="130"
            height="60"
            rx="10"
            fill="var(--surface)"
            stroke="var(--accent-border)"
          />
          <text
            x="227"
            y="62"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
          >
            Load Balancer
          </text>
          <text
            x="227"
            y="80"
            textAnchor="middle"
            fill="var(--ink-subtle)"
            fontSize="9.5"
            className="font-mono"
          >
            High-traffic dist.
          </text>
        </g>

        {/* Node 3a & 3b: App Nodes */}
        <g>
          <rect
            x="334"
            y="18"
            width="112"
            height="36"
            rx="8"
            fill="var(--surface)"
            stroke="var(--border-strong)"
          />
          <text
            x="390"
            y="40"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="11"
            fontWeight="600"
            className="font-mono"
          >
            App Node 1
          </text>
        </g>
        <g>
          <rect
            x="334"
            y="78"
            width="112"
            height="36"
            rx="8"
            fill="var(--surface)"
            stroke="var(--border-strong)"
          />
          <text
            x="390"
            y="100"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="11"
            fontWeight="600"
            className="font-mono"
          >
            App Node 2
          </text>
        </g>

        {/* Node 4: Base62 */}
        <g>
          <rect
            x="486"
            y="36"
            width="120"
            height="60"
            rx="10"
            fill="var(--surface)"
            stroke="var(--border-strong)"
          />
          <text
            x="546"
            y="62"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
          >
            Base62
          </text>
          <text
            x="546"
            y="80"
            textAnchor="middle"
            fill="var(--ink-subtle)"
            fontSize="9.5"
            className="font-mono"
          >
            Encode / Decode
          </text>
        </g>

        {/* Node 5: Indexed DB */}
        <g>
          <rect
            x="634"
            y="36"
            width="116"
            height="60"
            rx="10"
            fill="var(--surface)"
            stroke="var(--accent-border)"
          />
          <text
            x="692"
            y="62"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="12"
            fontWeight="600"
          >
            Indexed DB
          </text>
          <text
            x="692"
            y="80"
            textAnchor="middle"
            fill="var(--ink-subtle)"
            fontSize="9.5"
            className="font-mono"
          >
            Fast Lookup
          </text>
        </g>
      </svg>
    </DiagramFrame>
  );
}
