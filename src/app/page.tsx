import { Navbar } from "@/components/navigation/Navbar";
import { FrameHUD } from "@/components/effects/FrameHUD";
import { AudioToggle } from "@/components/effects/AudioToggle";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatementFrame } from "@/components/sections/reel/StatementFrame";
import { TwentyFourCraftsSection } from "@/components/sections/TwentyFourCraftsSection";
import { FeaturedFrame } from "@/components/sections/reel/FeaturedFrame";
import { SlateFrame } from "@/components/sections/reel/SlateFrame";
import { HorizontalGalleryFrame } from "@/components/sections/reel/HorizontalGalleryFrame";
import { PhilosophyFrame } from "@/components/sections/reel/PhilosophyFrame";
import { AboutFrame } from "@/components/sections/reel/AboutFrame";
import { ContactFrame } from "@/components/sections/reel/ContactFrame";
import { CreditsFrame } from "@/components/sections/reel/CreditsFrame";

export default function Home() {
  return (
    <div className="h-screen h-[100svh] w-full overflow-hidden bg-ink text-bone">
      <Navbar />
      <FrameHUD />
      <AudioToggle />

      {/* THE REEL — one continuous scroll, every section snaps */}
      <main className="reel" data-lenis-prevent>
        <HeroSection />
        <StatementFrame />
        <TwentyFourCraftsSection />
        <FeaturedFrame />
        <SlateFrame />
        <HorizontalGalleryFrame />
        <PhilosophyFrame />
        <AboutFrame />
        <ContactFrame />
        <CreditsFrame />
      </main>
    </div>
  );
}
