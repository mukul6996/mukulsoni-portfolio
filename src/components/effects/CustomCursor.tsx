"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add("custom-cursor-active");

    const pos = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };

    const place = (el: HTMLElement, x: number, y: number) => {
      gsap.set(el, { left: x, top: y, xPercent: -50, yPercent: -50 });
    };

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      place(dot, pos.x, pos.y);
      if (label) place(label, pos.x, pos.y + 28);
    };

    const tick = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.15;
      ringPos.y += (pos.y - ringPos.y) * 0.15;
      place(ring, ringPos.x, ringPos.y);
    };

    gsap.ticker.add(tick);
    window.addEventListener("mousemove", onMove, { passive: true });

    const onEnter = (e: Event) => {
      const target = e.currentTarget as HTMLElement;
      const type = target.dataset.cursor || "hover";
      const scale = type === "view" ? 2.2 : type === "text" ? 0.6 : 1.6;
      gsap.to(ring, {
        scale,
        borderColor: "rgba(255,255,255,0.95)",
        duration: 0.35,
        ease: "power3.out",
      });
      gsap.to(dot, { scale: 0, duration: 0.25, ease: "power2.out" });
      if (label && target.dataset.cursorLabel) {
        label.textContent = target.dataset.cursorLabel;
        gsap.to(label, { opacity: 1, duration: 0.3 });
      }
    };

    const onLeave = () => {
      gsap.to(ring, {
        scale: 1,
        borderColor: "rgba(255,255,255,0.55)",
        duration: 0.35,
        ease: "power3.out",
      });
      gsap.to(dot, { scale: 1, duration: 0.25, ease: "power2.out" });
      if (label) gsap.to(label, { opacity: 0, duration: 0.25 });
    };

    const hideForProject = () => {
      gsap.to([dot, ring, label], {
        opacity: 0,
        scale: 0,
        duration: 0.2,
        ease: "power2.out",
        overwrite: true,
      });
    };

    const showAfterProject = () => {
      gsap.to(dot, { opacity: 1, scale: 1, duration: 0.25 });
      gsap.to(ring, { opacity: 1, scale: 1, duration: 0.25 });
      if (label) gsap.set(label, { opacity: 0, scale: 1 });
    };

    const bindInteractive = () => {
      document
        .querySelectorAll(
          "a, button, [data-cursor]:not([data-cursor='project']), .skill-card, input, textarea",
        )
        .forEach((el) => {
          el.removeEventListener("mouseenter", onEnter);
          el.removeEventListener("mouseleave", onLeave);
          el.addEventListener("mouseenter", onEnter);
          el.addEventListener("mouseleave", onLeave);
        });
    };

    bindInteractive();

    const onPointerOver = (e: Event) => {
      if ((e.target as HTMLElement).closest(".project-gallery-card")) hideForProject();
    };

    const onPointerOut = (e: Event) => {
      const related = (e as MouseEvent).relatedTarget as HTMLElement | null;
      const from = (e.target as HTMLElement).closest(".project-gallery-card");
      if (from && (!related || !from.contains(related))) showAfterProject();
    };

    document.addEventListener("mouseover", onPointerOver);
    document.addEventListener("mouseout", onPointerOut);

    const observer = new MutationObserver(bindInteractive);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      gsap.ticker.remove(tick);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onPointerOver);
      document.removeEventListener("mouseout", onPointerOut);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[10001] h-10 w-10 rounded-full border-2 border-white/55 will-change-transform"
        style={{ boxShadow: "0 0 20px rgba(255,255,255,0.2)" }}
        aria-hidden
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[10002] h-2.5 w-2.5 rounded-full bg-white will-change-transform"
        style={{ boxShadow: "0 0 14px rgba(255,255,255,0.9)" }}
        aria-hidden
      />
      <span
        ref={labelRef}
        className="pointer-events-none fixed top-0 left-0 z-[10002] whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.2em] text-white opacity-0 will-change-transform"
        aria-hidden
      />
    </>
  );
}
