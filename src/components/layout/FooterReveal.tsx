"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function useLiveTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }),
      );
    };
    format();
    const id = setInterval(format, 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export function FooterReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const liveTime = useLiveTime();

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    const bg = bgRef.current;
    if (!section || !text) return;

    const contact = document.getElementById("contact");
    const scrollTrigger = contact
      ? {
          trigger: contact,
          start: "bottom bottom",
          end: "+=100%",
          pin: section,
          scrub: 1.2,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        }
      : {
          trigger: section,
          start: "top top",
          end: "+=100%",
          pin: true,
          scrub: 1.2,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger,
      });

      tl.fromTo(
        text,
        {
          yPercent: 115,
          scale: 1.14,
          opacity: 0.5,
          letterSpacing: "0.06em",
        },
        {
          yPercent: 0,
          scale: 1,
          opacity: 1,
          letterSpacing: "-0.03em",
          ease: "none",
          duration: 1,
        },
        0,
      );

      if (bg) {
        tl.fromTo(
          bg,
          { yPercent: 6, scale: 1.04 },
          { yPercent: 0, scale: 1, ease: "none", duration: 1 },
          0,
        );
      }

      gsap.from(".footer-meta-item", {
        y: 24,
        opacity: 0,
        stagger: 0.07,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contact ?? section,
          start: contact ? "bottom 90%" : "top 85%",
        },
      });
    }, section);

    const onMove = (e: MouseEvent) => {
      if (!text || !section) return;
      const rect = section.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      gsap.to(text, {
        x: nx * 20,
        duration: 1.5,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="footer"
      className="footer-reveal relative z-10 -mt-[100vh] min-h-screen bg-[#050505] text-white"
      aria-label="Footer"
    >
      <div
        className="pointer-events-none absolute inset-0 z-[2] opacity-[0.06] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
        aria-hidden
      />

      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#050505] to-[#141414]"
        aria-hidden
      />

      <div className="relative z-20 flex min-h-screen flex-col">
        {/* Giant typography — rises on scroll */}
        <div className="relative flex flex-1 items-end justify-center overflow-hidden">
          <div ref={textRef} className="footer-reveal-text w-full will-change-transform">
            <h2
              className="footer-display-text select-none text-center font-footer text-[clamp(6rem,32vw,24rem)] font-normal uppercase leading-[0.8] tracking-[-0.03em] text-white antialiased"
              style={{
                textShadow:
                  "0 2px 0 rgba(255,255,255,0.12), 0 28px 90px rgba(255,255,255,0.06)",
              }}
            >
              MUKUL
            </h2>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="footer-reveal-meta flex items-center justify-between border-t border-white/[0.06] px-6 py-5 md:px-12">
          <Link
            href="/"
            className="footer-meta-item font-mono text-[10px] uppercase tracking-[0.25em] text-white/40 transition-colors hover:text-white"
            data-cursor="text"
          >
            MS © {new Date().getFullYear()}
          </Link>
          <a
            href="#contact"
            className="footer-meta-item font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-white"
            data-cursor="pointer"
          >
            Let&apos;s talk →
          </a>
        </div>
      </div>
    </section>
  );
}
