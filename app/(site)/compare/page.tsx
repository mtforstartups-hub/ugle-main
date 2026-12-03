import type { Metadata } from "next";
import CompareHero from "@/app/components/compare/CompareHero";
import CompareMasterMatrix from "@/app/components/compare/CompareMasterMatrix";
import CompareCloudSection from "@/app/components/compare/CompareCloudSection";
import CompareLocalMamSection from "@/app/components/compare/CompareLocalMamSection";
import CompareNleSection from "@/app/components/compare/CompareNleSection";
import CompareEconomicsSection from "@/app/components/compare/CompareEconomicsSection";
import CompareFaq from "@/app/components/compare/CompareFaq";
import CompareBottomCta from "@/app/components/compare/CompareBottomCta";
import { pageMetadata } from "@/app/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Compare Ugle.ai vs 12 Video Search & Transcription Tools",
  description:
    "Compare Ugle.ai ($225/user/yr, 0% metering, local AI) vs 12 verified 2026 tools: Descript, Trint, Reduct, Jumper, MacWhisper, Shade, Axle AI & Iconik.",
  path: "/compare",
});

export default function ComparePage() {
  return (
    <main>
      <CompareHero />
      <CompareMasterMatrix />
      <CompareCloudSection />
      <CompareLocalMamSection />
      <CompareNleSection />
      <CompareEconomicsSection />
      <CompareFaq />
      <CompareBottomCta />
    </main>
  );
}
