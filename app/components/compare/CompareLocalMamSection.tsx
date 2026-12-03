import Link from "next/link";
import { ExternalLink, ShieldCheck } from "lucide-react";

const LOCAL_MAM_ROWS = [
  {
    platform: "MacWhisper",
    href: "https://lumevoice.com/blog/macwhisper-pricing-2026/",
    constraint: "€64–€65 · Mac-only",
    ugleDiff:
      "Cross-platform (macOS 13.4+ & Windows 10 64-bit+) + 30ms BGE-M3 hybrid search & Multi-File Clip Lists",
  },
  {
    platform: "Jumper",
    href: "https://getjumper.io/pricing",
    constraint: "$169 base / $399/yr Pro",
    ugleDiff:
      "$225/user/yr flat across 2 personal machines + standalone Producer Approval CSV, 200ms breath pad MP3/MP4/ZIP & Indic Flex pack",
  },
  {
    platform: "Shade",
    href: "https://shade.inc/pricing",
    constraint: "$357/seat/yr · 500 GB cap",
    ugleDiff:
      "Zero storage caps (indexes multi-TB local drives) · Zero cloud uploads",
  },
  {
    platform: "Frame.io V4",
    href: "https://frame.io/pricing",
    constraint: "$180–$300/yr (cloud review)",
    ugleDiff:
      "Built for instant offline speech/semantic discovery before rough cuts ever go to cloud review",
  },
  {
    platform: "Iconik",
    href: "https://www.iconik.io/pricing",
    constraint: "$780–$1,440/yr + $1/hr AI",
    ugleDiff:
      "0% AI metering · 3.5x–6.4x lower annual base cost · 100% offline",
  },
  {
    platform: "Axle AI",
    href: "https://axleai.com/pricing/",
    constraint: "$2,988/yr+",
    ugleDiff:
      "Instant ~192 MB desktop install (Jamf PKG / Windows MSI) at a fraction of enterprise MAM cost",
  },
];

interface PlotPoint {
  name: string;
  price: string;
  xPercent: number; // Left -> Right: Low -> High Annual Cost & Metering Overhead
  yPercent: number; // Top -> Bottom: High -> Low Cross-Drive Search & NLE Export Power
}

const COMPETITOR_POINTS: PlotPoint[] = [
  { name: "MacWhisper", price: "€64–€65", xPercent: 14, yPercent: 78 },
  { name: "Frame.io V4", price: "$180–$300/yr", xPercent: 34, yPercent: 72 },
  { name: "Jumper", price: "$169–$399/yr", xPercent: 40, yPercent: 42 },
  { name: "Shade", price: "$357/seat/yr", xPercent: 56, yPercent: 38 },
  { name: "Iconik", price: "$780–$1,440 + $1/hr", xPercent: 76, yPercent: 28 },
  { name: "Axle AI", price: "$2,988/yr+", xPercent: 86, yPercent: 20 },
];

