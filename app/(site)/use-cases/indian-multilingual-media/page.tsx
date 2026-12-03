import type { Metadata } from "next";
import { headers } from "next/headers";
import {
  PRICE_CONFIG,
  DEFAULT_REGION,
  REGION_HEADER,
  type Region,
} from "@/app/lib/priceConfig";
import IndicHero from "@/app/components/indian-multilingual-media/IndicHero";
import {
  IndicCloudProblemSection,
  IndicLanguageMatrixSection,
} from "@/app/components/indian-multilingual-media/IndicCloudAndLanguages";
import {
  IndicWorkflowSection,
  IndicBenchmarksSection,
} from "@/app/components/indian-multilingual-media/IndicWorkflowAndBenchmarks";
import {
  IndicPricingSecuritySection,
  IndicBottomCta,
} from "@/app/components/indian-multilingual-media/IndicPricingAndCta";
import IndicFaq from "@/app/components/indian-multilingual-media/IndicFaq";
import { pageMetadata } from "@/app/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Offline Indic Video Search & Transcription",
  description:
    "Search Hindi, Tamil, Telugu & 9 Indic video archives offline in 30ms. No cloud uploads, zero per-hour fees—flat annual seat. Free 15-day trial.",
  path: "/use-cases/indian-multilingual-media",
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

export default async function IndianMultilingualMediaPage() {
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
      <IndicHero annualPrice={annualPrice} />
      <IndicCloudProblemSection
        annualPrice={annualPrice}
        origAnnualPrice={origAnnualPrice}
      />
      <IndicLanguageMatrixSection />
      <IndicWorkflowSection />
      <IndicBenchmarksSection />
      <IndicPricingSecuritySection
        annualPrice={annualPrice}
        origAnnualPrice={origAnnualPrice}
      />
      <IndicFaq
        annualPrice={annualPrice}
        origAnnualPrice={origAnnualPrice}
      />
      <IndicBottomCta annualPrice={annualPrice} />
    </main>
  );
}
