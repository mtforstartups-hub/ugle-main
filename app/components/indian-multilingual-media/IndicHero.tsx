"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, CheckSquare, Clock, Search, ShieldCheck } from "lucide-react";

const TRUST_POINTS = [
  "Ungated 15-day trial",
  "No credit card, no account",
  "Read-only index retained after trial",
  "macOS 13.4+ & Windows 10 64-bit+",
  "Billed via Dodo Payments MoR",
];

interface DemoToken {
  text: string;
  confidence: "high" | "medium" | "low";
  matched?: boolean;
}

interface DemoClip {
  file: string;
  tc: string;
  script: string;
  tokens: DemoToken[];
}

interface DemoScenario {
  id: string;
  label: string;
  query: string;
  latency: string;
  clips: DemoClip[];
}

const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: "ott",
    label: "Hindi + Tamil",
    query: "release schedule OR ट्रेलर launch",
    latency: "30ms",
    clips: [
      {
        file: "Mumbai_OTT_Ep04_CamA.mov",
        tc: "00:14:22",
        script: "Hindi + Hinglish",
        tokens: [
          { text: "हमारा", confidence: "high" },
          { text: "release schedule", confidence: "high", matched: true },
          { text: "अगले", confidence: "high" },
          { text: "Friday", confidence: "high" },
          { text: "को", confidence: "high" },
          { text: "lock", confidence: "medium" },
          { text: "होगा।", confidence: "high" },
        ],
      },
      {
        file: "Chennai_Promo_Intv02.mov",
        tc: "00:29:11",
        script: "Tamil + Tanglish",
        tokens: [
          { text: "இந்த", confidence: "high" },
          { text: "trailer launch", confidence: "high", matched: true },
          { text: "ரொம்ப", confidence: "high" },
          { text: "special", confidence: "medium" },
          { text: "ஆக இருக்கும்.", confidence: "high" },
        ],
      },
      {
        file: "Delhi_EPK_Master07.mxf",
        tc: "00:41:05",
        script: "Hindi + English",
        tokens: [
          { text: "फाइनल", confidence: "high" },
          { text: "ट्रेलर", confidence: "high", matched: true },
          { text: "cut", confidence: "high" },
          { text: "शाम 6 बजे", confidence: "high" },
          { text: "deliver", confidence: "high" },
          { text: "होगा।", confidence: "high" },
        ],
      },
    ],
  },
  {
    id: "news",
    label: "Newsroom",
    query: "monsoon ground report OR मानसून",
    latency: "28ms",
    clips: [
      {
        file: "Delhi_NewsDesk_Byte09.mxf",
        tc: "00:06:48",
        script: "Hindi + English",
        tokens: [
          { text: "Monsoon", confidence: "high", matched: true },
          { text: "अपडेट", confidence: "high" },
          { text: "के लिए", confidence: "high" },
          { text: "ground report", confidence: "high", matched: true },
          { text: "तैयार है।", confidence: "high" },
        ],
      },
      {
        file: "Mumbai_Marathi_Live03.mov",
        tc: "00:19:34",
        script: "Marathi + English",
        tokens: [
          { text: "मुंबईतील", confidence: "high" },
          { text: "monsoon", confidence: "high", matched: true },
          { text: "traffic", confidence: "high" },
          { text: "अपडेट", confidence: "medium" },
          { text: "थेट प्रक्षेपण.", confidence: "high" },
        ],
      },
      {
        file: "Kolkata_Desk_Field11.mov",
        tc: "00:11:02",
        script: "Bengali + English",
        tokens: [
          { text: "আজকের", confidence: "high" },
          { text: "ground report", confidence: "high", matched: true },
          { text: "কলকাতা", confidence: "high" },
          { text: "studio", confidence: "high" },
          { text: "থেকে live।", confidence: "high" },
        ],
      },
    ],
  },
  {
    id: "agency",
    label: "Telugu + Kannada",
    query: "pan-India promo OR హైదరాబాద్",
    latency: "29ms",
    clips: [
      {
        file: "Hyd_PanIndia_Byte05.mov",
        tc: "00:08:17",
        script: "Telugu + English",
        tokens: [
          { text: "ఈ", confidence: "high" },
          { text: "pan-India promo", confidence: "high", matched: true },
          { text: "హైదరాబాద్", confidence: "high", matched: true },
          { text: "studio", confidence: "high" },
          { text: "లో shoot చేసాము.", confidence: "high" },
        ],
      },
      {
        file: "Blr_Campaign_CamB01.mov",
        tc: "00:23:40",
        script: "Kannada + English",
        tokens: [
          { text: "ಈ", confidence: "high" },
          { text: "promo", confidence: "high", matched: true },
          { text: "edit", confidence: "high" },
          { text: "ಬೆಂಗಳೂರು", confidence: "medium" },
          { text: "team", confidence: "high" },
          { text: "lock ಮಾಡಿದೆ.", confidence: "high" },
        ],
      },
      {
        file: "Kochi_Docu_Selects04.mxf",
        tc: "00:35:19",
        script: "Malayalam + English",
        tokens: [
          { text: "ഈ", confidence: "high" },
          { text: "pan-India", confidence: "high", matched: true },
          { text: "sound mix", confidence: "high" },
          { text: "കൊച്ചിയിൽ", confidence: "high" },
          { text: "ready ആണ്.", confidence: "high" },
        ],
      },
    ],
  },
];

