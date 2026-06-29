"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import type { Project } from "@/lib/data";
import { useIsMobile } from "@/hooks/useIsMobile";
import { ProjectHoverCursor } from "@/components/effects/ProjectHoverCursor";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const isMobile = useIsMobile();
  const cardRef = useRef<HTMLAnchorElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const displayName = project.displayName;
  const accent = project.accent;

  const handleEnter = useCallback((e: React.MouseEvent) => {
    setIsHovering(true);
    setMouse({ x: e.clientX, y: e.clientY });

    if (imgRef.current) {
      gsap.to(imgRef.current, {
        scale: 1.06,
        duration: 0.8,
        ease: "power3.out",
      });
    }
  }, []);

  const handleMove = useCallback((e: React.MouseEvent) => {
    setMouse({ x: e.clientX, y: e.clientY });

    if (!cardRef.current || !imgRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(imgRef.current, {
      x: x * 20,
      y: y * 14,
      duration: 0.6,
      ease: "power2.out",
    });
  }, []);

  const handleLeave = useCallback(() => {
    setIsHovering(false);

    if (imgRef.current) {
      gsap.to(imgRef.current, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.9,
        ease: "power3.out",
      });
    }
  }, []);

  return (
    <>
      <Link
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        ref={cardRef}
        className="project-gallery-card group relative block cursor-none"
        onMouseEnter={handleEnter}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        data-cursor="project"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/[0.08] bg-[#0a0a0a] md:aspect-[5/4] md:rounded-xl">
          <div
            ref={imgRef}
            className="relative h-full w-full will-change-transform"
            style={{
              backgroundImage: `url(${project.image})`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
            }}
          >
          </div>
          <div className="pointer-events-none absolute inset-0 bg-[#050505]/0 transition-colors duration-500 group-hover:bg-[#050505]/10" />

          {isMobile && (
            <span
              className="absolute bottom-4 left-4 rounded-lg px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-white"
              style={{
                backgroundColor: accent,
                transform: "rotate(-8deg)",
              }}
            >
              {displayName}
            </span>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 md:mt-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
            {project.category}
          </span>
        </div>
      </Link>

      {!isMobile && (
        <ProjectHoverCursor
          active={isHovering}
          displayName={displayName}
          accent={accent}
          mouseX={mouse.x}
          mouseY={mouse.y}
        />
      )}
    </>
  );
}
