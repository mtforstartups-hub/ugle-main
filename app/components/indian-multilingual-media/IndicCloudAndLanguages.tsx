"use client";

import { useState } from "react";
import Link from "next/link";
import { Globe, Languages, Search, Sparkles } from "lucide-react";

interface LanguageItem {
  language: string;
  script: string;
  useCase: string;
  handling: string;
  sampleQuery: string;
  sampleLine: string;
  sampleNote: string;
}

const INDIC_LANGUAGES: LanguageItem[] = [
  {
    language: "Bengali",
    script: "Bengali-Assamese",
    useCase: "Kolkata news desks, documentary interviews, regional OTT",
    handling: "English kept in Latin script; searchable across all 9 scripts",
    sampleQuery: "budget briefing OR বাজেট",
    sampleLine: "আজকের budget briefing কলকাতা studio থেকে live যাচ্ছে।",
    sampleNote: "English terms stay in clean Latin script alongside Bengali.",
  },
  {
    language: "Gujarati",
    script: "Gujarati",
    useCase: "Business newsrooms, commercial agencies, diaspora media",
    handling: "English kept in Latin script; searchable across all 9 scripts",
    sampleQuery: "quarterly earnings OR પરિણામ",
    sampleLine: "આ quarterly earnings report માં growth 18% રહી છે.",
    sampleNote: "Business English preserved in Latin script for instant search.",
  },
  {
    language: "Hindi",
    script: "Devanagari",
    useCase:
      "National broadcast, Bollywood EPKs, Hinglish podcasts & digital media",
    handling:
      "Native Hinglish handling; English kept in Latin script; cross-script search",
    sampleQuery: "release date OR ट्रेलर",
    sampleLine: "हमारा final trailer और release date अगले Friday को lock होगा।",
    sampleNote: "Native Hinglish code-switching without phonetic mangling.",
  },
  {
    language: "Kannada",
    script: "Kannada",
    useCase: "Bengaluru agency shoots, regional cinema, tech & startup media",
    handling: "English kept in Latin script; searchable across all 9 scripts",
    sampleQuery: "product launch OR ಬೆಂಗಳೂರು",
    sampleLine: "ಈ product launch event ಬೆಂಗಳೂರು studio ನಲ್ಲಿ ನಡೆಯಲಿದೆ.",
    sampleNote: "Tech & agency English terms remain searchable in Latin.",
  },
  {
    language: "Malayalam",
    script: "Malayalam",
    useCase:
      "Feature documentaries, Kochi/Trivandrum post-houses, regional news",
    handling: "English kept in Latin script; searchable across all 9 scripts",
    sampleQuery: "sound mix OR ഡോക്യുമെന്ററി",
    sampleLine: "ഈ documentary യുടെ final sound mix കൊച്ചിയിൽ പൂർത്തിയായി.",
    sampleNote: "Clean Latin retention for production & editorial terms.",
  },
  {
    language: "Marathi",
    script: "Devanagari",
    useCase:
      "Mumbai/Pune broadcast desks, regional drama & commercial production",
    handling: "English kept in Latin script; searchable across all 9 scripts",
    sampleQuery: "campaign shoot OR मुंबई",
    sampleLine: "मुंबईतील campaign shoot चे rough cut आज संध्याकाळी तयार होईल.",
    sampleNote: "Unified Devanagari + Latin search across Mumbai edit bays.",
  },
  {
    language: "Punjabi",
    script: "Gurmukhi",
    useCase:
      "Music video BTS, Chandigarh/North India digital studios, docuseries",
    handling: "English kept in Latin script; searchable across all 9 scripts",
    sampleQuery: "music video OR ਸ਼ੂਟ",
    sampleLine: "ਇਸ music video ਦਾ BTS shoot ਚੰਡੀਗੜ੍ਹ ਵਿੱਚ record ਹੋਇਆ।",
    sampleNote: "Gurmukhi dialogue paired with clean Latin studio vocabulary.",
  },
  {
    language: "Tamil",
    script: "Tamil",
    useCase:
      "Chennai film & OTT post-production, Tanglish interviews, news bulletins",
    handling:
      "Native Tanglish code-switching; English kept in Latin script; cross-script search",
    sampleQuery: "trailer launch OR சென்னை",
    sampleLine: "இந்த trailer launch ரொம்ப special ஆக சென்னை OTT event-ல நடக்கும்.",
    sampleNote: "Native Tanglish code-switching with Latin English terms.",
  },
  {
    language: "Telugu",
    script: "Telugu",
    useCase: "Hyderabad film studios, pan-India promotional bytes, regional news",
    handling: "English kept in Latin script; searchable across all 9 scripts",
    sampleQuery: "pan-India promo OR హైదరాబాద్",
    sampleLine: "ఈ pan-India promo byte హైదరాబాద్ studio లో shoot చేసాము.",
    sampleNote: "Cross-script search across pan-India multi-language campaigns.",
  },
];

