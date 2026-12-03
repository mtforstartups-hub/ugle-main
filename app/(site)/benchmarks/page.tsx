import type { Metadata } from "next";
import { headers } from "next/headers";
import {
  PRICE_CONFIG,
  DEFAULT_REGION,
  REGION_HEADER,
  type Region,
} from "@/app/lib/priceConfig";
import BenchmarksHero from "@/app/components/benchmarks/BenchmarksHero";
import IndexingSection from "@/app/components/benchmarks/IndexingSection";
import SearchAccuracySection from "@/app/components/benchmarks/SearchAccuracySection";
import MultilingualSection from "@/app/components/benchmarks/MultilingualSection";
import {
  SecurityFootprintSection,
  MethodologyEconomicsSection,
  BenchmarksBottomCta,
} from "@/app/components/benchmarks/BenchmarksLowerSections";
import BenchmarksFaq from "@/app/components/benchmarks/BenchmarksFaq";
import { pageMetadata } from "@/app/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "v1.0.1 Benchmarks: Speed, Recall & Latency",
  description:
    "See Ugle.ai v1.0.1 local AI benchmarks: ~22 hrs/hr on M4 Pro, 99.4% recall, 30ms hybrid search, and 90–95% transcription accuracy across 99+ languages.",
  path: "/benchmarks",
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

export default async function BenchmarksPage() {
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
      <BenchmarksHero />
      <IndexingSection />
      <SearchAccuracySection />
      <MultilingualSection />
      <SecurityFootprintSection
        annualPrice={annualPrice}
        origAnnualPrice={origAnnualPrice}
      />
      <MethodologyEconomicsSection annualPrice={annualPrice} />
      <BenchmarksFaq
        annualPrice={annualPrice}
        origAnnualPrice={origAnnualPrice}
      />
      <BenchmarksBottomCta />
    </main>
  );
}
