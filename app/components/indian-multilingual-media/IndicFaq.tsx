"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { absoluteUrl, serializeJsonLd } from "@/app/lib/seo";

const BASE_FAQS = [
  {
    q: "How does Ugle.ai handle Hinglish, Tanglish, and regional code-switching?",
    a: "Out of the box, Ugle.ai delivers 90–95% transcription accuracy across 99+ global languages inside its base ~192 MB installer. For Indian media workflows, downloading the optional 701 MB Indic-Transcribe Flex pack (powered by Bodhan AI / AI4Bharat) unlocks optimized recognition across 9 Indian languages: Bengali, Gujarati, Hindi, Kannada, Malayalam, Marathi, Punjabi, Tamil, and Telugu. The engine handles fluid mid-sentence code-switching (like Hinglish and Tanglish) by keeping English words in clean Latin script rather than forcing phonetic transliterations into Indic scripts. Furthermore, unified cross-script search lets you search across all 9 Indic scripts simultaneously from a single query box.",
  },
  {
    q: "How much does Ugle.ai cost, and are there any per-hour transcription fees?",
    a: "",
  },
  {
    q: "Does my unreleased OTT or newsroom footage ever touch the internet?",
    a: "No. Ugle.ai operates 100% locally on your workstation. All transcription, indexing, and hybrid searching occur on local CPUs/GPUs without sending a single byte of video, audio, or metadata to the cloud. Your index is encrypted using an AES-256 hardware-derived key, the app contains zero telemetry, and it operates perfectly in air-gapped studio environments.",
  },
  {
    q: "How fast can my team start searching a newly ingested shoot?",
    a: "Thanks to Ugle.ai's smallest-to-largest processing queue, smaller clips are indexed first, making your first file searchable in ~30 seconds. On standard hardware, an Apple M4 Pro processes ~22 hours of video per hour of indexing, while a base Mac mini completes 100 hours of footage in 6–8 hours (ideal for overnight batch processing). Once indexed, hybrid keyword and semantic queries return results in 30 milliseconds.",
  },
  {
    q: "Will exported clips relink cleanly in Premiere Pro, DaVinci Resolve, and Final Cut Pro?",
    a: "Yes. Ugle.ai generates Multi-File Clip Lists and exports precise sequence data for major non-linear editors. It supports DaVinci Resolve EDL, Premiere Pro XML (with specialized #/? special-character relinking support to prevent offline media errors), and Final Cut Pro FCPXML. For production management, you can export Producer Approval CSVs or trimmed 200ms breath-pad MP3/MP4/ZIP audio and video review packages ready for rapid distribution over WhatsApp or email.",
  },
  {
    q: "What happens when the 15-day free trial ends?",
    a: "The 15-day trial is completely ungated—no credit card or user account registration is required. When the 15-day trial period expires, Ugle.ai transitions to a read-only mode where your local index is retained. You will never lose search access to the footage you already indexed during your evaluation, and you can upgrade to a commercial seat at any time to resume indexing new files.",
  },
];

export default function IndicFaq({
  annualPrice = "$225",
  origAnnualPrice = "$300",
}: {
  annualPrice?: string;
  origAnnualPrice?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = BASE_FAQS.map((item, idx) =>
    idx === 1
      ? {
          ...item,
          a: `Ugle.ai v1.0.1 costs a flat launch price of ${annualPrice}/user/year, discounted from the standard ${origAnnualPrice}/yr rate, with an ongoing 15% loyalty renewal discount. There are 0% metering fees and zero per-hour charges: you can index unlimited hours of footage across up to 2 personal machines per license. Payments and GST-compliant invoicing are handled via Dodo Payments MoR. Additionally, Ugle.ai offers a 100% free tier for students, educators, and qualifying non-commercial projects.`,
        }
      : item,
  );

  return (
    <section id="indic-faq" className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-8">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            Buyer FAQs
          </div>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
            Indic Transcription, Offline Security &amp; NLE Questions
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
              "@id": `${absoluteUrl("/use-cases/indian-multilingual-media")}#faq`,
              url: absoluteUrl("/use-cases/indian-multilingual-media"),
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
