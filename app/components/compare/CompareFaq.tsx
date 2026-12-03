"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { absoluteUrl, serializeJsonLd } from "@/app/lib/seo";

const COMPARE_FAQS = [
  {
    q: "How does Ugle.ai's $225/user/yr pricing compare to cloud transcription tools like Descript, Trint, and Reduct?",
    a: "Ugle.ai costs $225/user/yr flat ($300/yr standard, 15% loyalty renewal) with 0% metering and unlimited local indexing across 2 personal machines. By comparison, Descript Creator is $288/yr with a 30h/mo cap, Reduct.video Pro is $480/yr with a 300h cap, Simon Says Pro is $396/yr (or $15/hr PAYG), and Trint Pro is ~$948/seat/yr.",
  },
  {
    q: "Why choose Ugle.ai over built-in transcription inside Premiere Pro or DaVinci Resolve Studio 21?",
    a: "Premiere Pro ($275.88/yr) and DaVinci Resolve Studio 21 ($295 one-time) search inside individual open projects. Ugle.ai searches across all your drives and archives in 30ms with 99.4% relevant recall, lets non-editors export Producer Approval CSVs and 200ms breath-padded MP3/MP4/ZIP clips, and sends Multi-File Clip Lists straight into Resolve (EDL), Premiere (XML with #/? relinking), or Final Cut Pro (FCPXML).",
  },
  {
    q: "How does Ugle.ai compare to MacWhisper and Jumper?",
    a: "MacWhisper (€64–€65) is a Mac-only transcription utility, whereas Ugle.ai runs on both macOS 13.4+ and Windows 10 64-bit+ with 30ms BGE-M3 semantic hybrid search, Multi-File Clip Lists, and enterprise Jamf PKG / Windows MSI packaging. Compared to Jumper ($169 base / $399/yr Pro), Ugle.ai offers a $225/user/yr flat license (2 personal machines) plus standalone producer deliverables and the 701 MB 9-language Indic-Transcribe Flex pack.",
  },
  {
    q: "Can Ugle.ai replace expensive AI MAMs like Iconik, Axle AI, or Shade for local teams?",
    a: "For studios working primarily from local NAS or direct-attached drives, yes—Ugle.ai eliminates Shade's 500 GB cap ($357/seat/yr), Iconik's $780–$1,440/yr + $1/hr AI metering, and Axle AI's $2,988/yr+ server footprint while keeping all media encrypted locally with AES-256 and zero telemetry.",
  },
  {
    q: "Is there a free tier or trial to compare Ugle.ai against my current tool?",
    a: "Yes. Ugle.ai offers a completely ungated 15-day free trial (no credit card, no account required, read-only index retained afterward) as well as a Free Education/Non-Commercial tier.",
  },
  {
    q: "How accurate is Ugle.ai compared to cloud AI transcription services?",
    a: "Powered locally by Whisper Large v3 Turbo and Metal GPU BGE-M3 (60.2 texts/s), Ugle.ai achieves 90–95% transcription accuracy across 99+ languages (plus the 701 MB 9-language Indic-Transcribe Flex pack), 99.4% relevant recall, and 89% Top-1 best-match accuracy.",
  },
];

export default function CompareFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="compare-faq"
      className="w-full border-t border-ugle-light/60 bg-[#F8FAF9] py-16 md:py-24"
    >
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-8">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            FAQs
          </div>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
            Pricing, Accuracy &amp; Switching Questions
          </h2>
        </div>

        <div className="divide-y divide-ugle-light/60 overflow-hidden rounded-2xl border border-ugle-light/60 bg-white shadow-sm">
          {COMPARE_FAQS.map((item, i) => {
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
              "@id": `${absoluteUrl("/compare")}#faq`,
              url: absoluteUrl("/compare"),
              mainEntity: COMPARE_FAQS.map((item) => ({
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
