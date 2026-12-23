export type ExpertiseIcon = "backend" | "frontend" | "cloud-ai";

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface ExpertiseItem {
  title: string;
  icon: ExpertiseIcon;
  summary: string;
  skills: string[];
}

export interface ProjectNotes {
  problem: string;
  decisions: { title: string; detail: string }[];
  tradeoffs: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  subtitle?: string;
  year: string;
  status?: string;
  tagline: string;
  highlights: string[];
  tech: string[];
  demoUrl: string;
  demoLabel?: string;
  codeUrl: string;
  codeLabel?: string;
  codeHost?: "github" | "gitlab";
  notes?: ProjectNotes;
}

export interface ExperienceItem {
  role: string;
  company: string;
  locationType: string;
  period: string;
  highlights: string[];
}

export interface EducationDegree {
  degree: string;
  period: string;
  score: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ProfileData {
  name: string;
  initials: string;
  title: string;
  location: string;
  tagline: string;
  siteUrl: string;
  email: string;
  phone: string;
  phoneHref: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
  copyrightYear: number;
  about: {
    paragraphs: string[];
    highlights: { label: string; value: string }[];
  };
  seo: {
    title: string;
    description: string;
  };
  nav: NavItem[];
  expertise: ExpertiseItem[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: {
    institution: string;
    location: string;
    degrees: EducationDegree[];
  };
  skills: SkillGroup[];
  achievement: {
    title: string;
    detail: string;
    badge: string;
  };
  contact: {
    heading: string;
    description: string;
  };
}

/**
 * Single source of truth for all portfolio content.
 * Remaining bracketed placeholders (e.g. [YOUR RESUME URL]) can be replaced once available.
 * For resumeUrl, place your PDF at `public/resume.pdf` and set this to "/resume.pdf",
 * or paste a public URL.
 */
export const profile: ProfileData = {
  name: "Om Farakate",
  initials: "OF",
  title: "Software Engineer",
  location: "Pune, Maharashtra, India",
  tagline:
    "I build SaaS and AI-powered applications with scalable, secure backends.",
  siteUrl: "https://omfarakate.github.io",
  email: "omfarkate7515@gmail.com",
  phone: "(+91) 9156461153",
  phoneHref: "tel:+919156461153",
  githubUrl: "https://github.com/Omfarakate",
  linkedinUrl: "https://www.linkedin.com/in/omfarakate",
  resumeUrl:
    "https://drive.google.com/file/d/1R1NabvbMLE2OgvyfUCbrGjIiuEYB4xq3/view?usp=sharing",
  copyrightYear: 2026,

  seo: {
    title: "Om Farakate — Software Engineer",
    description:
      "Software Engineer with 10+ months of experience building production SaaS and AI-powered applications using Next.js, NestJS, and SQL. Experienced in designing scalable, secure backend systems, with hands-on exposure to OpenAI, Docker, Kubernetes, and Redis.",
  },

  nav: [
    { label: "About", href: "#about", id: "about" },
    { label: "Expertise", href: "#expertise", id: "expertise" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Education", href: "#education", id: "education" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Contact", href: "#contact", id: "contact" },
  ],

  about: {
    paragraphs: [
      "Hi, I'm Om Farakate, a Software Engineer with 10+ months of experience building production SaaS and AI-powered applications using Next.js, NestJS, and SQL.",
      "I'm experienced in designing scalable, secure backend systems, with hands-on exposure to OpenAI, Docker, Kubernetes, and Redis. I enjoy turning ideas into reliable products people can actually use.",
    ],
    highlights: [
      { label: "Location", value: "Pune, Maharashtra, India" },
      { label: "Experience", value: "10+ months" },
      { label: "Primary Stack", value: "React.js · Next.js · NodeJS · NestJS · SQL" },
      { label: "Problem Solving", value: "180+ LeetCode solved" },
    ],
  },

  expertise: [
    {
      title: "Backend",
      icon: "backend",
      summary:
        "Designing secure, maintainable APIs and service architectures built to scale.",
      skills: [
        "NestJS",
        "Express.js",
        "REST APIs",
        "JWT",
        "Role-based access control",
        "Microservice architecture",
      ],
    },
    {
      title: "Frontend",
      icon: "frontend",
      summary:
        "Building responsive, type-safe interfaces paired cleanly with backend systems.",
      skills: ["Next.js", "React.js", "TypeScript"],
    },
    {
      title: "Cloud and AI",
      icon: "cloud-ai",
      summary:
        "Containerizing workloads, automating delivery pipelines, and integrating AI APIs.",
      skills: [
        "Docker",
        "Kubernetes",
        "AWS",
        "Jenkins",
        "CI/CD",
        "OpenAI API",
        "Vercel AI SDK",
      ],
    },
  ],

  projects: [
    {
      id: "synclab",
      name: "SyncLab",
      subtitle: "Real-Time Collaborative Code Editor",
      year: "2025",
      tagline:
        "Real-time collaborative code editor with room-based sessions for multi-file codebases.",
      highlights: [
        "Built a collaborative code editor where users join a room by unique ID and edit multi-file projects together, with live presence tracking.",
        "Implemented operational transformation to resolve concurrent edit conflicts and keep all users' code in sync.",
        "Added syntax highlighting and in-browser code execution for 20+ programming languages.",
        "Integrated an AI assistant into group chat: users type @AI with a prompt to improve code or debug project errors.",
        "Built a shared whiteboard for solving DSA problems and sketching system architecture as a team, alongside real-time group chat.",
        "Containerized the application with Docker.",
      ],
      tech: ["React", "NestJS", "WebSocket", "Docker"],
      demoUrl: "https://synclab-x6i4.onrender.com/",
      codeUrl: "https://github.com/Omfarakate/SyncLab",
      notes: {
        problem:
          "Teams practicing DSA, pair-programming, or debugging multi-file projects often juggle a separate editor, chat app, whiteboard, and AI tab. SyncLab brings real-time collaborative editing, code execution, sketching, and @AI debugging into a single room joined by ID.",
        decisions: [
          {
            title: "Room-Based WebSocket Sync",
            detail:
              "Each collaboration session is isolated by a unique room ID over WebSockets via NestJS, keeping multi-file edits, presence tracking, chat messages, and whiteboard strokes synchronized in real time.",
          },
          {
            title: "Operational Transformation (OT)",
            detail:
              "Implemented OT logic to transform concurrent character operations before applying them, resolving overlapping edit conflicts so every connected client converges to the same document state.",
          },
          {
            title: "In-Browser Execution & @AI Assistant",
            detail:
              "Paired syntax highlighting with in-browser execution across 20+ languages and wired @AI prompts directly into group chat so teams can request refactors or debug errors in context.",
          },
          {
            title: "Containerized Runtime",
            detail:
              "Packaged the application with Docker for consistent environments across local development and cloud deployment.",
          },
        ],
        tradeoffs: [
          "Operational transformation keeps client documents consistent with lower payload overhead than full-document broadcasts, at the cost of tighter server coordination and edge-case testing for concurrent edits.",
          "Supporting 20+ languages, whiteboard drawing, and @AI chat inside one session increases frontend state complexity, which is mitigated by separating editor sync from chat and drawing channels.",
        ],
      },
    },
    {
      id: "mystep",
      name: "MyStep",
      subtitle: "Multi-Tenant Construction & Site Operations Platform",
      year: "2026",
      status: "In Progress",
      tagline:
        "Multi-tenant construction management platform spanning a NestJS 12 API, Next.js 16 web portal, and Expo mobile app.",
      highlights: [
        "Designed and implemented a multi-tenant construction management platform spanning a NestJS 12 / Prisma / MySQL backend, a Next.js 16 Turborepo web admin portal, and an Expo (React Native) mobile app.",
        "Engineered a BFF authentication & same-origin API relay architecture in Next.js 16 that keeps Keycloak OIDC tokens strictly in HttpOnly cookies, blocks SSRF/path-traversal via Base64-validated relay paths, and supports transparent token refresh.",
        "Built a resilient OIDC + RBAC authorization pipeline in NestJS combining Keycloak introspection, local RS256 JWKS signature + /userinfo verification, Redis-cached group capability lookups, and automated Keycloak user/group/client-role synchronization.",
        "Structured a multi-company access model (UserGroupCompany) supporting per-company roles, audit login history, OTP password recovery, and mirrored backend (@RequireCapability) + frontend (CapabilityGuard) permission enforcement.",
      ],
      tech: [
        "Next.js",
        "NestJS",
        "Expo",
        "Keycloak",
        "MySQL",
        "Prisma",
        "Redis",
        "Docker",
      ],
      demoUrl: "",
      demoLabel: "Under Deployment",
      codeUrl: "https://gitlab.com/software-product-development",
      codeLabel: "Source on GitLab",
      codeHost: "gitlab",
      notes: {
        problem:
          "Builders, contractors, site engineers, and project owners operate across multiple companies and job sites simultaneously, requiring strict tenant isolation, reliable mobile field access, and centralized identity/RBAC without exposing auth tokens in the browser.",
        decisions: [
          {
            title: "BFF Auth & Hardened Same-Origin Relay",
            detail:
              "Next.js route handlers proxy login/logout/session calls to NestJS and store OIDC access and refresh tokens exclusively in HttpOnly, SameSite=Lax cookies. A Base64-encoded /relay-api endpoint validates paths against traversal/SSRF before forwarding requests with Bearer headers.",
          },
          {
            title: "Resilient Keycloak Verification",
            detail:
              "KeycloakGuard attempts OIDC /token/introspect first, then falls back to local RS256/PS256/ES256 JWKS verification paired with /userinfo so revoked sessions stay blocked even with strict Keycloak 26 audience rules.",
          },
          {
            title: "Multi-Company RBAC & Dual Sync",
            detail:
              "Modeled Company ↔ UserGroupCompany ↔ Group ↔ Capability in MySQL via Prisma so a single user can hold different roles per company. Mutations sync back to Keycloak Users, Groups, and Client Roles automatically.",
          },
          {
            title: "Redis Caching & Mirrored Enforcement",
            detail:
              "Cached group capabilities in Redis (groups:{groupCode}) with an automatic in-memory fallback, enforced server-side with @RequireCapability(resource, action) and mirrored in the UI via CapabilityGuard.",
          },
        ],
        tradeoffs: [
          "Dual-syncing RBAC state between Prisma/MySQL and Keycloak keeps OIDC claims and app permissions aligned, while requiring careful transactional handling when updating groups or roles.",
          "Routing browser requests through a Next.js BFF relay adds one lightweight server hop, in exchange for eliminating token exposure to browser JavaScript and centralizing transparent token refresh.",
        ],
      },
    },
  ],

  experience: [
    {
      role: "Software Engineer",
      company: "Hidden Brains Infotech",
      locationType: "On-site",
      period: "Feb. 2026 - Present",
      highlights: [
        "Built and shipped 2+ full-stack features for a production SaaS application using MERN, Next.js, and NestJS, supporting 1,000+ active users.",
        "Designed and implemented 30+ RESTful API endpoints with JWT authentication and role-based access control, optimizing database queries to cut average response time by 36%.",
        "Architected a URL shortener service with base62-encoded short endpoints and database indexing for fast lookups; deployed behind a load balancer with horizontal scaling to handle high-traffic redirects.",
        "Implemented a custom field feature in a CRM platform serving as the central hub for 20+ products, letting users dynamically create input fields in any form, module, and section without code changes.",
      ],
    },
  ],

  education: {
    institution: "DKTE Textile and Engineering Institute (DKTE)",
    location: "Ichalkaranji, Maharashtra, India",
    degrees: [
      {
        degree: "Bachelor of Technology in Computer Engineering",
        period: "2022 - 2026",
        score: "7.81/10",
      },
      {
        degree: "Bachelor of Technology in Data Science",
        period: "2023 - 2026",
        score: "8.10/10",
      },
    ],
  },

  skills: [
    {
      category: "Languages",
      items: ["Java", "JavaScript", "TypeScript", "Python", "SQL", "HTML/CSS"],
    },
    {
      category: "Frameworks & Libraries",
      items: ["Next.js", "NestJS", "Express.js", "React.js", "Node.js"],
    },
    {
      category: "Databases",
      items: ["MongoDB", "MySQL", "Redis", "Pinecone"],
    },
    {
      category: "Cloud & DevOps",
      items: [
        "Docker",
        "Kubernetes",
        "Jenkins",
        "AWS",
        "Microservice Architecture",
        "REST APIs",
        "CI/CD",
      ],
    },
    {
      category: "AI",
      items: ["OpenAI API", "Vercel AI SDK"],
    },
    {
      category: "Tools",
      items: ["Git", "GitHub", "Postman", "VS Code", "Cursor", "Power BI"],
    },
  ],

  achievement: {
    title: "180+ LeetCode problems solved",
    detail:
      "Solved 180+ problems on LeetCode with a strong foundation in data structures and algorithms; maintained the Consistency Badge.",
    badge: "Consistency Badge",
  },

  contact: {
    heading: "Get in touch",
    description:
      "Based in Pune, Maharashtra, India. Reach out directly via email, phone, GitHub, or LinkedIn.",
  },
};

export function isConfiguredUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || /^\[.+\]$/.test(trimmed)) return false;
  return (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("/")
  );
}

export function isConfiguredEmail(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || /^\[.+\]$/.test(trimmed)) return false;
  return trimmed.includes("@");
}

export function isConfiguredPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || /^\[.+\]$/.test(trimmed)) return false;
  return /\d{7,}/.test(trimmed.replace(/\D/g, ""));
}

export function isPlaceholder(value: string): boolean {
  return /^\[.+\]$/.test(value.trim());
}
