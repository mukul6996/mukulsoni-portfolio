"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const blobs = [
  { className: "top-[15%] left-[10%] h-64 w-64", delay: 0 },
  { className: "top-[60%] right-[8%] h-96 w-96", delay: 0.5 },
  { className: "bottom-[20%] left-[30%] h-48 w-48", delay: 1 },
];

export function FloatingElements() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const blobs = containerRef.current?.querySelectorAll(".float-blob");
    if (!blobs) return;

    blobs.forEach((blob, i) => {
      gsap.to(blob, {
        y: "+=40",
        x: i % 2 === 0 ? "+=20" : "-=20",
        duration: 4 + i,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.3,
      });
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
      aria-hidden
    >
      {blobs.map((blob, i) => (
        <div
          key={i}
          className={`float-blob absolute rounded-full bg-gradient-to-br from-violet-500/10 via-transparent to-cyan-500/5 blur-3xl ${blob.className}`}
        />
      ))}
    </div>
  );
}
