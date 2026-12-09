"use client";

import React from "react";
import { PortfolioProvider } from "@/context/PortfolioContext";
import { LenisProvider } from "@/components/effects/LenisProvider";
import { FilmGrainOverlay } from "@/components/effects/FilmGrainOverlay";
import { MouseSpotlight } from "@/components/effects/MouseSpotlight";
import { IntroPreloader } from "@/components/effects/IntroPreloader";
import { GlobalCanvas } from "@/components/three/GlobalCanvas";
import { PageTransition } from "@/components/effects/PageTransition";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <PortfolioProvider>
      <LenisProvider>
        <IntroPreloader />
        {/* Route-aware 3D scenes live behind everything */}
        <GlobalCanvas />
        <FilmGrainOverlay />
        <MouseSpotlight />
        <PageTransition>{children}</PageTransition>
      </LenisProvider>
    </PortfolioProvider>
  );
}
