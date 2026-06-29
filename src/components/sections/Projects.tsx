"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/lib/data";
import { ProjectCard } from "./ProjectCard";

gsap.registerPlugin(ScrollTrigger);

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".projects-header > *", {
        y: 60,
        opacity: 0,
        stagger: 0.1,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
        },
      });

      gsap.from(".project-gallery-card", {
        y: 80,
        opacity: 0,
        scale: 0.96,
        stagger: 0.12,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 80%",
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative border-t border-white/[0.06] px-6 py-32 md:px-12 md:py-24"
    >
      <div className="projects-header mb-16 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-white/40">
            03 — Selected Work
          </span>
          <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] font-bold tracking-[-0.04em] text-white">
            Digital Gallery
          </h2>
        </div>
      </div>

      <div className="projects-grid grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:gap-10">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
