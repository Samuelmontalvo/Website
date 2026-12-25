"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

export function MobileMenu({ label, navigationLabel, children }: { label: string; navigationLabel: string; children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);

  useEffect(() => {
    const closeOutside = (event: Event) => {
      const panel = menu.current;
      if (panel?.open && event.target instanceof Node && !panel.contains(event.target)) panel.open = false;
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);

  return (
    <details className="mobile-menu" ref={menu}>
      <summary ref={toggle} aria-label={label}>
        <Menu aria-hidden="true" size={22} />
        <X aria-hidden="true" size={22} />
      </summary>
      <nav aria-label={navigationLabel}>{children}</nav>
    </details>
  );
}
