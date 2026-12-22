"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { useState, type ReactNode } from "react";
import { profile } from "@/data/profile";

type EndpointId = "profile" | "projects" | "metrics";

interface EndpointTab {
  id: EndpointId;
  method: "GET";
  path: string;
  data: Record<string, unknown>;
}

const ENDPOINTS: EndpointTab[] = [
  {
    id: "profile",
    method: "GET",
    path: "/profile",
    data: {
      name: profile.name,
      role: profile.title,
      location: profile.location,
      experience: "10+ months",
      stack: ["Next.js", "NestJS", "SQL", "Docker", "Kubernetes", "Redis"],
      ai: ["OpenAI API", "Vercel AI SDK"],
    },
  },
  {
    id: "projects",
    method: "GET",
    path: "/projects",
    data: {
      count: profile.projects.length,
      items: profile.projects.map((p) => ({
        name: p.name,
        year: Number(p.year),
        status: p.status ?? "Live",
        tech: p.tech.slice(0, 4),
      })),
    },
  },
  {
    id: "metrics",
    method: "GET",
    path: "/metrics",
    data: {
      production_saas_users: "1,000+",
      rest_endpoints_designed: "30+",
      avg_response_time_cut: "36%",
      crm_products_served: "20+",
      leetcode_solved: "180+",
      badge: profile.achievement.badge,
    },
  },
];

function renderJsonValue(value: unknown, indent = 0): ReactNode {
  const pad = "  ".repeat(indent);
  const nextPad = "  ".repeat(indent + 1);

  if (typeof value === "string") {
    return <span className="text-accent-text">&quot;{value}&quot;</span>;
  }

  if (typeof value === "number" || typeof value === "boolean") {
    return <span className="font-semibold text-foreground">{String(value)}</span>;
  }

  if (value === null) {
    return <span className="text-subtle">null</span>;
  }

  if (Array.isArray(value)) {
    if (value.length === 0) return <span className="text-subtle">[]</span>;
    const allPrimitives = value.every(
      (item) => typeof item !== "object" || item === null
    );

    if (allPrimitives) {
      return (
        <>
          <span className="text-subtle">[</span>
          {value.map((item, idx) => (
            <span key={idx}>
              {renderJsonValue(item, indent + 1)}
              {idx < value.length - 1 ? (
                <span className="text-subtle">, </span>
              ) : null}
            </span>
          ))}
          <span className="text-subtle">]</span>
        </>
      );
    }

    return (
      <>
        <span className="text-subtle">[</span>
        {"\n"}
        {value.map((item, idx) => (
          <span key={idx}>
            {nextPad}
            {renderJsonValue(item, indent + 1)}
            {idx < value.length - 1 ? (
              <span className="text-subtle">,</span>
            ) : null}
            {"\n"}
          </span>
        ))}
        {pad}
        <span className="text-subtle">]</span>
      </>
    );
  }

  const entries = Object.entries(value as Record<string, unknown>);
  if (entries.length === 0) return <span className="text-subtle">{"{}"}</span>;

  return (
    <>
      <span className="text-subtle">{"{"}</span>
      {"\n"}
      {entries.map(([key, val], idx) => (
        <span key={key}>
          {nextPad}
          <span className="text-foreground">&quot;{key}&quot;</span>
          <span className="text-subtle">: </span>
          {renderJsonValue(val, indent + 1)}
          {idx < entries.length - 1 ? (
            <span className="text-subtle">,</span>
          ) : null}
          {"\n"}
        </span>
      ))}
      {pad}
      <span className="text-subtle">{"}"}</span>
    </>
  );
}

export function ApiPreviewCard() {
  const [activeId, setActiveId] = useState<EndpointId>("profile");
  const [copied, setCopied] = useState(false);

  const activeEndpoint =
    ENDPOINTS.find((ep) => ep.id === activeId) ?? ENDPOINTS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        JSON.stringify(activeEndpoint.data, null, 2)
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts.
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent, index: number) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveId(ENDPOINTS[(index + 1) % ENDPOINTS.length].id);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveId(
        ENDPOINTS[(index - 1 + ENDPOINTS.length) % ENDPOINTS.length].id
      );
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
      {/* Top chrome */}
      <div className="flex items-center justify-between border-b border-line bg-surface-subtle/60 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent/75" />
          </div>
          <span className="ml-2 font-mono text-xs font-medium text-subtle">
            portfolio.api
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent-text">
          <span
            className="h-1.5 w-1.5 rounded-full bg-accent"
            aria-hidden="true"
          />
          200 OK
        </span>
      </div>

      {/* Endpoint tabs */}
      <div
        role="tablist"
        aria-label="API endpoints preview"
        className="flex items-center gap-1 border-b border-line px-3 py-2 sm:px-4 overflow-x-auto"
      >
        {ENDPOINTS.map((endpoint, idx) => {
          const isActive = endpoint.id === activeId;
          return (
            <button
              key={endpoint.id}
              role="tab"
              type="button"
              id={`tab-${endpoint.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${endpoint.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveId(endpoint.id)}
              onKeyDown={(event) => handleKeyDown(event, idx)}
              className={`relative shrink-0 rounded-lg px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                isActive
                  ? "text-accent-text"
                  : "text-subtle hover:text-foreground"
              }`}
            >
              {isActive ? (
                <motion.span
                  layoutId="api-tab-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-lg border border-accent-border bg-accent-soft"
                  aria-hidden="true"
                />
              ) : null}
              <span className="relative z-10 flex items-center gap-1.5">
                <span className="text-[10px] font-semibold opacity-80">
                  {endpoint.method}
                </span>
                <span>{endpoint.path}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* JSON response body */}
      <div
        role="tabpanel"
        id={`panel-${activeEndpoint.id}`}
        aria-labelledby={`tab-${activeEndpoint.id}`}
        className="min-h-[250px] overflow-x-auto bg-background/60 p-4 sm:min-h-[268px] sm:p-5"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.pre
            key={activeEndpoint.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="font-mono text-[12px] leading-[1.65] sm:text-[12.5px]"
          >
            <code>{renderJsonValue(activeEndpoint.data)}</code>
          </motion.pre>
        </AnimatePresence>
      </div>

      {/* Footer bar */}
      <div className="flex items-center justify-between border-t border-line bg-surface-subtle/40 px-4 py-2.5 sm:px-5">
        <span className="font-mono text-[11px] text-subtle">
          application/json · from data/profile.ts
        </span>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "JSON copied" : "Copy JSON response"}
          className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-muted transition-colors hover:border-line-strong hover:text-foreground cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy JSON
            </>
          )}
        </button>
      </div>
    </div>
  );
}

