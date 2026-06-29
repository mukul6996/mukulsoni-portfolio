"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { PiHandPointingFill } from "react-icons/pi";

interface ProjectHoverCursorProps {
  active: boolean;
  displayName: string;
  accent: string;
  mouseX: number;
  mouseY: number;
}

export function ProjectHoverCursor({
  active,
  displayName,
  accent,
  mouseX,
  mouseY,
}: ProjectHoverCursorProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: mouseX, y: mouseY });
  const smooth = useRef({ x: mouseX, y: mouseY });

  useEffect(() => {
    pos.current = { x: mouseX, y: mouseY };
  }, [mouseX, mouseY]);

  useEffect(() => {
    if (!active || !rootRef.current) return;

    const root = rootRef.current;

    const tick = () => {
      smooth.current.x += (pos.current.x - smooth.current.x) * 0.2;
      smooth.current.y += (pos.current.y - smooth.current.y) * 0.2;
      gsap.set(root, {
        left: smooth.current.x,
        top: smooth.current.y,
      });
    };

    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [active]);

  useEffect(() => {
    if (!rootRef.current) return;
    pos.current = { x: mouseX, y: mouseY };
    smooth.current = { x: mouseX, y: mouseY };
  }, [mouseX, mouseY]);

  useEffect(() => {
    if (!rootRef.current) return;

    if (active) {
      gsap.fromTo(
        rootRef.current,
        { opacity: 0, scale: 0.85 },
        { opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" },
      );
      gsap.fromTo(
        rootRef.current.querySelector(".project-cursor-label"),
        { y: 12, opacity: 0, rotate: -18 },
        { y: 0, opacity: 1, rotate: -10, duration: 0.45, ease: "back.out(1.6)", delay: 0.05 },
      );
    }
  }, [active, displayName]);

  if (!active) return null;

  return (
    <div
      ref={rootRef}
      className="project-gallery-cursor pointer-events-none fixed z-[9995] flex flex-col items-start gap-2 will-change-transform"
      style={{ left: mouseX, top: mouseY }}
      aria-hidden
    >
      {/* Hand pointer — hotspot at index fingertip */}
      <div className="project-cursor-hand -ml-1 -mt-1 -rotate-[10deg]">
        <PiHandPointingFill
          className="h-5 w-5 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
          aria-hidden
        />
      </div>

      {/* Tilted project name — Studio Namma sticker style */}
      <span
        className="project-cursor-label ml-1 block whitespace-nowrap rounded-lg px-5 py-2.5 font-display text-sm font-bold uppercase tracking-[0.14em] text-white md:px-6 md:py-3 md:text-[15px]"
        style={{
          backgroundColor: accent,
          boxShadow: `0 14px 36px ${accent}55`,
          transform: "rotate(-10deg)",
        }}
      >
        {displayName}
      </span>
    </div>
  );
}
