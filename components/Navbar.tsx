"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      if (window.scrollY < 160) {
        setActiveId("");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = profile.nav.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) {
          setActiveId("");
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${scrolled
        ? "border-b border-line bg-background/85 backdrop-blur-md"
        : "border-b border-transparent bg-background/70 backdrop-blur-sm"
        }`}
    >
      <div className="flex items-center gap-2 px-4 w-full justify-between h-16">
        <a
          href="#top"
          className="inline-flex items-center gap-3 text-base font-bold tracking-tight text-foreground transition-colors hover:text-accent-text sm:text-lg"
        >
          <span
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-accent-border bg-accent-soft font-mono text-sm font-semibold text-accent-text"
            aria-hidden="true"
          >
            {profile.initials}
          </span>
          <span className="truncate max-w-[180px] sm:max-w-none">
            {profile.name}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex lg:gap-1.5">
          {profile.nav.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-md px-3 py-2 text-[0.9375rem] font-medium transition-colors lg:px-3.5 lg:text-base ${isActive
                  ? "bg-accent-soft text-accent-text"
                  : "text-muted hover:text-foreground"
                  }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="ml-2 pl-2 border-l border-line">
            <ThemeToggle />
          </div>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-foreground cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b border-line bg-surface md:hidden"
          >
            <div className="mx-auto flex w-full max-w-[1520px] flex-col gap-1 px-6 py-3 sm:px-10">
              {profile.nav.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded-md px-3.5 py-2.5 text-base font-medium transition-colors ${isActive
                      ? "bg-accent-soft text-accent-text"
                      : "text-muted hover:bg-surface-subtle hover:text-foreground"
                      }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>

      {/* Thin scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="pointer-events-none h-[2px] w-full origin-left bg-accent"
        aria-hidden="true"
      />
    </header>
  );
}

