"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { absoluteUrl, serializeJsonLd } from "@/app/lib/seo";

const BENCHMARK_FAQS = [
  {
    q: "How fast does Ugle.ai v1.0.1 index 100 hours of video?",
    a: "On a Base Mac mini, Ugle.ai indexes 100 hours of footage in 6–8 hours—easily completing overnight. On an M4 Pro Mac, throughput reaches ~22 hours of footage per hour, and a 1h 20m live demo workload finishes in ~4 minutes.",
  },
  {
    q: "Do I have to wait for an entire hard drive to finish indexing before searching?",
    a: "No. Ugle.ai uses a smallest-to-largest auto-queue that prioritizes shorter files first, making your first file searchable in ~30 seconds while longer recordings continue indexing in the background.",
  },
  {
    q: "How accurate is Ugle.ai's hybrid search and transcription?",
    a: "Ugle.ai delivers 99.4% relevant recall and 89% Top-1 best-match accuracy at 30ms query latency using Whisper Large v3 Turbo and Metal GPU BGE-M3 (60.2 texts/s). Transcription accuracy ranges from 90–95% across 99+ languages, plus an optional 701 MB 9-language Indic-Transcribe Flex pack.",
  },
  {
    q: "What are the system requirements and installer size for Ugle.ai v1.0.1?",
    a: "Ugle.ai requires macOS 13.4+ or Windows 10 64-bit+ and downloads as a ~192 MB installer. Enterprise IT teams can deploy across fleets using native Jamf PKG and Windows MSI packages.",
  },
  {
    q: "Does Ugle.ai upload footage or telemetry data to achieve these speeds?",
    a: "No. All transcription, embedding, and search run 100% locally with zero telemetry. Your local index is encrypted using an AES-256 hardware-derived key so pre-release media never leaves your machine.",
  },
  {
    q: "What happens to my local index after the 15-day free trial ends?",
    a: "The 15-day trial is completely ungated—no credit card and no account required. If you choose not to upgrade to the $225/user/yr flat license ($300/yr standard, 15% loyalty renewal, 2 personal machines), your existing index is retained in read-only mode so your work is never held hostage.",
  },
];

export default function BenchmarksFaq({
  annualPrice = "$225",
  origAnnualPrice = "$300",
}: {
  annualPrice?: string;
  origAnnualPrice?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = BENCHMARK_FAQS.map((item, idx) =>
    idx === 5
      ? {
          ...item,
          a: `The 15-day trial is completely ungated—no credit card and no account required. If you choose not to upgrade to the ${annualPrice}/user/yr flat license (${origAnnualPrice}/yr standard, 15% loyalty renewal, 2 personal machines), your existing index is retained in read-only mode so your work is never held hostage.`,
        }
      : item,
  );

  return (
    <section className="w-full border-t border-ugle-light/60 bg-[#F8FAF9] py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-8">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            Buyer FAQs
          </div>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
            Benchmark &amp; Technical Questions
          </h2>
        </div>

        <div className="divide-y divide-ugle-light/60 overflow-hidden rounded-2xl border border-ugle-light/60 bg-white shadow-sm">
          {faqs.map((item, i) => {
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
              "@id": `${absoluteUrl("/benchmarks")}#faq`,
              url: absoluteUrl("/benchmarks"),
              mainEntity: faqs.map((item) => ({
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
