"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    if (!section || !pin) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
        },
      });

      gsap.from(".about-image", {
        scale: 1.2,
        opacity: 0,
        duration: 1.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-image",
          start: "top 80%",
        },
      });

      ScrollTrigger.create({
        trigger: pin,
        start: "top top",
        end: "+=40%",
        pin: true,
        pinSpacing: true,
      });

      gsap.to(".about-horizontal", {
        xPercent: -30,
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative px-6 py-32 md:px-12 md:py-24"
    >
      <div className="mb-20 flex items-end justify-between">
        <span className="about-reveal font-mono text-xs uppercase tracking-[0.3em] text-white/40">
          01 — About
        </span>
        <span className="about-reveal font-mono text-xs text-white/30">
          Since 2015
        </span>
      </div>

      <div ref={pinRef} className="relative min-h-[80vh]">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="about-image group relative aspect-[4/5] overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                style={{
                  backgroundImage:
                    "url(https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80)",
                  filter: "grayscale(100%)",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 to-transparent" />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <h2 className="about-reveal font-display text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.05] tracking-[-0.04em] text-white">
              I engineer modern web experiences that <span className="text-white/40">scale, perform, and leave</span>{" "}
              a lasting impression.
            </h2>

            <div className="about-reveal mt-12 space-y-6 text-lg leading-relaxed text-white/50">
              <p>
                I'm Mukul — a Senior Frontend Developer with 10+ years of experience building scalable applications using React, Vue.js, React Native, Node.js, and modern JavaScript technologies.
              </p>
              <p>
                From enterprise platforms and SaaS products to healthcare systems and luxury digital experiences, I create solutions that balance performance, usability, and business impact. In addition to my professional experience, I work with businesses as a freelance web developer, helping them grow their online presence through custom website development, modern user experiences, and high-performing digital solutions.
              </p>
            </div>

            <div className="about-reveal mt-12 grid grid-cols-3 gap-8 border-t border-white/10 pt-12">
              {[
                { value: "10+", label: "Years" },
                { value: "100+", label: "Projects" },
                { value: "12", label: "Technologies" },
              ].map((stat) => (
                <div key={stat.label}>
                  <span className="font-display text-4xl font-bold text-white md:text-5xl">
                    {stat.value}
                  </span>
                  <span className="mt-2 block font-mono text-xs uppercase tracking-widest text-white/40">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="about-horizontal mt-32 overflow-hidden">
          <p className="whitespace-nowrap font-display text-[clamp(3rem,8vw,7rem)] font-bold tracking-[-0.04em] text-white/[0.06]">
            REACT · VUE · NEXT.JS · GSAP · MOTION DESIGN · UI ENGINEERING ·
            REACT · VUE · NEXT.JS · GSAP ·
          </p>
        </div>
      </div>
    </section>
  );
}
