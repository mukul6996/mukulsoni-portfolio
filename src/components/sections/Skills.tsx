"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skills } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const getScroll = () => Math.max(track.scrollWidth - window.innerWidth + 100, 0);

      gsap.to(track, {
        x: () => -getScroll(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScroll()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      gsap.to(".skill-bar", {
        scaleX: (i) => (skills[i]?.level ?? 80) / 100,
        duration: 1.4,
        stagger: 0.08,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative overflow-hidden bg-[#080808]"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/5 to-transparent" />

      <div className="relative z-10 px-6 py-24 md:px-12 md:py-24">
        <div className="mb-16 flex items-end justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-white/40">
              02 — Expertise
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] font-bold tracking-[-0.04em] text-white">
              Skills & Tools
            </h2>
          </div>
          <span className="hidden font-mono text-xs text-white/30 md:block">
            Scroll →
          </span>
        </div>
      </div>

      <div ref={trackRef} className="flex gap-6 px-6 pb-24 md:gap-8 md:px-12 md:pb-32">
        {skills.map((skill) => (
          <article
            key={skill.name}
            className="skill-card group relative flex h-[420px] w-[300px] shrink-0 flex-col justify-between overflow-hidden rounded-lg border border-white/10 bg-white/[0.02] p-8 backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] hover:border-white/25 hover:bg-white/[0.04] md:w-[340px]"
            data-cursor="hover"
          >
            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${skill.color}40, transparent 70%)`,
                }}
              />
            </div>

            <div>
              <span className="font-mono text-xs text-white/30">
                {skill.level}%
              </span>
              <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-white">
                {skill.name}
              </h3>
            </div>

            <div>
              <div className="h-px w-full overflow-hidden bg-white/10">
                <div
                  className="skill-bar h-full w-full origin-left scale-x-0"
                  style={{
                    backgroundColor: skill.color,
                    boxShadow: `0 0 20px ${skill.color}60`,
                  }}
                />
              </div>
              <p className="mt-6 text-sm text-white/40">
                Production-grade expertise with premium implementation standards.
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
