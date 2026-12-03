import type { Metadata } from "next";
import { headers } from "next/headers";
import {
  PRICE_CONFIG,
  DEFAULT_REGION,
  REGION_HEADER,
  type Region,
} from "@/app/lib/priceConfig";
import IntegrationsHero from "@/app/components/integrations/IntegrationsHero";
import {
  NativeNleSection,
  ProducerExportsSection,
} from "@/app/components/integrations/IntegrationsNleSections";
import {
  TranscriptPolishSection,
  PlatformSecuritySection,
  LocalHandoffSection,
  IntegrationsBottomCta,
} from "@/app/components/integrations/IntegrationsWorkflowSections";
import IntegrationsFaq from "@/app/components/integrations/IntegrationsFaq";
import { pageMetadata } from "@/app/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Ugle.ai Integrations: Resolve EDL, Premiere XML & FCPXML",
  description:
    "Export Multi-File Clip Lists from Ugle.ai to DaVinci Resolve (EDL), Premiere Pro (XML), Final Cut Pro (FCPXML), CSV, SRT/VTT & 200ms breath pad MP3/MP4.",
  path: "/integrations",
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

export default async function IntegrationsPage() {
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
      <IntegrationsHero />
      <NativeNleSection />
      <ProducerExportsSection />
      <TranscriptPolishSection />
      <PlatformSecuritySection
        annualPrice={annualPrice}
        origAnnualPrice={origAnnualPrice}
      />
      <LocalHandoffSection />
      <IntegrationsFaq />
      <IntegrationsBottomCta annualPrice={annualPrice} />
    </main>
  );
}
