"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { navLinks } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollLock } from "@/hooks/useScrollLock";
import { cn } from "@/lib/cn";

const sectionIds = navLinks.map((link) => link.href.slice(1));

export function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  // Mobile menu: lock page scroll and close with Escape
  useScrollLock(open);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  // Transparent over the scroll story (as in Figma), solid below it
  const solid = active === "gallery" || active === "contact";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,padding] duration-500",
        solid && "bg-ink/70 pb-16 backdrop-blur-md lg:pb-20",
      )}
    >
      {/* Figma: 1745px wide bar, 32px from the top, logo — links — button */}
      <nav
        aria-label="Main"
        className={cn(
          "page-container flex items-center justify-between transition-[padding] duration-500",
          solid ? "pt-16 lg:pt-20" : "pt-20 lg:pt-32",
        )}
      >
        <a
          href="#home"
          onClick={close}
          className="font-display fs-24 tracking-[-0.03em] text-brand lg:fs-ui-23.25"
        >
          Nitro
        </a>

        {/* Desktop links */}
        <ul className="hidden w-848 items-center justify-between lg:flex">
          {navLinks.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "fs-ui-16 leading-[1.5] transition-colors hover:text-brand",
                    isActive ? "text-brand" : "text-white",
                  )}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:block">
          <Button href="#shop" variant="brand">
            Buy Now
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="relative z-10 flex size-44 flex-col items-center justify-center gap-6 lg:hidden"
        >
          <span
            className={cn(
              "h-2 w-24 bg-white transition-transform duration-300",
              open && "translate-y-4 rotate-45",
            )}
          />
          <span
            className={cn(
              "h-2 w-24 bg-white transition-transform duration-300",
              open && "-translate-y-4 -rotate-45",
            )}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 -z-10 bg-ink/95 backdrop-blur-sm lg:hidden"
      >
        <ul className="flex h-full flex-col items-center justify-center gap-28">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={close}
                className={cn(
                  "font-display fs-40 tracking-[-0.03em]",
                  active === link.href.slice(1) ? "text-brand" : "text-white",
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-12">
            <Button href="#shop" variant="brand" onClick={close}>
              Buy Now
            </Button>
          </li>
        </ul>
      </div>
    </header>
  );
}
