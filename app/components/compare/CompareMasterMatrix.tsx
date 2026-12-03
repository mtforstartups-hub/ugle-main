"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, ShieldCheck } from "lucide-react";

type FilterCategory = "all" | "cloud" | "local-mam" | "nle";

interface CompetitorRow {
  tool: string;
  toolHref: string;
  category: string;
  filterGroup: Exclude<FilterCategory, "all">;
  pricing: string;
  metering: string;
  architecture: string;
  sourceLabel: string;
  sourceHref: string;
}

const FILTER_PILLS: { id: FilterCategory; label: string; count: number }[] = [
  { id: "all", label: "All 12 Tools", count: 12 },
  { id: "cloud", label: "Cloud Transcription", count: 4 },
  { id: "local-mam", label: "Local & MAM", count: 6 },
  { id: "nle", label: "Built-In NLEs", count: 2 },
];

const COMPETITOR_ROWS: CompetitorRow[] = [
  {
    tool: "Descript",
    toolHref: "https://www.descript.com/pricing",
    category: "Cloud Text-Based Video Editor",
    filterGroup: "cloud",
    pricing: "$288/yr Creator",
    metering: "30h/mo transcription cap",
    architecture: "Cloud-based workflow",
    sourceLabel: "Descript Pricing",
    sourceHref: "https://www.descript.com/pricing",
  },
  {
    tool: "Trint",
    toolHref: "https://sonix.ai/resources/trint-pricing/",
    category: "Cloud Newsroom Transcription",
    filterGroup: "cloud",
    pricing: "~$948/seat/yr Pro",
    metering: "Per-seat cloud subscription",
    architecture: "Cloud upload & browser UI",
    sourceLabel: "Trint Pricing Reference",
    sourceHref: "https://sonix.ai/resources/trint-pricing/",
  },
  {
    tool: "Reduct.video",
    toolHref:
      "https://reduct.video/blog/video-to-text-transcription-services/",
    category: "Cloud Documentary & Research",
    filterGroup: "cloud",
    pricing: "$480/yr Pro",
    metering: "300h annual cap",
    architecture: "Cloud repository & transcript search",
    sourceLabel: "Reduct.video Pricing Reference",
    sourceHref:
      "https://reduct.video/blog/video-to-text-transcription-services/",
  },
  {
    tool: "Simon Says",
    toolHref: "https://www.simonsaysai.com/pricing",
    category: "Cloud Transcription & Logging",
    filterGroup: "cloud",
    pricing: "$15/hr PAYG / $396/yr Pro",
    metering: "Per-hour PAYG or capped subscription",
    architecture: "Cloud transcription + NLE extensions",
    sourceLabel: "Simon Says Pricing",
    sourceHref: "https://www.simonsaysai.com/pricing",
  },
  {
    tool: "Jumper",
    toolHref: "https://getjumper.io/pricing",
    category: "Local NLE Search Plugin",
    filterGroup: "local-mam",
    pricing: "$169 base / $399/yr Pro",
    metering: "Tiered base vs. Pro annual fee",
    architecture: "Local indexing inside NLE workflows",
    sourceLabel: "Jumper Pricing",
    sourceHref: "https://getjumper.io/pricing",
  },
  {
    tool: "MacWhisper",
    toolHref: "https://lumevoice.com/blog/macwhisper-pricing-2026/",
    category: "Desktop Whisper Utility",
    filterGroup: "local-mam",
    pricing: "€64–€65",
    metering: "Mac-only utility license",
    architecture: "Local macOS-only transcription",
    sourceLabel: "MacWhisper Pricing 2026",
    sourceHref: "https://lumevoice.com/blog/macwhisper-pricing-2026/",
  },
  {
    tool: "Shade",
    toolHref: "https://shade.inc/pricing",
    category: "AI Media Asset Management",
    filterGroup: "local-mam",
    pricing: "$357/seat/yr",
    metering: "500 GB storage cap",
    architecture: "Cloud/hybrid AI DAM",
    sourceLabel: "Shade Pricing",
    sourceHref: "https://shade.inc/pricing",
  },
  {
    tool: "Axle AI",
    toolHref: "https://axleai.com/pricing/",
    category: "Enterprise Media Search / MAM",
    filterGroup: "local-mam",
    pricing: "$2,988/yr+",
    metering: "Enterprise MAM tiers",
    architecture: "On-prem / server MAM deployment",
    sourceLabel: "Axle AI Pricing",
    sourceHref: "https://axleai.com/pricing/",
  },
  {
    tool: "Iconik",
    toolHref: "https://www.iconik.io/pricing",
    category: "Hybrid Cloud MAM",
    filterGroup: "local-mam",
    pricing: "$780–$1,440/yr + $1/hr AI",
    metering: "Annual base + $1/hr AI metering",
    architecture: "Hybrid cloud MAM",
    sourceLabel: "Iconik Pricing",
    sourceHref: "https://www.iconik.io/pricing",
  },
  {
    tool: "Frame.io V4",
    toolHref: "https://frame.io/pricing",
    category: "Cloud Review & Collaboration",
    filterGroup: "local-mam",
    pricing: "$180–$300/yr",
    metering: "Cloud storage & seat tiers",
    architecture: "Cloud review & approval platform",
    sourceLabel: "Frame.io Pricing",
    sourceHref: "https://frame.io/pricing",
  },
  {
    tool: "Premiere Pro",
    toolHref:
      "https://kreateflo.com/blog/adobe-premiere-pro-vs-capcut-2026-ai-feature-comparison-1",
    category: "Non-Linear Video Editor (NLE)",
    filterGroup: "nle",
    pricing: "$275.88/yr",
    metering: "Single-NLE project scope",
    architecture: "Desktop NLE (Windows & macOS)",
    sourceLabel: "Premiere Pro 2026 Comparison",
    sourceHref:
      "https://kreateflo.com/blog/adobe-premiere-pro-vs-capcut-2026-ai-feature-comparison-1",
  },
  {
    tool: "DaVinci Resolve Studio 21",
    toolHref:
      "https://www.blackmagicdesign.com/in/products/davinciresolve/photo",
    category: "Non-Linear Video Editor (NLE)",
    filterGroup: "nle",
    pricing: "$295 one-time",
    metering: "Single-NLE project scope",
    architecture: "Desktop NLE (Windows, macOS, Linux)",
    sourceLabel: "Blackmagic Design Resolve",
    sourceHref:
      "https://www.blackmagicdesign.com/in/products/davinciresolve/photo",
  },
];

