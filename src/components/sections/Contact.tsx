"use client";

import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "sonner";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Input } from "@/components/ui/input";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { socialLinks, contactEmail } from "@/lib/data";
import {
  submitContactForm,
  type ContactFormData,
} from "@/lib/api/contact";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".contact-reveal", {
        y: 80,
        opacity: 0,
        stagger: 0.1,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const onSubmit = async (data: ContactFormData) => {
    try {
      const result = await submitContactForm(data);

      if (result.success) {
        toast.success(result.message);
        reset();
        return;
      }

      toast.error(result.message);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message ??
          "Unable to send message. Please try again.";
        toast.error(message);
        return;
      }

      toast.error("Network error. Please check your connection and try again.");
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative z-20 bg-[#050505] px-6 pb-24 pt-32 md:px-12 md:pb-32 md:pt-48"
    >
      <div className="contact-reveal mb-20">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-white/40">
          06 — Connect
        </span>
        <h2 className="mt-8 font-display text-[clamp(3rem,10vw,9rem)] font-bold leading-[0.9] tracking-[-0.05em] text-white">
          Let&apos;s create
          <br />
          <span className="text-white/30">something</span>
          <br />
          extraordinary.
        </h2>
      </div>

      <div className="contact-reveal grid gap-16 lg:grid-cols-2">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-10" noValidate>
          <div className="group relative">
            <label
              htmlFor="contact-name"
              className="mb-2 block font-mono text-xs uppercase tracking-widest text-white/40"
            >
              Name
            </label>
            <Input
              id="contact-name"
              placeholder="Your name"
              className="contact-input"
              data-cursor="text"
              aria-invalid={Boolean(errors.name)}
              {...register("name", {
                required: "Name is required.",
                minLength: {
                  value: 2,
                  message: "Name must be at least 2 characters.",
                },
              })}
            />
            {errors.name && (
              <p className="mt-2 font-mono text-xs text-red-400">
                {errors.name.message}
              </p>
            )}
            <span className="absolute bottom-0 left-0 h-px w-0 bg-white transition-all duration-500 group-focus-within:w-full" />
          </div>

          <div className="group relative">
            <label
              htmlFor="contact-email"
              className="mb-2 block font-mono text-xs uppercase tracking-widest text-white/40"
            >
              Email
            </label>
            <Input
              id="contact-email"
              type="email"
              placeholder="you@company.com"
              data-cursor="text"
              aria-invalid={Boolean(errors.email)}
              {...register("email", {
                required: "Email is required.",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email address.",
                },
              })}
            />
            {errors.email && (
              <p className="mt-2 font-mono text-xs text-red-400">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="group relative">
            <label
              htmlFor="contact-message"
              className="mb-2 block font-mono text-xs uppercase tracking-widest text-white/40"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              placeholder="Tell me about your project..."
              rows={4}
              className="flex w-full resize-none border-0 border-b border-white/15 bg-transparent py-3 text-lg text-white placeholder:text-white/30 focus-visible:border-white/60 focus-visible:outline-none transition-colors duration-500"
              data-cursor="text"
              aria-invalid={Boolean(errors.message)}
              {...register("message", {
                required: "Message is required.",
                minLength: {
                  value: 10,
                  message: "Message must be at least 10 characters.",
                },
              })}
            />
            {errors.message && (
              <p className="mt-2 font-mono text-xs text-red-400">
                {errors.message.message}
              </p>
            )}
          </div>

          <MagneticButton
            type="submit"
            disabled={isSubmitting}
            className="relative overflow-hidden rounded-full bg-white px-12 py-5 font-mono text-xs uppercase tracking-[0.25em] text-black transition-shadow hover:shadow-[0_0_60px_rgba(255,255,255,0.25)] disabled:cursor-not-allowed disabled:opacity-60"
            data-cursor="pointer"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </MagneticButton>
        </form>

        <div className="contact-reveal flex flex-col justify-between">
          <div>
            <p className="text-lg leading-relaxed text-white/50">
              Ready to elevate your digital presence? I&apos;m available for
              freelance projects, collaborations, and full-time opportunities.
            </p>
            <a
              href={`mailto:${contactEmail}`}
              className="mt-8 inline-block font-display text-2xl text-white transition-opacity hover:opacity-60 md:text-3xl"
              data-cursor="hover"
            >
              {contactEmail}
            </a>
          </div>

          <div className="mt-16 space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-white/30">
              Social
            </p>
            <div className="flex flex-wrap gap-6">
              {socialLinks.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm text-white/50 transition-colors hover:text-white"
                  data-cursor="hover"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