export function IndicCloudProblemSection({
  annualPrice = "$225",
  origAnnualPrice = "$300",
}: {
  annualPrice?: string;
  origAnnualPrice?: string;
}) {
  const rows = [
    {
      factor: "Cloud Upload Wait",
      cloud: "Hours lost uploading 4K proxies on Indian studio broadband",
      ugle: "Zero cloud upload delays—indexes directly from local or attached drives",
    },
    {
      factor: "Indic & Code-Switching",
      cloud: "Struggles with regional scripts and Hinglish/Tanglish mixes",
      ugle: "90–95% accuracy across 99+ languages + optional 701 MB Indic-Transcribe Flex pack (Bodhan AI / AI4Bharat)",
    },
    {
      factor: "Billing Model",
      cloud: "Per-hour metering or strict monthly hour caps",
      ugle: `${annualPrice}/user/yr flat (${origAnnualPrice}/yr standard), 0% metering`,
    },
    {
      factor: "Search Speed & Recall",
      cloud: "Dependent on browser latency and internet uptime",
      ugle: "30ms hybrid search, 99.4% recall, 89% Top-1 accuracy—100% offline",
    },
    {
      factor: "Footage Privacy",
      cloud: "Unreleased OTT cuts & newsroom sources leave the facility",
      ugle: "AES-256 hardware-derived index, zero telemetry, fully air-gap ready",
    },
  ];

  return (
    <section
      id="why-offline-india"
      className="w-full bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Why Indian Media Teams Outgrow Cloud Transcription
            </div>
            <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
              Indian Studio Broadband Was Never Built for Cloud-Metered Video
              Uploads
            </h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-ugle-gray lg:col-span-7 lg:pt-6">
            <p>
              Whether you are cutting daily regional news bulletins in Delhi,
              assembling multi-camera OTT rushes in Mumbai, or turning around
              multilingual brand campaigns in Hyderabad, Bengaluru, and Chennai,
              cloud transcription creates three immediate bottlenecks: slow
              upload pipes for heavy camera masters, runaway per-hour billing
              when archive volumes spike, and garbled transcripts whenever
              speakers switch mid-sentence between Hindi, Tamil, or Telugu and
              English.
            </p>
            <p>
              Ugle.ai removes the cloud completely&mdash;processing footage
              directly on your edit bay workstation so your first file is
              searchable in ~30 seconds via a smallest-to-largest queue.{" "}
              <Link
                href="/calculator"
                className="font-semibold text-[#4F7F2F] underline decoration-[#75C043]/60 underline-offset-2 hover:text-[#3A6120]"
              >
                Calculate your annual savings vs. metered cloud tools
              </Link>
              .
            </p>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mt-10 overflow-x-auto rounded-2xl border border-ugle-light/70 bg-white shadow-sm md:mt-12">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-ugle-light bg-[#F8FAF9]">
                <th
                  scope="col"
                  className="w-[22%] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                >
                  Workflow Factor
                </th>
                <th
                  scope="col"
                  className="w-[36%] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                >
                  Metered Cloud Tools
                </th>
                <th
                  scope="col"
                  className="w-[42%] bg-[#F0F9EA]/80 px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#3F6D22]"
                >
                  Ugle.ai v1.0.1 Local Engine
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ugle-light/60 text-sm">
              {rows.map((row) => (
                <tr
                  key={row.factor}
                  className="transition-colors hover:bg-[#F8FAF9]/60"
                >
                  <th
                    scope="row"
                    className="px-5 py-4 align-top font-bold text-ugle-slate"
                  >
                    {row.factor}
                  </th>
                  <td className="px-5 py-4 align-top text-ugle-gray">
                    {row.cloud}
                  </td>
                  <td className="bg-[#F0F9EA]/45 px-5 py-4 align-top font-semibold text-ugle-slate">
                    {row.ugle}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function IndicLanguageMatrixSection() {
  const [selectedLang, setSelectedLang] = useState<string>("Hindi");
  const active =
    INDIC_LANGUAGES.find((item) => item.language === selectedLang) ??
    INDIC_LANGUAGES[2];

  return (
    <section
      id="indic-languages"
      className="w-full border-y border-ugle-light/60 bg-[#F8FAF9] py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            All 9 Indic Languages + Hinglish &amp; Cross-Script Search
          </div>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
            9 Indic Languages, Native Code-Switching, and Cross-Script Search in
            One 701 MB Pack
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ugle-gray">
            Out of the box, Ugle.ai delivers 90–95% transcription accuracy
            across 99+ global languages inside a lightweight ~192 MB installer.
            For Indian production houses, the optional 701 MB Indic-Transcribe
            Flex pack&mdash;powered by Bodhan AI / AI4Bharat&mdash;unlocks
            dedicated regional accuracy across 9 Indian languages. Crucially,
            English words spoken mid-sentence are kept cleanly in Latin script
            rather than mangled into awkward phonetic transliterations, and
            cross-script search lets editors and producers search across all 9
            Indic scripts from a single query bar.
          </p>
        </div>

        {/* Interactive Language Selector + Code-Switching Preview Card */}
        <figure className="mt-10 rounded-2xl border border-ugle-light/70 bg-white p-6 shadow-sm md:mt-12 md:p-8">
          <figcaption className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-ugle-light/60 pb-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              <Languages className="size-3.5" aria-hidden="true" />
              Interactive Code-Switching Preview (Bodhan AI / AI4Bharat)
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ugle-gray">
              Select a language to inspect Latin retention &amp; cross-script
              search
            </span>
          </figcaption>

          <div
            role="group"
            aria-label="Select Indic language preview"
            className="flex flex-wrap gap-2"
          >
            {INDIC_LANGUAGES.map((item) => {
              const isSelected = item.language === active.language;
              return (
                <button
                  key={item.language}
                  type="button"
                  onClick={() => setSelectedLang(item.language)}
                  aria-pressed={isSelected}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    isSelected
                      ? "border-[#1C1C1C] bg-[#1C1C1C] text-white"
                      : "border-ugle-light bg-[#F8FAF9] text-ugle-slate hover:border-[#75C043]/60 hover:bg-[#F0F9EA]"
                  }`}
                >
                  {item.language}
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-xl border border-ugle-light/70 bg-[#F8FAF9] p-5 lg:col-span-5">
              <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-ugle-gray">
                <span>Selected Language</span>
                <span className="text-[#5DA233]">{active.script} Script</span>
              </div>
              <h3 className="mt-2 text-lg font-extrabold text-ugle-slate">
                {active.language}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ugle-gray">
                {active.useCase}
              </p>
              <div className="mt-4 flex items-center gap-2 rounded-lg border border-ugle-light bg-white px-3 py-2 text-xs text-ugle-slate">
                <Globe
                  className="size-3.5 shrink-0 text-[#5DA233]"
                  aria-hidden="true"
                />
                <span>{active.handling}</span>
              </div>
            </div>

            <div className="rounded-xl border-2 border-[#75C043] bg-[#1C1C1C] p-5 text-white lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
                <span className="inline-flex items-center gap-1.5 font-bold text-[#75C043]">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  Code-Switching Transcript Preview
                </span>
                <span className="text-white/60">30ms Cross-Script Match</span>
              </div>

              <div className="mt-3 flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 font-mono text-xs text-white/90">
                <Search
                  className="size-3.5 shrink-0 text-[#75C043]"
                  aria-hidden="true"
                />
                <span>{active.sampleQuery}</span>
              </div>

              <p className="mt-4 rounded-lg border border-[#75C043]/30 bg-white/5 px-4 py-3.5 text-base font-medium leading-relaxed text-white">
                &ldquo;{active.sampleLine}&rdquo;
              </p>

              <p className="mt-3 font-mono text-[11px] text-[#9BE26B]">
                {active.sampleNote}
              </p>
            </div>
          </div>
        </figure>

        {/* Full 9-Language Matrix Table */}
        <div className="mt-10 overflow-x-auto rounded-2xl border border-ugle-light/70 bg-white shadow-sm md:mt-12">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-ugle-light bg-[#F8FAF9]">
                <th
                  scope="col"
                  className="w-[14%] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                >
                  Language
                </th>
                <th
                  scope="col"
                  className="w-[16%] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                >
                  Script
                </th>
                <th
                  scope="col"
                  className="w-[36%] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                >
                  Typical Indian Media Use Case
                </th>
                <th
                  scope="col"
                  className="w-[34%] bg-[#F0F9EA]/80 px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#3F6D22]"
                >
                  Cross-Script &amp; English Handling
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ugle-light/60 text-sm">
              {INDIC_LANGUAGES.map((row) => (
                <tr
                  key={row.language}
                  onClick={() => setSelectedLang(row.language)}
                  className={`cursor-pointer transition-colors ${
                    row.language === active.language
                      ? "bg-[#F0F9EA]/60"
                      : "hover:bg-[#F8FAF9]"
                  }`}
                >
                  <th
                    scope="row"
                    className="px-5 py-4 align-top font-bold text-ugle-slate"
                  >
                    {row.language}
                  </th>
                  <td className="px-5 py-4 align-top font-mono text-xs font-semibold text-ugle-gray">
                    {row.script}
                  </td>
                  <td className="px-5 py-4 align-top text-ugle-gray">
                    {row.useCase}
                  </td>
                  <td className="bg-[#F0F9EA]/35 px-5 py-4 align-top font-medium text-ugle-slate">
                    {row.handling}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
