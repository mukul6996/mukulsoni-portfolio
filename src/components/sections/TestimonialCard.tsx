"use client";

import { useState } from "react";

interface TestimonialCardProps {
  quote: string;
  quoteFull?: string;
  author: string;
  role: string;
  company: string;
  offsetY?: number;
}

export function TestimonialCard({
  quote,
  quoteFull,
  author,
  role,
  company,
  offsetY = 0,
}: TestimonialCardProps) {
  const [expanded, setExpanded] = useState(false);
  const hasMore = Boolean(quoteFull && quoteFull.length > quote.length);
  const displayQuote = expanded && quoteFull ? quoteFull : quote;

  return (
    <blockquote
      className="testimonial-card flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl md:p-10"
      style={{ transform: `translateY(${offsetY}px)` }}
    >
      <div className="flex min-h-[9.5rem] flex-1 flex-col md:min-h-[10rem]">
        <p
          className={`text-base leading-relaxed text-white/70 md:text-lg ${
            !expanded ? "line-clamp-4" : ""
          }`}
        >
          &ldquo;{displayQuote}&rdquo;
          {!expanded && hasMore && "…"}
        </p>
        {hasMore && !expanded && (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="mt-4 self-start font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 transition-colors hover:text-white"
            data-cursor="hover"
          >
            See more
          </button>
        )}
        {expanded && hasMore && (
          <button
            type="button"
            onClick={() => setExpanded(false)}
            className="mt-4 self-start font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 transition-colors hover:text-white"
            data-cursor="hover"
          >
            Show less
          </button>
        )}
      </div>

      <footer className="mt-8 shrink-0 border-t border-white/10 pt-6">
        <cite className="not-italic">
          <span className="block font-display text-lg font-bold text-white">
            {author}
          </span>
          <span className="mt-1 block font-mono text-xs text-white/40">
            {role} · {company}
          </span>
        </cite>
      </footer>
    </blockquote>
  );
}
