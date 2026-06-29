"use client";

import { useState, useCallback } from "react";
import { usePathname } from "next/navigation";
import { Toaster } from "sonner";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { PageLoader } from "@/components/effects/PageLoader";
import { CustomCursor } from "@/components/effects/CustomCursor";
import { GrainOverlay } from "@/components/effects/GrainOverlay";
import { AmbientLight } from "@/components/effects/AmbientLight";
import { FloatingElements } from "@/components/effects/FloatingElements";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { useIsMobile } from "@/hooks/useIsMobile";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [loaded, setLoaded] = useState(!isHome);
  const isMobile = useIsMobile();
  const onLoadComplete = useCallback(() => setLoaded(true), []);

  return (
    <SmoothScrollProvider>
      <Toaster
        position="bottom-right"
        theme="dark"
        richColors
        toastOptions={{
          className: "font-mono text-xs",
        }}
      />
      {isHome && <PageLoader onComplete={onLoadComplete} />}
      <GrainOverlay />
      {!isMobile && <CustomCursor />}
      {loaded && <AmbientLight />}
      {loaded && <FloatingElements />}
      {loaded && <ScrollProgress />}
      <div
        className={
          loaded
            ? "opacity-100 transition-opacity duration-700"
            : "pointer-events-none opacity-0"
        }
      >
        {children}
      </div>
    </SmoothScrollProvider>
  );
}
