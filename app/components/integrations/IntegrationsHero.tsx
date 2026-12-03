import Link from "next/link";
import {
  ArrowRight,
  Check,
  FileSpreadsheet,
  FileText,
  Film,
  HardDrive,
  Music,
  Scissors,
} from "lucide-react";

const TRUST_POINTS = [
  "Ungated 15-day trial",
  "No card, no account",
  "~192 MB macOS 13.4+ / Windows 10 64-bit+ installer",
  "Read-only index retained after trial",
];

const OUTPUT_SPOKES = [
  { label: "DaVinci Resolve (EDL)", icon: Film },
  { label: "Premiere Pro (XML + #/? Relink)", icon: Scissors },
  { label: "Final Cut Pro (FCPXML)", icon: Film },
  { label: "Producer Approval CSV", icon: FileSpreadsheet },
  { label: "MP3/MP4/ZIP (200ms Pad)", icon: Music },
  { label: "SRT / VTT / TXT / MD", icon: FileText },
];

export default function IntegrationsHero() {
  return (
    <section className="w-full border-b border-ugle-light/60 bg-linear-to-b from-white to-[#F8FAF9]">
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-12 md:pb-24 md:pt-16">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            NLE, Producer &amp; IT Integrations
          </div>

          <h1 className="mx-auto max-w-4xl text-balance text-[2.5rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-ugle-slate sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            Search Locally. Drop Selects Straight Into Your NLE Timeline.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base font-medium leading-relaxed text-ugle-gray sm:text-lg md:text-xl">
            Turn 30ms local search results into Multi-File Clip Lists for
            DaVinci Resolve, Premiere Pro, and Final Cut Pro—or ship Producer
            Approval CSVs, 200ms breath pad clips, and clean SRT/VTT transcripts
            without touching the cloud.
          </p>

          <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Link
              href="/download"
              className="flex items-center justify-center rounded-xl bg-ugle-green px-8 py-4 text-center text-base font-bold text-white shadow-lg transition-colors hover:bg-[#86d950] hover:shadow-xl md:text-lg"
            >
              Download 15-Day Free Trial
            </Link>
            <Link
              href="/benchmarks"
              className="flex items-center justify-center rounded-xl border-2 border-ugle-light/60 bg-white px-8 py-4 text-center text-base font-bold text-ugle-slate transition-colors hover:border-black/10 hover:bg-gray-50 md:text-lg"
            >
              View Performance Benchmarks
            </Link>
          </div>

          <ul className="mx-auto mt-7 flex w-fit flex-col items-start gap-x-6 gap-y-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">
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

        {/* Hero Integration Hub Diagram */}
        <figure className="mt-12 rounded-2xl border border-ugle-light/60 bg-white p-6 shadow-sm md:mt-14 md:p-8">
          <figcaption className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-ugle-light/60 pb-4">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Local export hub
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ugle-gray">
              Zero Cloud Uploads &middot; Native Formats
            </span>
          </figcaption>

          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Left Spoke: Local Storage */}
            <div className="rounded-xl border border-ugle-light/70 bg-[#F8FAF9] p-5 lg:col-span-3">
              <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ugle-slate font-mono">
                <HardDrive
                  className="size-4 text-[#5DA233]"
                  aria-hidden="true"
                />
                Local Drives
              </div>
              <p className="text-sm font-semibold text-ugle-slate">
                RAW / Multi-Cam / Local Index
              </p>
              <p className="mt-1 text-xs text-ugle-gray">
                Unimported media folders &amp; external drives
              </p>
            </div>

            {/* Arrow */}
            <div className="hidden justify-center lg:col-span-1 lg:flex">
              <ArrowRight
                className="size-5 text-[#5DA233]"
                aria-hidden="true"
              />
            </div>

            {/* Center Hub: Ugle.ai v1.0.1 */}
            <div className="rounded-2xl bg-[#1C1C1C] p-5 text-center text-white shadow-md lg:col-span-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#75C043]">
                Local App Hub
              </div>
              <div className="mt-1.5 text-lg font-extrabold tracking-tight">
                Ugle.ai v1.0.1
              </div>
              <div className="mt-1 text-xs text-white/70">
                30ms Search &rarr; Multi-File Clip List
              </div>
            </div>

            {/* Arrow */}
            <div className="hidden justify-center lg:col-span-1 lg:flex">
              <ArrowRight
                className="size-5 text-[#5DA233]"
                aria-hidden="true"
              />
            </div>

            {/* Right Spokes: 6 Native Outputs */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-4">
              {OUTPUT_SPOKES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 rounded-xl border border-ugle-light/70 bg-[#F8FAF9] px-3.5 py-2.5 text-xs font-semibold text-ugle-slate"
                  >
                    <Icon
                      className="size-3.5 shrink-0 text-[#5DA233]"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
