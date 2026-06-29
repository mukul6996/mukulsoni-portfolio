"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { testimonials } from "@/lib/data";
import { TestimonialCard } from "./TestimonialCard";
import { HiArrowUpRight } from "react-icons/hi2";

gsap.registerPlugin(ScrollTrigger);

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".testimonial-card", {
        y: 80,
        opacity: 0,
        scale: 0.95,
        stagger: 0.15,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
        },
      });

      section.querySelectorAll(".testimonial-card").forEach((card, i) => {
        gsap.to(card, {
          y: `+=${15 + i * 2}`,
          duration: 2.5 + i * 0.3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative overflow-hidden px-6 py-32 md:px-12 md:py-24"
    >
      <div className="absolute inset-0 bg-gradient-radial from-violet-950/10 via-transparent to-transparent" />

      <div className="relative z-10 mb-10 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-white/40">
          05 — Voices
        </span>
        <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] font-bold tracking-[-0.04em] text-white">
          What They Say
        </h2>
      </div>

      <div className="relative z-10 grid items-stretch gap-8 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <TestimonialCard
            key={t.author}
            quote={t.quote}
            quoteFull={t.quoteFull}
            author={t.author}
            role={t.role}
            company={t.company}
            offsetY={i * 20}
          />
        ))}
      </div>
    </section>
  );
}
