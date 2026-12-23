import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const dynamic = "force-static";
export const alt = `${profile.name} — ${profile.title}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0b1120",
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          padding: "64px 72px",
          color: "#f1f5f9",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "10px",
                backgroundColor: "rgba(20,184,166,0.14)",
                border: "1px solid rgba(45,212,191,0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#2dd4bf",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              {profile.initials}
            </div>
            <span style={{ fontSize: "22px", fontWeight: 600, color: "#e2e8f0" }}>
              {profile.location}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 18px",
              borderRadius: "9999px",
              backgroundColor: "rgba(20,184,166,0.14)",
              border: "1px solid rgba(45,212,191,0.35)",
              color: "#2dd4bf",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            {profile.title}
          </div>
        </div>

        {/* Center copy */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#f8fafc",
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              fontSize: "29px",
              lineHeight: 1.4,
              color: "#94a3b8",
              maxWidth: "920px",
            }}
          >
            {profile.tagline}
          </div>
        </div>

        {/* Bottom stats */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #1e293b",
            paddingTop: "28px",
          }}
        >
          <div style={{ display: "flex", gap: "16px" }}>
            {["Next.js", "NestJS", "SQL", "Docker", "Kubernetes", "Redis"].map(
              (tech) => (
                <span
                  key={tech}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "8px",
                    backgroundColor: "#111827",
                    border: "1px solid #1e293b",
                    color: "#cbd5e1",
                    fontSize: "18px",
                  }}
                >
                  {tech}
                </span>
              )
            )}
          </div>

          <span style={{ fontSize: "19px", fontWeight: 600, color: "#2dd4bf" }}>
            30+ APIs · 36% faster · 180+ LeetCode
          </span>
        </div>
      </div>
    ),
    size
  );
}

