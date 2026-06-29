"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import SplitType from "split-type";
import { HiArrowDown } from "react-icons/hi2";

const lines = [
  "Mukul",
  "Frontend Developer",
  "Creative Builder",
  "Crafting Premium Digital Experiences",
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const splits: SplitType[] = [];

    section.querySelectorAll(".hero-line").forEach((el, i) => {
      const split = new SplitType(el as HTMLElement, { types: "chars" });
      splits.push(split);
      gsap.from(split.chars, {
        yPercent: 120,
        opacity: 0,
        rotateX: -40,
        stagger: 0.02,
        duration: 1.4,
        ease: "expo.out",
        delay: 0.4 + i * 0.15,
      });
    });

    gsap.from(".hero-sub", {
      y: 40,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out",
      delay: 1.8,
    });

    gsap.from(".hero-scroll", {
      opacity: 0,
      y: 20,
      duration: 1,
      delay: 2.4,
      ease: "power3.out",
    });

    if (bgRef.current) {
      gsap.from(bgRef.current, {
        scale: 1.2,
        duration: 2.5,
        ease: "power2.out",
      });
    }

    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      if (visualRef.current) {
        gsap.to(visualRef.current, {
          x: nx * 30,
          y: ny * 20,
          duration: 1.2,
          ease: "power2.out",
        });
      }
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          x: nx * -15,
          y: ny * -10,
          duration: 1.5,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      splits.forEach((s) => s.revert());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen flex-col justify-end overflow-hidden px-6 pb-16 pt-32 md:px-12 md:pb-24"
    >
      <div
        ref={bgRef}
        className="hero-bg absolute inset-0 -z-10 will-change-transform"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-violet-950/20 via-[#050505] to-[#050505]" />
        <div className="absolute top-1/4 right-0 h-[60vh] w-[60vh] rounded-full bg-gradient-radial from-white/[0.03] to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[40vh] w-full bg-gradient-to-t from-[#050505] to-transparent" />
      </div>

      <div className="relative z-10 grid gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          {lines.map((line, i) => (
            <h1
              key={line}
              className={`hero-line font-display font-bold leading-[0.9] tracking-[-0.05em] text-white ${
                i === 0
                  ? "text-[clamp(4rem,15vw,12rem)]"
                  : i === 1
                    ? "text-[clamp(1.5rem,4vw,3rem)] text-white/90 mt-2"
                    : i === 2
                      ? "text-[clamp(1.25rem,3vw,2.5rem)] text-white/60 mt-1"
                      : "text-[clamp(1rem,2vw,1.5rem)] text-white/40 mt-6 max-w-2xl font-normal tracking-[-0.02em]"
              }`}
            >
              {line}
            </h1>
          ))}

          <p className="hero-sub mt-12 max-w-md font-mono text-xs uppercase tracking-[0.25em] text-white/40">
            Based in India · Crafting digital experiences since 2015
          </p>
        </div>

        <div className="lg:col-span-4">
          <div
            ref={visualRef}
            className="relative aspect-[3/4] w-full max-w-sm overflow-hidden rounded-sm will-change-transform"
            data-cursor="view"
            data-cursor-label="Explore"
          >
            <Image
              src="/images/mukul-hero.png"
              alt="Mukul Soni"
              fill
              priority
              className="object-cover object-[center_20%] contrast-[1.05]"
              sizes="(max-width: 1024px) 100vw, 400px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
            <div className="absolute inset-0 border border-white/10" />
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="hero-scroll absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/30 transition-colors hover:text-white/60"
        data-cursor="pointer"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
          Scroll
        </span>
        <HiArrowDown className="animate-bounce-slow text-lg" />
      </a>

      <div className="marquee-container absolute bottom-24 left-0 right-0 overflow-hidden opacity-[0.06] md:bottom-32">
        <div className="marquee-track flex whitespace-nowrap">
          {[...Array(4)].map((_, i) => (
            <span
              key={i}
              className="mx-8 font-display text-[clamp(4rem,10vw,8rem)] font-bold tracking-[-0.05em]"
            >
              CREATIVE DEVELOPER — MOTION DESIGN — PREMIUM UI —
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
