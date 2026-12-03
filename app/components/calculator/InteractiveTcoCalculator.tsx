"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Clock,
  Cpu,
  ShieldCheck,
  TrendingDown,
} from "lucide-react";

type CurrencyMode = "USD" | "INR";
type CompetitorId =
  | "simonsays-payg"
  | "trint"
  | "reduct"
  | "simonsays-pro"
  | "descript";

interface PresetProfile {
  id: string;
  label: string;
  monthlyHours: number;
  seats: number;
  bandwidthMbps: number;
}

const PRESETS: PresetProfile[] = [
  {
    id: "solo",
    label: "100h / yr · Solo Editor",
    monthlyHours: 10,
    seats: 1,
    bandwidthMbps: 50,
  },
  {
    id: "agency",
    label: "500h / yr · Agency / Doc Team",
    monthlyHours: 42,
    seats: 3,
    bandwidthMbps: 50,
  },
  {
    id: "newsroom",
    label: "1,000h / yr · Newsroom / OTT",
    monthlyHours: 84,
    seats: 5,
    bandwidthMbps: 100,
  },
];

// Reference FX rate used strictly to keep all bars in one currency when INR mode is toggled
const USD_TO_INR = 84.5;
const UGLE_INDIA_ANNUAL_INR = 16990;
const PROXY_GB_PER_HOUR = 4.5; // Typical 1080p/4K H.264 upload proxy

function formatMoney(amountUsd: number, currency: CurrencyMode, isUgle = false, loyalty = false): string {
  if (currency === "INR") {
    const inrValue = isUgle
      ? Math.round(amountUsd * (UGLE_INDIA_ANNUAL_INR / 225))
      : Math.round(amountUsd * USD_TO_INR);
    const adjusted = isUgle && loyalty ? Math.round(inrValue) : inrValue;
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(adjusted);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Math.round(amountUsd));
}

