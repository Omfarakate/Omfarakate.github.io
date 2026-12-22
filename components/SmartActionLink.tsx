import type { ReactNode } from "react";
import { isConfiguredUrl } from "@/data/profile";

interface SmartActionLinkProps {
  url: string;
  label: string;
  children: ReactNode;
  className: string;
  download?: boolean;
  external?: boolean;
}

export function SmartActionLink({
  url,
  label,
  children,
  className,
  download = false,
  external = true,
}: SmartActionLinkProps) {
  if (isConfiguredUrl(url)) {
    const isHttp = url.startsWith("http://") || url.startsWith("https://");
    const openNewTab = external && isHttp;
    return (
      <a
        href={url}
        download={download && !isHttp ? true : undefined}
        target={openNewTab ? "_blank" : undefined}
        rel={openNewTab ? "noopener noreferrer" : undefined}
        aria-label={openNewTab ? `${label} (opens in a new tab)` : label}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <span
      role="note"
      title={`Update "${url}" in data/profile.ts`}
      aria-label={`${label} — placeholder: ${url}`}
      className={`${className} border-dashed opacity-75 cursor-not-allowed`}
    >
      {children}
    </span>
  );
}

