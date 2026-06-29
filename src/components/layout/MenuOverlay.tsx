"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { navLinks, socialLinks, contactEmail } from "@/lib/data";
import { cn } from "@/lib/utils";

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function MenuOverlay({ open, onClose }: MenuOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const panel = panelRef.current;
    if (!overlay || !panel) return;

    if (open) {
      document.body.style.overflow = "hidden";
      gsap.set(overlay, { display: "flex", pointerEvents: "auto" });
      gsap.fromTo(
        panel,
        { clipPath: "circle(0% at calc(100% - 3rem) 3rem)" },
        {
          clipPath: "circle(150% at calc(100% - 3rem) 3rem)",
          duration: 1.2,
          ease: "power4.inOut",
        },
      );
      gsap.fromTo(
        ".menu-item",
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.9,
          ease: "expo.out",
          delay: 0.3,
        },
      );
    } else {
      gsap.to(panel, {
        clipPath: "circle(0% at calc(100% - 3rem) 3rem)",
        duration: 0.8,
        ease: "power4.inOut",
        onComplete: () => {
          gsap.set(overlay, { display: "none", pointerEvents: "none" });
          document.body.style.overflow = "";
        },
      });
    }
  }, [open]);

  return (
    <div
      ref={overlayRef}
      className={cn(
        "fixed inset-0 z-[7500] hidden items-center justify-center",
        open && "flex",
      )}
    >
      <div
        ref={panelRef}
        className="absolute inset-0 flex flex-col justify-between bg-[#050505]/95 p-8 backdrop-blur-2xl md:p-16"
        style={{ clipPath: "circle(0% at calc(100% - 3rem) 3rem)" }}
      >
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="font-mono text-xs uppercase tracking-[0.3em] text-white/50 transition-colors hover:text-white"
            data-cursor="pointer"
          >
            Close
          </button>
        </div>

        <nav className="flex flex-col gap-2 md:gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="menu-item group relative overflow-hidden font-display text-[clamp(2.5rem,8vw,6rem)] font-bold leading-none tracking-[-0.04em] text-white transition-colors hover:text-white/70"
              data-cursor="text"
            >
              <span className="relative z-10">{link.label}</span>
              <span className="absolute bottom-2 left-0 h-px w-0 bg-white transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="menu-item flex flex-col gap-4 md:flex-row md:justify-between">
          <a
            href={`mailto:${contactEmail}`}
            className="font-mono text-sm text-white/50 transition-colors hover:text-white"
          >
            {contactEmail}
          </a>
          <div className="flex flex-wrap gap-6">
            {socialLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-widest text-white/40 transition-colors hover:text-white"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
