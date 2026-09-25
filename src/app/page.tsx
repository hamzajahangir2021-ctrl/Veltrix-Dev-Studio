import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { WhyVeltric } from "@/components/sections/WhyVeltric";
import { Process } from "@/components/sections/Process";
import { Technologies } from "@/components/sections/Technologies";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { VeltricAssistant } from "@/components/assistant/VeltricAssistant";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesPreview />
      <SelectedWork />
      <WhyVeltric />
      <Process />
      <Technologies />
      <FinalCTA />
      <VeltricAssistant />
    </>
  );
}
