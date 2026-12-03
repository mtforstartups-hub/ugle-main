import type { Metadata } from "next";
import CalculatorHero from "@/app/components/calculator/CalculatorHero";
import InteractiveTcoCalculator from "@/app/components/calculator/InteractiveTcoCalculator";
import {
  CalculatorPresetsSection,
  CalculatorCapabilityMatrixSection,
} from "@/app/components/calculator/CalculatorPresetsAndMatrix";
import {
  CalculatorUploadWaitSection,
  CalculatorEnterpriseSection,
} from "@/app/components/calculator/CalculatorUploadAndEnterprise";
import CalculatorFaq from "@/app/components/calculator/CalculatorFaq";
import CalculatorBottomCta from "@/app/components/calculator/CalculatorBottomCta";
import { pageMetadata } from "@/app/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cloud vs. Local Video Transcription Calculator",
  description:
    "Compare Ugle.ai's $225/yr flat local transcription against Descript, Reduct.video, Trint, and Simon Says. Calculate upload time and annual TCO.",
  path: "/calculator",
});

export default function CalculatorPage() {
  return (
    <main>
      <CalculatorHero />
      <InteractiveTcoCalculator />
      <CalculatorPresetsSection />
      <CalculatorCapabilityMatrixSection />
      <CalculatorUploadWaitSection />
      <CalculatorEnterpriseSection />
      <CalculatorFaq />
      <CalculatorBottomCta />
    </main>
  );
}