function bubbleClass(confidence: DemoToken["confidence"], matched?: boolean): string {
  if (matched) {
    return "border-[#5DA233] bg-[#75C043]/20 text-[#1F3A10] ring-1 ring-[#75C043]/40";
  }
  if (confidence === "medium") {
    return "border-amber-300/70 bg-amber-50 text-amber-900";
  }
  if (confidence === "low") {
    return "border-red-300/70 bg-red-50 text-red-900";
  }
  return "border-[#75C043]/35 bg-[#F0F9EA] text-[#2F5319]";
}

export default function IndicHero({
  annualPrice = "$225",
}: {
  annualPrice?: string;
}) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [typedLength, setTypedLength] = useState(DEMO_SCENARIOS[0].query.length);
  const [visibleClips, setVisibleClips] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  const scenario = DEMO_SCENARIOS[scenarioIdx];

  // Auto-cycle scenarios every 5 seconds unless user hovers
  useEffect(() => {
    if (isPaused) return;
    const cycleTimer = setInterval(() => {
      setScenarioIdx((prev) => (prev + 1) % DEMO_SCENARIOS.length);
    }, 5200);
    return () => clearInterval(cycleTimer);
  }, [isPaused]);

  // Animate typing + staggered clip reveal whenever scenario changes
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setTypedLength(scenario.query.length);
      setVisibleClips(scenario.clips.length);
      return;
    }

    setTypedLength(0);
    setVisibleClips(0);

    let charIndex = 0;
    const typeTimer = setInterval(() => {
      charIndex += 2;
      if (charIndex >= scenario.query.length) {
        setTypedLength(scenario.query.length);
        clearInterval(typeTimer);
      } else {
        setTypedLength(charIndex);
      }
    }, 28);

    const clipTimer1 = setTimeout(() => setVisibleClips(1), 460);
    const clipTimer2 = setTimeout(() => setVisibleClips(2), 620);
    const clipTimer3 = setTimeout(() => setVisibleClips(3), 780);

    return () => {
      clearInterval(typeTimer);
      clearTimeout(clipTimer1);
      clearTimeout(clipTimer2);
      clearTimeout(clipTimer3);
    };
  }, [scenario]);

  const displayedQuery = scenario.query.slice(0, typedLength);
  const isTyping = typedLength < scenario.query.length;

  return (
    <section className="w-full border-b border-ugle-light/60 bg-linear-to-b from-white to-[#F8FAF9]">
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-12 md:pb-24 md:pt-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Copy & Dual CTAs */}
          <div className="lg:col-span-6">
            <div className="mb-5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Ugle.ai v1.0.1 &middot; Built for Indian Newsrooms, OTT
              Post-Houses &amp; Regional Agencies
            </div>

            <h1 className="text-balance text-[2.35rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-ugle-slate sm:text-5xl lg:text-[3.5rem]">
              Search Hindi, Tamil, Telugu &amp; 9 Indic Video Archives
              Offline&mdash;In 30 Milliseconds.
            </h1>

            <p className="mt-5 text-base font-medium leading-relaxed text-ugle-gray sm:text-lg">
              Stop waiting hours to upload 4K shoots over Indian studio
              broadband. Ugle.ai transcribes and indexes 99+ languages plus 9
              Indic scripts (with native Hinglish and code-switching) directly
              on your Mac or Windows machine. Flat {annualPrice}/user/yr with 0%
              metering&mdash;never pay per hour again.
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <Link
                href="/download"
                className="flex items-center justify-center rounded-xl bg-ugle-green px-7 py-4 text-center text-base font-bold text-white shadow-lg transition-colors hover:bg-[#86d950] hover:shadow-xl"
              >
                Download Free 15-Day Trial (~192 MB)
              </Link>
              <Link
                href="/calculator"
                className="flex items-center justify-center rounded-xl border-2 border-ugle-light/70 bg-white px-7 py-4 text-center text-base font-bold text-ugle-slate transition-colors hover:border-black/15 hover:bg-gray-50"
              >
                Compare Cloud vs. Local Costs
              </Link>
            </div>

            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5">
              {TRUST_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-[13px] leading-snug text-ugle-gray"
                >
                  <Check
                    className="mt-0.5 size-3.5 shrink-0 text-[#5DA233]"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Animated Product UI Visual */}
          <div className="lg:col-span-6">
            <figure
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="overflow-hidden rounded-2xl border border-ugle-light/70 bg-white shadow-md"
            >
              {/* Mock Window Bar */}
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-ugle-light/60 bg-[#1C1C1C] px-5 py-3.5 text-white">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#75C043]">
                  <ShieldCheck className="size-3.5" aria-hidden="true" />
                  100% Offline &middot; Indic-Transcribe Flex (701 MB)
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/75">
                  <Clock className="size-3 text-[#75C043]" aria-hidden="true" />
                  {scenario.latency} Hybrid Query
                </span>
              </figcaption>

              <div className="p-5 sm:p-6">
                {/* Scenario Switcher Pills */}
                <div
                  role="group"
                  aria-label="Demo query presets"
                  className="mb-3 flex flex-wrap items-center justify-between gap-2"
                >
                  <div className="flex flex-wrap gap-1.5">
                    {DEMO_SCENARIOS.map((item, idx) => {
                      const active = idx === scenarioIdx;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setScenarioIdx(idx)}
                          aria-pressed={active}
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
                            active
                              ? "border-[#1C1C1C] bg-[#1C1C1C] text-[#9BE26B]"
                              : "border-ugle-light bg-[#F8FAF9] text-ugle-gray hover:border-[#75C043]/60 hover:text-ugle-slate"
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-ugle-gray">
                    <span
                      className={`size-1.5 rounded-full ${
                        isPaused ? "bg-amber-400" : "animate-pulse bg-[#5DA233]"
                      }`}
                    />
                    {isPaused ? "Paused" : "Live Demo"}
                  </span>
                </div>

                {/* Unified Cross-Script Search Bar with Typing Animation */}
                <div className="flex items-center gap-3 rounded-xl border-2 border-[#75C043]/60 bg-[#F8FAF9] px-4 py-3">
                  <Search
                    className="size-4 shrink-0 text-[#5DA233]"
                    aria-hidden="true"
                  />
                  <span className="min-h-[1.25rem] truncate font-mono text-xs font-semibold text-ugle-slate sm:text-sm">
                    {displayedQuery}
                    <span
                      className={`ml-0.5 inline-block h-3.5 w-0.5 align-middle bg-[#5DA233] ${
                        isTyping ? "opacity-100" : "animate-pulse"
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                  <span
                    className={`ml-auto shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold transition-all duration-300 ${
                      visibleClips > 0
                        ? "scale-100 bg-[#1C1C1C] text-[#9BE26B] opacity-100"
                        : "scale-95 bg-ugle-light text-ugle-gray opacity-60"
                    }`}
                  >
                    {scenario.latency}
                  </span>
                </div>

                {/* Confidence Legend */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-ugle-gray">
                  <span>
                    Cross-Script Matches ({visibleClips} clips selected)
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1">
                      <span className="size-2 rounded-full bg-[#5DA233]" />
                      High
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="size-2 rounded-full bg-amber-500" />
                      Verify
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="size-2 rounded-full bg-red-500" />
                      Edit (Cmd+Enter)
                    </span>
                  </div>
                </div>

                {/* Animated Timestamped Clip List with Confidence Bubbles */}
                <div className="mt-4 min-h-[282px] space-y-3">
                  {scenario.clips.map((clip, idx) => {
                    const isShown = idx < visibleClips;
                    return (
                      <div
                        key={clip.file}
                        className={`rounded-xl border border-ugle-light/70 bg-[#F8FAF9] p-3.5 transition-all duration-300 ${
                          isShown
                            ? "translate-y-0 opacity-100"
                            : "pointer-events-none translate-y-2 opacity-0"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <CheckSquare
                              className="size-3.5 shrink-0 text-[#5DA233]"
                              aria-hidden="true"
                            />
                            <span className="font-mono text-[11px] font-bold text-ugle-slate">
                              {clip.file}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 font-mono text-[10px]">
                            <span className="rounded-md border border-ugle-light bg-white px-2 py-0.5 font-semibold text-ugle-gray">
                              {clip.script}
                            </span>
                            <span className="font-bold text-[#4F7F2F]">
                              {clip.tc}
                            </span>
                          </div>
                        </div>

                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {clip.tokens.map((token, tokenIdx) => (
                            <span
                              key={`${clip.file}-${tokenIdx}`}
                              className={`rounded-md border px-2 py-0.5 text-xs font-medium ${bubbleClass(token.confidence, token.matched)}`}
                            >
                              {token.text}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Export Strip */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-ugle-light/60 pt-4 font-mono text-[10px]">
                  <span className="font-semibold text-ugle-slate">
                    Multi-File Clip List Ready:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "Resolve EDL",
                      "Premiere XML",
                      "FCPXML",
                      "200ms Pad MP4",
                    ].map((fmt) => (
                      <span
                        key={fmt}
                        className="rounded-md border border-[#75C043]/40 bg-[#F0F9EA] px-2 py-0.5 font-bold text-[#3F6D22]"
                      >
                        {fmt}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
