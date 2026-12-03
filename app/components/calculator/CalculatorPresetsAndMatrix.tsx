import Link from "next/link";
import { ExternalLink, ShieldCheck } from "lucide-react";

const SCENARIO_CARDS = [
  {
    badge: "Solo Editor",
    volume: "100h / yr · 1 Seat",
    ugleCost: "$225/yr",
    cloudRange: "$288 – $1,500/yr",
    savings: "Save up to $1,275/yr",
    detail: "Covers 2 personal machines with 0% metering and zero upload wait.",
  },
  {
    badge: "Agency / Doc Team",
    volume: "500h / yr · 3 Seats",
    ugleCost: "$675/yr",
    cloudRange: "$864 – $7,500/yr",
    savings: "Save up to $6,825/yr",
    detail:
      "Eliminates 30h/mo and 300h/yr cap walls across multi-camera shoots.",
  },
  {
    badge: "Newsroom / OTT",
    volume: "1,000h / yr · 5 Seats",
    ugleCost: "$1,125/yr",
    cloudRange: "$1,440 – $15,000/yr",
    savings: "Save up to $13,875/yr",
    detail:
      "Flat annual budget across 10 machines with 15% loyalty renewal Year 2+.",
  },
];

const PRESET_TABLE_ROWS = [
  {
    platform: "Descript Creator",
    href: "https://www.descript.com/pricing",
    rate: "$288/yr · 30h/mo cap",
    s100: "$288/yr (+$63/yr vs. Ugle.ai)",
    s500: "$864/yr base (+$189/yr vs. Ugle.ai)",
    s1000: "$1,440/yr base (+$315/yr vs. Ugle.ai)",
    notes:
      "Capped at 30h/mo per seat; peak shoot months above 30h trigger extra hours or tier upgrades",
  },
  {
    platform: "Reduct.video Pro",
    href: "https://reduct.video/blog/video-to-text-transcription-services/",
    rate: "$480/yr · 300h/yr cap",
    s100: "$480/yr (+$255/yr vs. Ugle.ai)",
    s500: "$1,440/yr (+$765/yr vs. Ugle.ai)",
    s1000: "$2,400/yr (+$1,275/yr vs. Ugle.ai)",
    notes:
      "300h/yr allowance per seat; additional archive hours incur metered charges",
  },
  {
    platform: "Trint Pro",
    href: "https://sonix.ai/resources/trint-pricing/",
    rate: "~$948/seat/yr",
    s100: "~$948/yr (+$723/yr vs. Ugle.ai)",
    s500: "~$2,844/yr (+$2,169/yr vs. Ugle.ai)",
    s1000: "~$4,740/yr (+$3,615/yr vs. Ugle.ai)",
    notes:
      "High per-seat cloud SaaS cost; footage must be uploaded to cloud servers",
  },
  {
    platform: "Simon Says PAYG",
    href: "https://www.simonsaysai.com/pricing",
    rate: "$15/hr PAYG",
    s100: "$1,500/yr (+$1,275/yr vs. Ugle.ai)",
    s500: "$7,500/yr (+$6,825/yr vs. Ugle.ai)",
    s1000: "$15,000/yr (+$13,875/yr vs. Ugle.ai)",
    notes:
      "Pure per-hour metering ($15/hr × annual hours); scales linearly with every extra shoot",
  },
  {
    platform: "Simon Says Pro",
    href: "https://www.simonsaysai.com/pricing",
    rate: "$396/yr base",
    s100: "$396/yr base (+$171/yr vs. Ugle.ai)",
    s500: "$1,188/yr base (+$513/yr vs. Ugle.ai)",
    s1000: "$1,980/yr base (+$855/yr vs. Ugle.ai)",
    notes: "Base subscription plus metered transcription hours for heavy archives",
  },
];

const CAPABILITY_ROWS = [
  {
    tool: "Descript Creator",
    href: "https://www.descript.com/pricing",
    price: "$288/yr",
    metering: "30h/mo cap per seat",
    offline: "Cloud-dependent",
    indic: "General multilingual cloud ASR",
    nle: "Cloud-first timeline & NLE exports",
  },
  {
    tool: "Reduct.video Pro",
    href: "https://reduct.video/blog/video-to-text-transcription-services/",
    price: "$480/yr",
    metering: "300h/yr cap per seat",
    offline: "Cloud-dependent",
    indic: "General multilingual cloud ASR",
    nle: "Reel exports & NLE XML/EDL",
  },
  {
    tool: "Trint Pro",
    href: "https://sonix.ai/resources/trint-pricing/",
    price: "~$948/seat/yr",
    metering: "Seat-tiered cloud SaaS",
    offline: "Cloud-dependent",
    indic: "General multilingual cloud ASR",
    nle: "Broadcast transcript & EDL/XML exports",
  },
  {
    tool: "Simon Says",
    href: "https://www.simonsaysai.com/pricing",
    price: "$15/hr PAYG / $396/yr Pro",
    metering: "Metered per-hour / Pro credits",
    offline: "Cloud-dependent",
    indic: "General multilingual cloud ASR",
    nle: "NLE markers, XML & captions",
  },
];

