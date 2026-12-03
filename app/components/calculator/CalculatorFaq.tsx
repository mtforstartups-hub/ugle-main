"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { absoluteUrl, serializeJsonLd } from "@/app/lib/seo";

const CALCULATOR_FAQS = [
  {
    q: "Where do the competitor pricing numbers in this calculator come from?",
    a: "All competitor figures are directly anchored to published 2026 pricing documentation: Descript Creator ($288/yr billed annually with a 30-hour/month transcription cap), Reduct.video Pro ($480/yr billed annually with a 300-hour/year allowance), Trint Pro (~$948/seat/yr, ~$79/month billed annually), and Simon Says ($15/hr Pay-As-You-Go metering or $396/yr base for the Pro plan).",
  },
  {
    q: "Does Ugle.ai really have 0% metering if I index 1,000+ hours a year?",
    a: "Yes. Ugle.ai operates on a flat local desktop model. Commercial users pay $225/user/yr ($300/yr standard pricing) with 0% metering. Whether you index 50 hours or 5,000 hours of footage per year, your license cost remains identical. Every single license key covers 2 personal machines (e.g., your primary edit suite and a portable field laptop) and includes a 15% loyalty renewal discount for Year 2 and beyond.",
  },
  {
    q: "What hardware do I need to hit the local indexing speeds shown?",
    a: "Ugle.ai runs on macOS 13.4+ and Windows 10 64-bit+ using a lightweight ~192 MB base installer. Local throughput scales directly with your system hardware: Apple M4 Pro processes ~22 hours of video footage per hour, and a Base Mac mini indexes a 100-hour archive in 6–8 hours. Thanks to our smallest-to-largest processing queue, your first file is searchable in ~30 seconds, letting you begin work immediately without waiting for the full batch to complete.",
  },
  {
    q: "Is there a free plan for students, universities, or non-commercial projects?",
    a: "Yes. Education & Non-Commercial users pay $0 (100% free). If you are a student, educator, academic researcher, or non-commercial creator, you receive full local indexing, search, and export capabilities without paying licensing fees.",
  },
  {
    q: "How does commercial billing work for Indian and international studios?",
    a: "Commercial licensing is billed annually via Dodo Payments MoR (Merchant of Record), with localized regional checkout pricing on /pricing (including INR pricing for Indian studios and newsrooms). Multi-seat enterprise and studio fleet deployments can be managed silently through Jamf PKG (macOS) and Windows MSI installers, supported by centralized license key activation.",
  },
  {
    q: "What happens to my indexed archive if I don't subscribe after the 15-day trial?",
    a: "The 15-day trial is 100% ungated—no credit card or account creation is required to download and evaluate the software. When the 15-day active trial period ends, your existing indexed database remains intact locally in a read-only state. You retain full capability to query and search your existing local index; subscribing simply re-enables active indexing for new media files.",
  },
];

export default function CalculatorFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="calculator-faq"
      className="w-full border-t border-ugle-light/60 bg-[#F8FAF9] py-16 md:py-24"
    >
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-8">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            Buyer FAQs
          </div>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
            TCO Formula, Metering &amp; Licensing Questions
          </h2>
        </div>

        <div className="divide-y divide-ugle-light/60 overflow-hidden rounded-2xl border border-ugle-light/60 bg-white shadow-sm">
          {CALCULATOR_FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4.5 text-left transition-colors hover:bg-[#F8FAF9]"
                >
                  <h3 className="text-[15.5px] font-bold leading-snug text-ugle-slate md:text-[16.5px]">
                    {item.q}
                  </h3>
                  <ChevronDown
                    className={`size-4 shrink-0 text-ugle-gray transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#5DA233]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-0.5 text-[14.5px] leading-relaxed text-ugle-gray md:text-[15px]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "@id": `${absoluteUrl("/calculator")}#faq`,
              url: absoluteUrl("/calculator"),
              mainEntity: CALCULATOR_FAQS.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.a,
                },
              })),
            }),
          }}
        />
      </div>
    </section>
  );
}
