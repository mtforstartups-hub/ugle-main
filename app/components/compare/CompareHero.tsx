import Link from "next/link";
import { Check, CloudOff, Laptop, ShieldCheck } from "lucide-react";

const TRUST_POINTS = [
  "Ungated 15-day trial",
  "No card, no account",
  "Read-only index retained",
  "Free Education/Non-Commercial tier",
  "2 personal machines",
];

const SNAPSHOT_COLUMNS = [
  {
    label: "Cloud Transcription & MAMs",
    summary: "Metered hours, GB caps, cloud uploads",
    badge: "Metered & Cloud-Bound",
    icon: CloudOff,
    highlighted: false,
  },
  {
    label: "Mac-Only / NLE-Locked Tools",
    summary: "Single OS or trapped inside one project",
    badge: "Siloed Scope",
    icon: Laptop,
    highlighted: false,
  },
  {
    label: "Ugle.ai v1.0.1",
    summary:
      "$225/user/yr flat · 0% metering · macOS + Windows · 30ms local hybrid search",
    badge: "0% Metering · 100% Local",
    icon: ShieldCheck,
    highlighted: true,
  },
];

export default function CompareHero() {
  return (
    <section className="w-full border-b border-ugle-light/60 bg-linear-to-b from-white to-[#F8FAF9]">
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-12 md:pb-24 md:pt-16">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            2026 Video Search &amp; Transcription Comparison Hub
          </div>

          <h1 className="mx-auto max-w-4xl text-balance text-[2.5rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-ugle-slate sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            Stop Paying Per Hour to Search Footage You Already Own.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base font-medium leading-relaxed text-ugle-gray sm:text-lg md:text-xl">
            Compare Ugle.ai v1.0.1 ($225/user/yr flat, 0% metering, 100% local)
            side-by-side against 12 verified 2026 cloud transcription platforms,
            desktop tools, MAMs, and built-in NLE search engines.
          </p>

          <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Link
              href="/download"
              className="flex items-center justify-center rounded-xl bg-ugle-green px-8 py-4 text-center text-base font-bold text-white shadow-lg transition-colors hover:bg-[#86d950] hover:shadow-xl md:text-lg"
            >
              Download 15-Day Free Trial
            </Link>
            <Link
              href="/calculator"
              className="flex items-center justify-center rounded-xl border-2 border-ugle-light/60 bg-white px-8 py-4 text-center text-base font-bold text-ugle-slate transition-colors hover:border-black/10 hover:bg-gray-50 md:text-lg"
            >
              Calculate Your Team Savings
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

        {/* Hero Comparison Snapshot: 3-column highlight strip */}
        <figure className="mt-12 rounded-2xl border border-ugle-light/60 bg-white p-6 shadow-sm md:mt-14 md:p-8">
          <figcaption className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-ugle-light/60 pb-4">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Comparison Snapshot
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ugle-gray">
              12 Verified 2026 Tools &middot; Side-by-Side Architecture
            </span>
          </figcaption>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {SNAPSHOT_COLUMNS.map((col) => {
              const Icon = col.icon;
              if (col.highlighted) {
                return (
                  <div
                    key={col.label}
                    className="relative flex flex-col justify-between rounded-2xl border-2 border-[#75C043] bg-[#1C1C1C] p-6 text-white shadow-md"
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#75C043]">
                          <Icon className="size-4" aria-hidden="true" />
                          {col.badge}
                        </span>
                      </div>
                      <h3 className="text-lg font-extrabold tracking-tight text-white">
                        {col.label}
                      </h3>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-white/85">
                        {col.summary}
                      </p>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={col.label}
                  className="flex flex-col justify-between rounded-2xl border border-ugle-light/70 bg-[#F8FAF9] p-6"
                >
                  <div>
                    <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ugle-gray">
                      <Icon
                        className="size-4 text-ugle-gray/80"
                        aria-hidden="true"
                      />
                      {col.badge}
                    </div>
                    <h3 className="text-lg font-bold tracking-tight text-ugle-slate">
                      {col.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ugle-gray">
                      {col.summary}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </figure>
      </div>
    </section>
  );
}