export default function CompareMasterMatrix() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");

  const visibleCompetitors =
    activeFilter === "all"
      ? COMPETITOR_ROWS
      : COMPETITOR_ROWS.filter((row) => row.filterGroup === activeFilter);

  return (
    <section
      id="comparison-matrix"
      className="w-full bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            Master 2026 Pricing &amp; Capability Matrix
          </div>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
            Verified 2026 Pricing: Ugle.ai vs. 12 Video Search, Transcription
            &amp; MAM Tools
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ugle-gray">
            Post-production budgets get squeezed when transcription minutes,
            cloud storage tiers, and per-hour AI add-ons stack up across a
            12-month slate. Every competitor price below is sourced directly
            from verified 2026 pricing references so producers, post
            supervisors, and studio owners can evaluate true annual cost
            alongside architecture and NLE readiness.
          </p>
        </div>

        {/* Table Header + Category Filter Pills */}
        <div className="mt-10 flex flex-col justify-between gap-4 md:mt-12 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Table 1
            </div>
            <h3 className="mt-1 text-xl font-bold text-ugle-slate md:text-2xl">
              Master 2026 Comparison Matrix (Ugle.ai v1.0.1 vs. 12 Verified
              Competitors)
            </h3>
          </div>

          <div
            role="group"
            aria-label="Filter comparison matrix by category"
            className="flex flex-wrap gap-2"
          >
            {FILTER_PILLS.map((pill) => {
              const isActive = activeFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setActiveFilter(pill.id)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    isActive
                      ? "border-[#1C1C1C] bg-[#1C1C1C] text-white"
                      : "border-ugle-light bg-[#F8FAF9] text-ugle-slate hover:border-[#75C043]/60 hover:bg-[#F0F9EA]"
                  }`}
                >
                  <span>{pill.label}</span>
                  <span
                    className={`text-[10px] ${
                      isActive ? "text-[#75C043]" : "text-ugle-gray"
                    }`}
                  >
                    {pill.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sticky-Header Matrix Table */}
        <div className="mt-5 rounded-2xl border border-ugle-light/70 bg-white shadow-sm">
          <div className="overflow-x-auto lg:overflow-x-visible">
            <table className="w-full min-w-[900px] border-separate border-spacing-0 text-left lg:min-w-0">
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="rounded-tl-2xl border-b border-ugle-light bg-[#F8FAF9] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate lg:sticky lg:top-[73px] lg:z-20"
                  >
                    Tool
                  </th>
                  <th
                    scope="col"
                    className="border-b border-ugle-light bg-[#F8FAF9] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate lg:sticky lg:top-[73px] lg:z-20"
                  >
                    Category
                  </th>
                  <th
                    scope="col"
                    className="border-b border-ugle-light bg-[#F8FAF9] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate lg:sticky lg:top-[73px] lg:z-20"
                  >
                    Verified 2026 Pricing
                  </th>
                  <th
                    scope="col"
                    className="border-b border-ugle-light bg-[#F8FAF9] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate lg:sticky lg:top-[73px] lg:z-20"
                  >
                    Metering / Caps
                  </th>
                  <th
                    scope="col"
                    className="border-b border-ugle-light bg-[#F8FAF9] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate lg:sticky lg:top-[73px] lg:z-20"
                  >
                    Architecture &amp; Platform
                  </th>
                  <th
                    scope="col"
                    className="rounded-tr-2xl border-b border-ugle-light bg-[#F8FAF9] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate lg:sticky lg:top-[73px] lg:z-20"
                  >
                    Verified Source
                  </th>
                </tr>
              </thead>

              <tbody className="text-sm">
                {/* Highlighted Ugle.ai v1.0.1 Top Row (Always Pinned) */}
                <tr className="bg-[#F0F9EA]/80">
                  <td className="border-b border-l-4 border-b-ugle-light/60 border-l-[#75C043] px-5 py-4 align-top">
                    <div className="font-extrabold text-ugle-slate">
                      Ugle.ai v1.0.1
                    </div>
                    <span className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-[#75C043]/40 bg-[#75C043]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-[#3F6D22]">
                      <ShieldCheck className="size-3" aria-hidden="true" />
                      0% Metering &middot; 100% Local
                    </span>
                  </td>
                  <td className="border-b border-ugle-light/60 px-5 py-4 align-top font-semibold text-ugle-slate">
                    Local AI Video Search &amp; NLE Clip Prep
                  </td>
                  <td className="border-b border-ugle-light/60 px-5 py-4 align-top text-ugle-slate">
                    <span className="font-bold">$225/user/yr flat</span>{" "}
                    <span className="text-ugle-gray">
                      ($300/yr standard, 15% loyalty renewal; Free
                      Education/Non-Commercial)
                    </span>
                  </td>
                  <td className="border-b border-ugle-light/60 px-5 py-4 align-top font-semibold text-[#3F6D22]">
                    0% metering &middot; Unlimited local hours &middot; 2
                    personal machines
                  </td>
                  <td className="border-b border-ugle-light/60 px-5 py-4 align-top text-ugle-slate">
                    100% local (macOS 13.4+ / Windows 10 64-bit+, ~192 MB,
                    AES-256, zero telemetry)
                  </td>
                  <td className="border-b border-ugle-light/60 px-5 py-4 align-top whitespace-nowrap">
                    <div className="flex flex-col gap-1 text-xs font-semibold">
                      <Link
                        href="/pricing"
                        className="text-[#4F7F2F] underline decoration-[#75C043]/60 underline-offset-2 hover:text-[#3A6120]"
                      >
                        Ugle.ai Pricing
                      </Link>
                      <Link
                        href="/benchmarks"
                        className="text-[#4F7F2F] underline decoration-[#75C043]/60 underline-offset-2 hover:text-[#3A6120]"
                      >
                        Performance Benchmarks
                      </Link>
                    </div>
                  </td>
                </tr>

                {/* Filtered 12 Verified Competitors */}
                {visibleCompetitors.map((row, idx) => {
                  const isLast = idx === visibleCompetitors.length - 1;
                  const cellBorder = isLast
                    ? ""
                    : "border-b border-ugle-light/60";
                  return (
                    <tr
                      key={row.tool}
                      className="bg-white transition-colors hover:bg-[#F8FAF9]"
                    >
                      <td
                        className={`${cellBorder} ${isLast ? "rounded-bl-2xl" : ""} px-5 py-4 align-top font-bold text-ugle-slate`}
                      >
                        <a
                          href={row.toolHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-[#5DA233] hover:underline"
                        >
                          <span>{row.tool}</span>
                          <ExternalLink
                            className="size-3 shrink-0 text-ugle-gray/70"
                            aria-hidden="true"
                          />
                        </a>
                      </td>
                      <td
                        className={`${cellBorder} px-5 py-4 align-top text-ugle-gray`}
                      >
                        {row.category}
                      </td>
                      <td
                        className={`${cellBorder} px-5 py-4 align-top font-semibold text-ugle-slate`}
                      >
                        {row.pricing}
                      </td>
                      <td
                        className={`${cellBorder} px-5 py-4 align-top text-ugle-gray`}
                      >
                        {row.metering}
                      </td>
                      <td
                        className={`${cellBorder} px-5 py-4 align-top text-ugle-gray`}
                      >
                        {row.architecture}
                      </td>
                      <td
                        className={`${cellBorder} ${isLast ? "rounded-br-2xl" : ""} px-5 py-4 align-top`}
                      >
                        <a
                          href={row.sourceHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-ugle-gray underline decoration-ugle-light underline-offset-2 hover:text-ugle-slate hover:decoration-ugle-slate"
                        >
                          <span>{row.sourceLabel}</span>
                          <ExternalLink
                            className="size-3 shrink-0"
                            aria-hidden="true"
                          />
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
