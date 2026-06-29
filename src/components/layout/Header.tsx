"use client";

import { useState } from "react";
import { MenuOverlay } from "./MenuOverlay";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[7000] flex items-center justify-between px-6 py-6 md:px-12 md:py-8">
        <a
          href="#"
          className="font-display text-sm font-bold tracking-[0.2em] text-white mix-blend-difference"
          data-cursor="text"
        >
          MS
        </a>

        <div className="flex items-center gap-6">
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 md:block">
            Available for work
          </span>
          <MagneticButton
            className="group flex h-12 w-12 flex-col items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-md transition-colors hover:border-white/30"
            onClick={() => setMenuOpen(true)}
            data-cursor="pointer"
            aria-label="Open menu"
          >
            <span className="h-px w-5 bg-white transition-transform group-hover:w-6" />
            <span className="h-px w-5 bg-white/70 transition-transform group-hover:w-4" />
          </MagneticButton>
        </div>
      </header>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
