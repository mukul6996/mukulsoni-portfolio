"use client";

import { cn } from "@/lib/utils";
import { useMagnetic } from "@/hooks/useMagnetic";

interface MagneticButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  dataCursor?: string;
}

export function MagneticButton({
  children,
  className,
  strength = 0.35,
  dataCursor = "pointer",
  ...props
}: MagneticButtonProps) {
  const { ref, onMouseMove, onMouseLeave } =
    useMagnetic<HTMLButtonElement>(strength);

  return (
    <button
      ref={ref}
      className={cn(
        "magnetic-btn relative inline-flex items-center justify-center will-change-transform",
        className,
      )}
      data-cursor={dataCursor}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      {...props}
    >
      {children}
    </button>
  );
}
