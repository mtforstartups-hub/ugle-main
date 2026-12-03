"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { absoluteUrl, serializeJsonLd } from "@/app/lib/seo";

const INTEGRATIONS_FAQS = [
  {
    q: "Which video editing apps (NLEs) does Ugle.ai v1.0.1 export to?",
    a: "Ugle.ai v1.0.1 exports Multi-File Clip Lists directly to DaVinci Resolve (EDL), Adobe Premiere Pro (XML with #/? filename relinking), and Final Cut Pro (FCPXML).",
  },
  {
    q: "How does Ugle.ai handle special characters in Premiere Pro XML relinking?",
    a: "Ugle.ai's Premiere Pro XML exporter includes built-in #/? filename relinking so clips stored in folders or filenames containing # or ? characters reconnect cleanly to your original local media without broken-link dialogs.",
  },
  {
    q: "What is the 200ms breath pad on MP3, MP4, and ZIP clip exports?",
    a: "When you export standalone audio or video soundbites (MP3, MP4, or bundled ZIP), Ugle.ai automatically adds a 200ms breath pad around the selected dialogue so clips sound natural and never chop off the opening or closing syllable.",
  },
  {
    q: "Can producers and non-editors review selects without opening an NLE?",
    a: "Yes. You can export a structured Producer Approval CSV for spreadsheet-based story sign-off, send 200ms breath-padded MP3/MP4/ZIP review clips, or share clean TXT and Markdown transcripts.",
  },
  {
    q: "What subtitle and transcript formats can Ugle.ai export?",
    a: "Ugle.ai exports time-coded SRT and VTT caption files alongside plain-text TXT and Markdown transcripts. Before exporting, you can polish text using Green/Orange/Red Confidence Bubbles, Cmd+Enter Edit-in-Place, and Replace All.",
  },
  {
    q: "How do studio IT teams deploy Ugle.ai across multiple Mac and Windows edit bays?",
    a: "Ugle.ai provides native Jamf PKG installers for macOS 13.4+ and Windows MSI installers for Windows 10 64-bit+. The installer is ~192 MB, operates with zero telemetry, and encrypts local indexes with AES-256 hardware-derived keys.",
  },
];

export default function IntegrationsFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full border-t border-ugle-light/60 bg-[#F8FAF9] py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-8">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            Buyer FAQs
          </div>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
            NLE Export &amp; IT Integration Questions
          </h2>
        </div>

        <div className="divide-y divide-ugle-light/60 overflow-hidden rounded-2xl border border-ugle-light/60 bg-white shadow-sm">
          {INTEGRATIONS_FAQS.map((item, i) => {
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
              "@id": `${absoluteUrl("/integrations")}#faq`,
              url: absoluteUrl("/integrations"),
              mainEntity: INTEGRATIONS_FAQS.map((item) => ({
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