export function CalculatorPresetsSection() {
  return (
    <section
      id="presets"
      className="w-full border-y border-ugle-light/60 bg-[#F8FAF9] py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            Preset Scenarios &middot; 100h, 500h &amp; 1,000h Annual Archive
            Benchmarks
          </div>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
            Real-World Cost Breakdown: 100h, 500h, and 1,000h Annual Archives
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ugle-gray">
            Even at modest archive volumes, per-seat cloud subscriptions and
            pay-as-you-go metering compound rapidly. Below are three verified
            annual scenarios comparing Ugle.ai v1.0.1 ($225/user/yr flat, 0%
            metering) against published 2026 USD cloud pricing anchors.{" "}
            <Link
              href="/pricing"
              className="font-semibold text-[#4F7F2F] underline decoration-[#75C043]/60 underline-offset-2 hover:text-[#3A6120]"
            >
              Review flat licensing and 15% loyalty renewal
            </Link>
            .
          </p>
        </div>

        {/* 3-Column Scenario Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {SCENARIO_CARDS.map((card) => (
            <div
              key={card.badge}
              className="flex flex-col justify-between rounded-2xl border border-ugle-light/70 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#5DA233]">
                    {card.badge}
                  </span>
                  <span className="rounded-full border border-[#75C043]/40 bg-[#F0F9EA] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#3F6D22]">
                    {card.savings}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-extrabold text-ugle-slate">
                  {card.volume}
                </h3>
                <div className="mt-3 flex items-baseline justify-between border-y border-ugle-light/60 py-3 font-mono text-xs">
                  <div>
                    <div className="text-[10px] uppercase text-ugle-gray">
                      Ugle.ai v1.0.1
                    </div>
                    <div className="mt-0.5 text-lg font-extrabold text-[#3F6D22]">
                      {card.ugleCost}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] uppercase text-ugle-gray">
                      Cloud Tools
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-ugle-slate">
                      {card.cloudRange}
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-ugle-gray">
                  {card.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Consolidated Annual Software Cost Table */}
        <div className="mt-10 md:mt-12">
          <div className="mb-4">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Annual Software Cost by Scenario (USD)
            </div>
            <h3 className="mt-1 text-xl font-bold text-ugle-slate md:text-2xl">
              Ugle.ai v1.0.1 vs. Published 2026 Cloud Pricing Anchors
            </h3>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-ugle-light/70 bg-white shadow-sm">
            <table className="w-full min-w-[920px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ugle-light bg-[#F8FAF9]">
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                  >
                    Platform &amp; Verified 2026 Rate
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                  >
                    100h/yr (1 Seat)
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                  >
                    500h/yr (3 Seats)
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                  >
                    1,000h/yr (5 Seats)
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                  >
                    Metering &amp; Cap Notes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ugle-light/60 text-sm">
                <tr className="border-l-4 border-l-[#75C043] bg-[#F0F9EA]/80">
                  <th scope="row" className="px-5 py-4 align-top">
                    <div className="inline-flex items-center gap-1.5 font-extrabold text-ugle-slate">
                      <ShieldCheck
                        className="size-4 text-[#5DA233]"
                        aria-hidden="true"
                      />
                      Ugle.ai v1.0.1
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-ugle-gray">
                      $225/user/yr flat ($300/yr standard)
                    </div>
                  </th>
                  <td className="px-5 py-4 align-top font-extrabold text-[#3F6D22]">
                    $225/yr
                  </td>
                  <td className="px-5 py-4 align-top font-extrabold text-[#3F6D22]">
                    $675/yr
                  </td>
                  <td className="px-5 py-4 align-top font-extrabold text-[#3F6D22]">
                    $1,125/yr
                  </td>
                  <td className="px-5 py-4 align-top font-semibold text-ugle-slate">
                    0% metering; unlimited local hours; 2 personal
                    machines/user; 15% loyalty renewal
                  </td>
                </tr>

                {PRESET_TABLE_ROWS.map((row) => (
                  <tr
                    key={row.platform}
                    className="transition-colors hover:bg-[#F8FAF9]/60"
                  >
                    <th scope="row" className="px-5 py-4 align-top">
                      <a
                        href={row.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-ugle-slate hover:text-[#5DA233] hover:underline"
                      >
                        <span>{row.platform}</span>
                        <ExternalLink
                          className="size-3 shrink-0 text-ugle-gray/70"
                          aria-hidden="true"
                        />
                      </a>
                      <div className="mt-0.5 text-xs font-normal text-ugle-gray">
                        {row.rate}
                      </div>
                    </th>
                    <td className="px-5 py-4 align-top text-ugle-gray">
                      {row.s100}
                    </td>
                    <td className="px-5 py-4 align-top text-ugle-gray">
                      {row.s500}
                    </td>
                    <td className="px-5 py-4 align-top text-ugle-gray">
                      {row.s1000}
                    </td>
                    <td className="px-5 py-4 align-top text-ugle-gray">
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CalculatorCapabilityMatrixSection() {
  return (
    <section id="competitor-matrix" className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            Verified 2026 Competitor Pricing &amp; Capability Matrix
          </div>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
            What You Pay&mdash;and What You Give Up&mdash;Across Cloud Platforms
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ugle-gray">
            Every competitor figure in our calculator is anchored to verifiable
            2026 public pricing pages so producers and finance teams can audit
            the math directly.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-ugle-light/70 bg-white shadow-sm md:mt-12">
          <table className="w-full min-w-[940px] border-collapse text-left">
            <thead>
              <tr className="border-b border-ugle-light bg-[#F8FAF9]">
                <th
                  scope="col"
                  className="px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                >
                  Tool
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                >
                  2026 Public Price Anchor
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                >
                  Metering Model
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                >
                  Offline / Air-Gap
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                >
                  Indic &amp; Multilingual Depth
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                >
                  NLE Export Suite
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ugle-light/60 text-sm">
              <tr className="border-l-4 border-l-[#75C043] bg-[#F0F9EA]/80">
                <th
                  scope="row"
                  className="px-5 py-4 align-top font-extrabold text-ugle-slate"
                >
                  Ugle.ai v1.0.1
                </th>
                <td className="px-5 py-4 align-top font-bold text-ugle-slate">
                  $225/user/yr flat ($300/yr standard; 15% loyalty renewal)
                </td>
                <td className="px-5 py-4 align-top font-semibold text-[#3F6D22]">
                  0% metering (unlimited hours)
                </td>
                <td className="px-5 py-4 align-top font-semibold text-ugle-slate">
                  100% local &middot; AES-256 hardware-derived index &middot;
                  zero telemetry
                </td>
                <td className="px-5 py-4 align-top text-ugle-slate">
                  90–95% across 99+ languages + optional 701 MB Indic-Transcribe
                  Flex (9 Indic scripts, Bodhan AI / AI4Bharat)
                </td>
                <td className="px-5 py-4 align-top text-ugle-slate">
                  DaVinci Resolve EDL, Premiere Pro XML (#/? relinking), FCPXML,
                  Producer Approval CSV, 200ms breath-pad MP3/MP4/ZIP
                </td>
              </tr>

              {CAPABILITY_ROWS.map((row) => (
                <tr
                  key={row.tool}
                  className="transition-colors hover:bg-[#F8FAF9]/60"
                >
                  <th scope="row" className="px-5 py-4 align-top font-bold">
                    <a
                      href={row.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-ugle-slate hover:text-[#5DA233] hover:underline"
                    >
                      <span>{row.tool}</span>
                      <ExternalLink
                        className="size-3 shrink-0 text-ugle-gray/70"
                        aria-hidden="true"
                      />
                    </a>
                  </th>
                  <td className="px-5 py-4 align-top font-semibold text-ugle-slate">
                    {row.price}
                  </td>
                  <td className="px-5 py-4 align-top text-ugle-gray">
                    {row.metering}
                  </td>
                  <td className="px-5 py-4 align-top text-ugle-gray">
                    {row.offline}
                  </td>
                  <td className="px-5 py-4 align-top text-ugle-gray">
                    {row.indic}
                  </td>
                  <td className="px-5 py-4 align-top text-ugle-gray">
                    {row.nle}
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