export default function InteractiveTcoCalculator() {
  const [monthlyHours, setMonthlyHours] = useState(42);
  const [seats, setSeats] = useState(3);
  const [bandwidthMbps, setBandwidthMbps] = useState(50);
  const [currency, setCurrency] = useState<CurrencyMode>("USD");
  const [loyaltyRenewal, setLoyaltyRenewal] = useState(false);
  const [selectedCompetitor, setSelectedCompetitor] =
    useState<CompetitorId>("simonsays-payg");

  const annualHours = monthlyHours * 12;

  // Ugle.ai cost: Year 1 Launch ($225/seat/yr) or Year 2+ Loyalty Renewal (15% off)
  const uglePerSeatUsd = loyaltyRenewal ? 225 * 0.85 : 225;
  const ugleAnnualUsd = seats * uglePerSeatUsd;

  // Competitor verified 2026 annual costs (USD)
  const competitors = [
    {
      id: "descript" as const,
      name: "Descript Creator",
      annualUsd: seats * 288,
      capWarning:
        monthlyHours > seats * 30
          ? `Exceeds ${seats * 30}h/mo cap (+overages)`
          : "30h/mo cap per seat",
    },
    {
      id: "simonsays-pro" as const,
      name: "Simon Says Pro (Base)",
      annualUsd: seats * 396,
      capWarning: "Base plan + metered hours",
    },
    {
      id: "reduct" as const,
      name: "Reduct.video Pro",
      annualUsd: seats * 480,
      capWarning:
        annualHours > seats * 300
          ? `Exceeds ${seats * 300}h/yr cap (+overages)`
          : "300h/yr cap per seat",
    },
    {
      id: "trint" as const,
      name: "Trint Pro",
      annualUsd: seats * 948,
      capWarning: "~$948/seat/yr cloud SaaS",
    },
    {
      id: "simonsays-payg" as const,
      name: "Simon Says PAYG ($15/hr)",
      annualUsd: annualHours * 15,
      capWarning: `${annualHours.toLocaleString()} hrs × $15/hr`,
    },
  ];

  const activeCompetitor =
    competitors.find((c) => c.id === selectedCompetitor) ?? competitors[4];
  const annualSavingsUsd = Math.max(
    0,
    activeCompetitor.annualUsd - ugleAnnualUsd,
  );

  // Studio upload hours eliminated per year (4.5 GB/hr proxy -> megabits / Mbps / 3600)
  const uploadHoursSaved = Math.round(
    (annualHours * PROXY_GB_PER_HOUR * 8 * 1024) / (bandwidthMbps * 3600),
  );

  const maxCostUsd = Math.max(
    ugleAnnualUsd,
    ...competitors.map((c) => c.annualUsd),
    1,
  );

  const activePresetId = PRESETS.find(
    (p) =>
      p.monthlyHours === monthlyHours &&
      p.seats === seats &&
      p.bandwidthMbps === bandwidthMbps,
  )?.id;

  const ctaRateLabel =
    currency === "INR"
      ? `${formatMoney(uglePerSeatUsd, "INR", true, loyaltyRenewal)}/user/yr`
      : `${formatMoney(uglePerSeatUsd, "USD", true, loyaltyRenewal)}/user/yr`;

  return (
    <section id="calculator" className="w-full bg-white py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left-Hand Configuration Panel */}
          <div className="rounded-2xl border border-ugle-light/70 bg-[#F8FAF9] p-6 shadow-sm md:p-7 lg:col-span-5">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Interactive 3-Slider Calculator
            </div>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-ugle-slate">
              Configure Your Production Profile
            </h2>

            {/* Preset Quick-Select Pills */}
            <div className="mt-5">
              <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-wider text-ugle-gray">
                Quick-Select Presets
              </div>
              <div className="flex flex-wrap gap-2">
                {PRESETS.map((preset) => {
                  const isSelected = activePresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setMonthlyHours(preset.monthlyHours);
                        setSeats(preset.seats);
                        setBandwidthMbps(preset.bandwidthMbps);
                      }}
                      aria-pressed={isSelected}
                      className={`rounded-full border px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                        isSelected
                          ? "border-[#1C1C1C] bg-[#1C1C1C] text-[#9BE26B]"
                          : "border-ugle-light bg-white text-ugle-slate hover:border-[#75C043]/60 hover:bg-[#F0F9EA]"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sliders */}
            <div className="mt-6 space-y-6 border-t border-ugle-light/70 pt-6">
              {/* Slider 1: Monthly Archive Hours */}
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="slider-monthly-hours"
                    className="text-sm font-bold text-ugle-slate"
                  >
                    Monthly Archive Hours
                  </label>
                  <span className="font-mono text-sm font-extrabold text-[#4F7F2F]">
                    {monthlyHours} hrs/mo{" "}
                    <span className="text-xs font-semibold text-ugle-gray">
                      ({annualHours.toLocaleString()} hrs/yr)
                    </span>
                  </span>
                </div>
                <input
                  id="slider-monthly-hours"
                  type="range"
                  min={10}
                  max={1000}
                  step={2}
                  value={monthlyHours}
                  onChange={(e) => setMonthlyHours(Number(e.target.value))}
                  className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-ugle-light accent-[#5DA233]"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-ugle-gray">
                  <span>10 hrs/mo</span>
                  <span>1,000 hrs/mo</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ugle-gray">
                  Total hours of raw interviews, B-roll, news feeds, or rushes
                  you need transcribed and searchable each month (multiplied by
                  12 for annual volume).
                </p>
              </div>

              {/* Slider 2: Team Seats */}
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="slider-seats"
                    className="text-sm font-bold text-ugle-slate"
                  >
                    Team Seats (Editors &amp; Producers)
                  </label>
                  <span className="font-mono text-sm font-extrabold text-[#4F7F2F]">
                    {seats} {seats === 1 ? "seat" : "seats"}{" "}
                    <span className="text-xs font-semibold text-ugle-gray">
                      ({seats * 2} machines)
                    </span>
                  </span>
                </div>
                <input
                  id="slider-seats"
                  type="range"
                  min={1}
                  max={25}
                  step={1}
                  value={seats}
                  onChange={(e) => setSeats(Number(e.target.value))}
                  className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-ugle-light accent-[#5DA233]"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-ugle-gray">
                  <span>1 seat</span>
                  <span>25 seats</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ugle-gray">
                  Number of users who need transcription and search access.
                  Every Ugle.ai seat covers{" "}
                  <strong className="text-ugle-slate">
                    2 personal machines
                  </strong>{" "}
                  (e.g., edit suite desktop + field laptop).
                </p>
              </div>

              {/* Slider 3: Studio Upload Bandwidth */}
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="slider-bandwidth"
                    className="text-sm font-bold text-ugle-slate"
                  >
                    Studio Upload Bandwidth (Mbps)
                  </label>
                  <span className="font-mono text-sm font-extrabold text-[#4F7F2F]">
                    {bandwidthMbps} Mbps
                  </span>
                </div>
                <input
                  id="slider-bandwidth"
                  type="range"
                  min={10}
                  max={1000}
                  step={10}
                  value={bandwidthMbps}
                  onChange={(e) => setBandwidthMbps(Number(e.target.value))}
                  className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-ugle-light accent-[#5DA233]"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-ugle-gray">
                  <span>10 Mbps</span>
                  <span>1,000 Mbps</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ugle-gray">
                  Your real-world studio or field upload speed. Cloud tools
                  require uploading proxies or masters before transcription
                  starts; Ugle.ai processes locally with{" "}
                  <strong className="text-ugle-slate">
                    0 seconds of upload wait
                  </strong>
                  .
                </p>
              </div>
            </div>

            {/* Currency & Year 2+ Loyalty Toggles */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ugle-light/70 pt-5">
              <div
                role="group"
                aria-label="Calculator display currency"
                className="inline-flex rounded-xl border border-ugle-light bg-white p-1"
              >
                {(["USD", "INR"] as const).map((curr) => (
                  <button
                    key={curr}
                    type="button"
                    onClick={() => setCurrency(curr)}
                    aria-pressed={currency === curr}
                    className={`rounded-lg px-3 py-1.5 font-mono text-xs font-bold transition-colors ${
                      currency === curr
                        ? "bg-[#1C1C1C] text-[#9BE26B]"
                        : "text-ugle-gray hover:text-ugle-slate"
                    }`}
                  >
                    {curr === "USD" ? "USD ($)" : "INR (₹)"}
                  </button>
                ))}
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2 font-mono text-xs font-semibold text-ugle-slate">
                <input
                  type="checkbox"
                  checked={loyaltyRenewal}
                  onChange={(e) => setLoyaltyRenewal(e.target.checked)}
                  className="size-4 rounded border-ugle-light accent-[#5DA233]"
                />
                <span>Year 2+ Loyalty (-15%)</span>
              </label>
            </div>
          </div>

          {/* Right-Hand Results Panel */}
          <div className="space-y-5 lg:col-span-7">
            {/* 3 Headline Metric Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border-2 border-[#75C043] bg-[#1C1C1C] p-5 text-white shadow-md">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#75C043]">
                    Estimated Annual Savings
                  </span>
                  <TrendingDown
                    className="size-4 text-[#75C043]"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-2.5 font-mono text-3xl font-extrabold tracking-tight text-[#9BE26B]">
                  {formatMoney(annualSavingsUsd, currency)}
                  <span className="text-base font-semibold text-white/70">
                    /yr
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-white/75">
                  vs. {activeCompetitor.name}
                </p>
              </div>

              <div className="rounded-2xl border border-ugle-light/70 bg-[#F8FAF9] p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#5DA233]">
                    Cloud Upload Time Eliminated
                  </span>
                  <Clock
                    className="size-4 text-[#5DA233]"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-2.5 font-mono text-3xl font-extrabold tracking-tight text-ugle-slate">
                  {uploadHoursSaved.toLocaleString()}{" "}
                  <span className="text-base font-semibold text-ugle-gray">
                    hrs/yr saved
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-ugle-gray">
                  0% upload wait (est. 4.5 GB/hr proxy @ {bandwidthMbps} Mbps)
                </p>
              </div>
            </div>

            {/* Local Indexing Throughput Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ugle-light/70 bg-[#F0F9EA]/70 px-5 py-3.5">
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#3F6D22]">
                <Cpu className="size-4 shrink-0" aria-hidden="true" />
                <span>Local Indexing Throughput</span>
              </div>
              <p className="font-mono text-xs font-semibold text-ugle-slate">
                M4 Pro: ~22 hrs/hr &middot; Base Mac mini: 100h in 6–8h &middot;
                First file searchable in ~30s
              </p>
            </div>

            {/* Live Annual TCO Bar Chart */}
            <div className="rounded-2xl border border-ugle-light/70 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ugle-light/60 pb-4">
                <div>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
                    Live Annual TCO Comparison ({currency})
                  </div>
                  <p className="mt-0.5 text-xs text-ugle-gray">
                    Click any cloud tool to update your net savings card above
                  </p>
                </div>
                {currency === "INR" && (
                  <span className="font-mono text-[10px] text-ugle-gray">
                    All tools converted to INR (~₹84.5/USD)
                  </span>
                )}
              </div>

              <div className="mt-5 space-y-3">
                {/* Ugle.ai Bar */}
                <div className="rounded-xl border-2 border-[#75C043] bg-[#F0F9EA]/60 p-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-ugle-slate">
                      <ShieldCheck
                        className="size-4 text-[#5DA233]"
                        aria-hidden="true"
                      />
                      Ugle.ai v1.0.1 (0% Metering)
                    </span>
                    <span className="font-mono text-sm font-extrabold text-[#3F6D22]">
                      {formatMoney(ugleAnnualUsd, currency, true, loyaltyRenewal)}
                      /yr
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white">
                    <div
                      style={{
                        width: `${Math.max(6, Math.round((ugleAnnualUsd / maxCostUsd) * 100))}%`,
                      }}
                      className="h-full rounded-full bg-linear-to-r from-[#5DA233] to-[#75C043] transition-all duration-300"
                    />
                  </div>
                  <div className="mt-1.5 font-mono text-[10px] text-[#3F6D22]">
                    {seats} {seats === 1 ? "seat" : "seats"} &middot; Unlimited
                    local hours &middot; {seats * 2} personal machines
                  </div>
                </div>

                {/* Cloud Competitor Bars */}
                {competitors.map((comp) => {
                  const isSelected = comp.id === activeCompetitor.id;
                  const pct = Math.max(
                    8,
                    Math.round((comp.annualUsd / maxCostUsd) * 100),
                  );
                  const hasCapWarning = comp.capWarning.startsWith("Exceeds");
                  return (
                    <button
                      key={comp.id}
                      type="button"
                      onClick={() => setSelectedCompetitor(comp.id)}
                      className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                        isSelected
                          ? "border-[#1C1C1C] bg-[#F8FAF9]"
                          : "border-ugle-light/70 bg-white hover:bg-[#F8FAF9]"
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm font-bold text-ugle-slate">
                          {comp.name}
                        </span>
                        <span className="font-mono text-sm font-bold text-ugle-slate">
                          {formatMoney(comp.annualUsd, currency)}/yr
                        </span>
                      </div>
                      <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-ugle-light/50">
                        <div
                          style={{ width: `${pct}%` }}
                          className={`h-full rounded-full transition-all duration-300 ${
                            isSelected ? "bg-[#1C1C1C]" : "bg-ugle-gray/45"
                          }`}
                        />
                      </div>
                      <div className="mt-1.5 flex items-center gap-1.5 font-mono text-[10px]">
                        {hasCapWarning && (
                          <AlertTriangle
                            className="size-3 shrink-0 text-amber-600"
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={
                            hasCapWarning
                              ? "font-bold text-amber-700"
                              : "text-ugle-gray"
                          }
                        >
                          {comp.capWarning}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Result CTA + Footnote */}
              <div className="mt-6 flex flex-col items-stretch justify-between gap-3 border-t border-ugle-light/60 pt-5 sm:flex-row sm:items-center">
                <Link
                  href="/download"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-ugle-green px-6 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#86d950]"
                >
                  <span>
                    Lock In {ctaRateLabel} Flat &mdash; Start 15-Day Free Trial
                  </span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
              <p className="mt-3 text-xs text-ugle-gray">
                Education &amp; Non-Commercial users pay{" "}
                <strong className="text-ugle-slate">$0 (100% free)</strong>.
                Commercial billing handled via{" "}
                <strong className="text-ugle-slate">Dodo Payments MoR</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
