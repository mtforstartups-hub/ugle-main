import type { Metadata } from "next";
import { headers } from "next/headers";
import {
  PRICE_CONFIG,
  DEFAULT_REGION,
  REGION_HEADER,
  type Region,
} from "@/app/lib/priceConfig";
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

function formatCurrency(
  amount: number,
  locale: string,
  currency: string,
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export default async function ComparePage() {
  const hdrs = await headers();
  const raw = hdrs.get(REGION_HEADER) ?? null;
  const region = (raw && raw in PRICE_CONFIG ? raw : DEFAULT_REGION) as Region;
  const priceConfig = PRICE_CONFIG[region];

  const annualPrice = formatCurrency(
    priceConfig.annual,
    priceConfig.locale,
    priceConfig.currency,
  );
  const origAnnualPrice = formatCurrency(
    priceConfig.origAnnual,
    priceConfig.locale,
    priceConfig.currency,
  );

  return (
    <main>
      <CompareHero />
      <CompareMasterMatrix />
      <CompareCloudSection />
      <CompareLocalMamSection />
      <CompareNleSection />
      <CompareEconomicsSection
        annualPrice={annualPrice}
        origAnnualPrice={origAnnualPrice}
      />
      <CompareFaq />
      <CompareBottomCta annualPrice={annualPrice} />
    </main>
  );
}
