"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface PageLoaderProps {
  onComplete: () => void;
}

export function PageLoader({ onComplete }: PageLoaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const counter = { value: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(container, {
          yPercent: -100,
          duration: 1.2,
          ease: "power4.inOut",
          delay: 0.3,
          onComplete: () => {
            container.style.display = "none";
            onComplete();
          },
        });
      },
    });

    tl.to(counter, {
      value: 100,
      duration: 2.2,
      ease: "power2.inOut",
      onUpdate: () => setProgress(Math.round(counter.value)),
    })
      .to(".loader-line", { scaleX: 1, duration: 2.2, ease: "power2.inOut" }, 0)
      .fromTo(
        ".loader-char",
        { yPercent: 120, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 1,
          ease: "expo.out",
        },
        0.2,
      );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="loader fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#050505]"
    >
      <div className="flex overflow-hidden">
        {"MUKUL".split("").map((char, i) => (
          <span
            key={i}
            className="loader-char inline-block font-display text-[clamp(3rem,12vw,8rem)] font-bold tracking-[-0.06em] text-white"
          >
            {char}
          </span>
        ))}
      </div>
      <div className="mt-16 w-48 overflow-hidden md:w-64">
        <div className="loader-line h-px w-full origin-left scale-x-0 bg-white/30" />
      </div>
      <span className="mt-6 font-mono text-xs tracking-[0.3em] text-white/40">
        {String(progress).padStart(3, "0")}
      </span>
    </div>
  );
}
