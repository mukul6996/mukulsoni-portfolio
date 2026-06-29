"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".timeline-line", {
        scaleY: 0,
        duration: 1.8,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: section,
          start: "top 60%",
        },
      });

      gsap.utils.toArray<HTMLElement>(".timeline-item").forEach((item) => {
        gsap.from(item, {
          x: -40,
          opacity: 0,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });

        ScrollTrigger.create({
          trigger: item,
          start: "top center",
          end: "bottom center",
          onEnter: () => item.classList.add("is-active"),
          onLeave: () => item.classList.remove("is-active"),
          onEnterBack: () => item.classList.add("is-active"),
          onLeaveBack: () => item.classList.remove("is-active"),
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative px-6 py-32 md:px-12 md:py-24"
    >
      <div className="mb-24">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-white/40">
          04 — Journey
        </span>
        <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] font-bold tracking-[-0.04em] text-white">
          Experience
        </h2>
      </div>

      <div className="relative max-w-4xl">
        <div className="timeline-line absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-white/40 via-white/20 to-transparent md:left-8" />

        <div className="space-y-20 md:pl-24">
          {experience.map((item, i) => (
            <article
              key={i}
              className="timeline-item relative pl-12 transition-opacity duration-500 md:pl-0 [&.is-active]:opacity-100 opacity-60"
            >
              
              <span className="font-mono text-xs text-white">
                {item.period}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">
                {item.role}
              </h3>
              <p className="mt-1 font-mono text-sm text-white">
                {item.company}
              </p>
              <p className="mt-4 max-w-xl text-white leading-relaxed">
                {item.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {item.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/50"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
