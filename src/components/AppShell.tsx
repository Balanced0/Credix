"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  CloseIcon,
  CredixEmblem,
  InfoIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from "./Icons";
import { useTheme } from "./ThemeProvider";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/lender", label: "Lender Flow" },
  { href: "/borrower", label: "Borrower Flow" },
  { href: "/borrowers", label: "Borrowers" },
  { href: "/risk-protection", label: "Trust & Protection" },
  { href: "/admin", label: "Admin" },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        menuTriggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "var(--bg-canvas)" }}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
        style={{
          backgroundColor: "var(--bg-surface)",
          color: "var(--ink-primary)",
          border: "1px solid var(--border-strong)",
          borderRadius: "var(--radius-sm)",
        }}
      >
        Skip to main content
      </a>

      {/* Prototype simulation disclosure banner (DESIGN.md Section 8) */}
      <div
        role="status"
        className="w-full text-xs sm:text-sm px-4 py-2 border-b"
        style={{
          backgroundColor: "var(--status-info-tint)",
          color: "var(--status-info-ink)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="max-w-[1200px] mx-auto flex items-center gap-2">
          <InfoIcon className="h-4 w-4 shrink-0" />
          <p>
            Prototype environment: transactions, KYC checks, and balances shown here are simulated.
          </p>
        </div>
      </div>

      {/* Primary Header */}
      <header
        className="sticky top-0 z-30 border-b"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 min-h-[44px] pr-2 font-semibold tracking-tight text-lg"
              style={{ color: "var(--ink-primary)" }}
            >
              <CredixEmblem style={{ color: "var(--brand-text)" }} />
              <span>Credix</span>
            </Link>

            <nav aria-label="Primary" className="hidden md:flex items-center gap-2">
              {NAV_ITEMS.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className="inline-flex items-center min-h-[44px] px-3 text-sm font-medium transition-colors"
                    style={{
                      color: active ? "var(--brand-ink)" : "var(--ink-secondary)",
                      backgroundColor: active ? "var(--brand-tint)" : "transparent",
                      borderRadius: "var(--radius-sm)",
                    }}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-3 text-sm font-medium transition-colors"
              style={{
                backgroundColor: "var(--bg-surface)",
                color: "var(--ink-primary)",
                border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              {theme === "light" ? <MoonIcon /> : <SunIcon />}
              <span className="hidden sm:inline">
                {theme === "light" ? "Dark mode" : "Light mode"}
              </span>
            </button>

            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="md:hidden inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3 text-sm font-medium"
              style={{
                backgroundColor: "var(--bg-surface)",
                color: "var(--ink-primary)",
                border: "1px solid var(--border-default)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
              <span>Menu</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="md:hidden border-t px-4 py-3 space-y-1"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
              boxShadow: "var(--shadow-md)",
            }}
          >
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="flex items-center min-h-[44px] px-3 text-sm font-medium"
                  style={{
                    color: active ? "var(--brand-ink)" : "var(--ink-primary)",
                    backgroundColor: active ? "var(--brand-tint)" : "transparent",
                    borderRadius: "var(--radius-sm)",
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {children}
      </main>

      <footer
        className="border-t py-6 px-4 sm:px-6"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
          <div>
            <p className="font-semibold" style={{ color: "var(--ink-primary)" }}>
              Credix
            </p>
            <p style={{ color: "var(--ink-secondary)" }}>
              Peer-to-peer financing interface for Bangladeshi small-business borrowers and everyday lenders.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center min-h-[44px] underline underline-offset-4"
                style={{ color: "var(--ink-secondary)" }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