export default function CompareLocalMamSection() {
  return (
    <section
      id="vs-local-and-mam"
      className="w-full bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            Ugle.ai vs. Local Desktop Utilities &amp; AI MAM Platforms
          </div>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
            Cross-Platform Local Search Without Enterprise MAM Complexity or
            Storage Caps
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-ugle-gray">
            <p>
              Teams trying to avoid cloud transcription caps typically look at
              two extremes: lightweight local utilities or heavyweight MAM
              systems.{" "}
              <a
                href="https://lumevoice.com/blog/macwhisper-pricing-2026/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ugle-slate underline decoration-ugle-light underline-offset-2 hover:text-[#5DA233]"
              >
                MacWhisper
              </a>{" "}
              (€64–€65) is fast for individual Mac transcription but is Mac-only
              and not a cross-drive hybrid search &amp; Multi-File Clip List
              engine.{" "}
              <a
                href="https://getjumper.io/pricing"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ugle-slate underline decoration-ugle-light underline-offset-2 hover:text-[#5DA233]"
              >
                Jumper
              </a>{" "}
              ($169 base / $399/yr Pro) targets NLE workflows, while{" "}
              <a
                href="https://shade.inc/pricing"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ugle-slate underline decoration-ugle-light underline-offset-2 hover:text-[#5DA233]"
              >
                Shade
              </a>{" "}
              ($357/seat/yr, 500 GB cap),{" "}
              <a
                href="https://frame.io/pricing"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ugle-slate underline decoration-ugle-light underline-offset-2 hover:text-[#5DA233]"
              >
                Frame.io V4
              </a>{" "}
              ($180–$300/yr),{" "}
              <a
                href="https://www.iconik.io/pricing"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ugle-slate underline decoration-ugle-light underline-offset-2 hover:text-[#5DA233]"
              >
                Iconik
              </a>{" "}
              ($780–$1,440/yr + $1/hr AI), and{" "}
              <a
                href="https://axleai.com/pricing/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ugle-slate underline decoration-ugle-light underline-offset-2 hover:text-[#5DA233]"
              >
                Axle AI
              </a>{" "}
              ($2,988/yr+) add storage caps, per-hour AI fees, or server-level
              MAM overhead.
            </p>
            <p>
              Ugle.ai v1.0.1 delivers the sweet spot: a ~192 MB native desktop
              app for both macOS 13.4+ and Windows 10 64-bit+, enterprise Jamf
              PKG and Windows MSI deployment, AES-256 hardware-derived local
              index encryption, and zero telemetry (read our full{" "}
              <Link
                href="/security"
                className="font-semibold text-[#4F7F2F] underline decoration-[#75C043]/60 underline-offset-2 hover:text-[#3A6120]"
              >
                security architecture
              </Link>
              ). Editors get 30ms hybrid search with 99.4% relevant recall and
              89% Top-1 best match across every local drive without paying for
              cloud storage tiers or dedicated MAM servers.
            </p>
          </div>
        </div>

        {/* 2x2 Quadrant Chart */}
        <figure className="mt-10 rounded-2xl border border-ugle-light/70 bg-white p-6 shadow-sm md:mt-12 md:p-8">
          <figcaption className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-ugle-light/60 pb-4">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              2&times;2 Value &amp; Capability Positioning
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ugle-gray">
              Cost &amp; Metering Overhead vs. Cross-Drive Search &amp; NLE
              Export Power
            </span>
          </figcaption>

          <div className="flex flex-col gap-3">
            <div className="flex items-stretch gap-3 md:gap-4">
              {/* Y-Axis Label */}
              <div className="hidden w-7 shrink-0 flex-col items-center justify-between py-2 sm:flex">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5DA233]">
                  High
                </span>
                <span className="[writing-mode:vertical-rl] rotate-180 whitespace-nowrap font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ugle-slate">
                  Cross-Drive Search &amp; NLE Export Power
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ugle-gray">
                  Basic
                </span>
              </div>

              {/* 2x2 Plot Area */}
              <div className="relative h-[400px] w-full overflow-hidden rounded-2xl border border-ugle-light bg-[#F8FAF9] sm:h-[420px]">
                {/* 4 Quadrant Backgrounds */}
                <div className="grid h-full w-full grid-cols-2 grid-rows-2">
                  {/* Top-Left: High-Value Sweet Spot */}
                  <div className="border-b border-r border-dashed border-ugle-light bg-[#F0F9EA]/65 p-3.5 sm:p-4">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#3F6D22]">
                      High-Value Local Sweet Spot
                    </span>
                  </div>
                  {/* Top-Right: Enterprise MAMs */}
                  <div className="border-b border-dashed border-ugle-light p-3.5 text-right sm:p-4">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ugle-gray">
                      Enterprise MAM / Metered Overhead
                    </span>
                  </div>
                  {/* Bottom-Left: Lightweight Utilities */}
                  <div className="flex items-end border-r border-dashed border-ugle-light p-3.5 sm:p-4">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ugle-gray">
                      Single-OS / Narrow Utilities
                    </span>
                  </div>
                  {/* Bottom-Right: High Cost / Limited Local Search */}
                  <div className="flex items-end justify-end p-3.5 text-right sm:p-4">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ugle-gray">
                      High Cost &middot; Limited Offline Pipeline
                    </span>
                  </div>
                </div>

                {/* Ugle.ai v1.0.1 Highlighted Pin (Top-Left Quadrant) */}
                <div className="absolute left-[4%] top-[12%] z-20 max-w-[235px] rounded-xl border-2 border-[#75C043] bg-[#1C1C1C] p-3.5 text-white shadow-lg sm:left-[6%] sm:top-[13%] sm:max-w-[260px]">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#75C043]">
                    <ShieldCheck className="size-3.5" aria-hidden="true" />
                    Ugle.ai v1.0.1
                  </div>
                  <p className="mt-1 text-xs font-semibold leading-snug text-white/90">
                    $225/yr Flat &middot; 0% Metering &middot; Mac + Win
                    &middot; Full NLE Exports
                  </p>
                </div>

                {/* Competitor Plot Markers */}
                {COMPETITOR_POINTS.map((point) => (
                  <div
                    key={point.name}
                    style={{
                      left: `${point.xPercent}%`,
                      top: `${point.yPercent}%`,
                    }}
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className="flex flex-col items-center">
                      <span
                        className="size-2.5 rounded-full border-2 border-white bg-ugle-slate shadow-sm"
                        aria-hidden="true"
                      />
                      <div className="mt-1 whitespace-nowrap rounded-lg border border-ugle-light bg-white/95 px-2 py-1 text-center shadow-xs">
                        <div className="text-[11px] font-bold leading-tight text-ugle-slate">
                          {point.name}
                        </div>
                        <div className="font-mono text-[9px] leading-tight text-ugle-gray">
                          {point.price}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* X-Axis Label */}
            <div className="flex items-center justify-between pl-0 pt-1 sm:pl-11">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5DA233]">
                Low Cost &amp; 0% Metering
              </span>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ugle-slate">
                Annual Cost &amp; Metering Overhead &rarr;
              </span>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ugle-gray">
                High
              </span>
            </div>
          </div>
        </figure>

        {/* Table 3: Local Utilities & MAMs vs. Ugle.ai v1.0.1 */}
        <div className="mt-12 md:mt-14">
          <div className="mb-4">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Table 3
            </div>
            <h3 className="mt-1 text-xl font-bold text-ugle-slate md:text-2xl">
              Local Utilities &amp; MAMs vs. Ugle.ai v1.0.1
            </h3>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-ugle-light/70 bg-white shadow-sm">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ugle-light bg-[#F8FAF9]">
                  <th
                    scope="col"
                    className="w-[20%] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                  >
                    Platform
                  </th>
                  <th
                    scope="col"
                    className="w-[28%] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                  >
                    Verified 2026 Price &amp; Constraint
                  </th>
                  <th
                    scope="col"
                    className="w-[52%] bg-[#F0F9EA]/80 px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#3F6D22]"
                  >
                    Where Ugle.ai v1.0.1 Differs
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ugle-light/60 text-sm">
                {LOCAL_MAM_ROWS.map((row) => (
                  <tr
                    key={row.platform}
                    className="transition-colors hover:bg-[#F8FAF9]/60"
                  >
                    <th
                      scope="row"
                      className="px-5 py-4 align-top font-bold text-ugle-slate"
                    >
                      <a
                        href={row.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#5DA233] hover:underline"
                      >
                        <span>{row.platform}</span>
                        <ExternalLink
                          className="size-3 shrink-0 text-ugle-gray/70"
                          aria-hidden="true"
                        />
                      </a>
                    </th>
                    <td className="px-5 py-4 align-top font-medium text-ugle-gray">
                      {row.constraint}
                    </td>
                    <td className="bg-[#F0F9EA]/45 px-5 py-4 align-top font-semibold text-ugle-slate">
                      {row.ugleDiff}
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
