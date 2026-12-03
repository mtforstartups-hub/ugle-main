import Link from "next/link";
import { Check } from "lucide-react";

const TRUST_POINTS = [
  "Ungated 15-day trial",
  "No credit card, no account",
  "Read-only index retained",
  "Verified 2026 public pricing anchors",
  "macOS 13.4+ & Windows 10 64-bit+",
];

export default function CalculatorHero() {
  return (
    <section className="w-full border-b border-ugle-light/60 bg-linear-to-b from-white to-[#F8FAF9]">
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-12 md:pb-16 md:pt-16">
        <div className="flex flex-col items-center text-center">
          <div className="mb-5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            2026 Transcription TCO &amp; Upload-Time Calculator
          </div>

          <h1 className="mx-auto max-w-4xl text-balance text-[2.4rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-ugle-slate sm:text-5xl md:text-6xl lg:text-[4rem]">
            See What Cloud Transcription Really Costs Your Edit Bay.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base font-medium leading-relaxed text-ugle-gray sm:text-lg md:text-xl">
            Dial in your monthly archive hours, team seats, and studio upload
            speed to compare metered cloud transcription against Ugle.ai&apos;s
            flat $225/user/yr offline desktop engine&mdash;with 0% metering and
            zero cloud uploads.
          </p>

          <div className="mt-7 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Link
              href="/download"
              className="flex items-center justify-center rounded-xl bg-ugle-green px-8 py-4 text-center text-base font-bold text-white shadow-lg transition-colors hover:bg-[#86d950] hover:shadow-xl md:text-lg"
            >
              Download Free 15-Day Trial (~192 MB)
            </Link>
            <a
              href="#presets"
              className="flex items-center justify-center rounded-xl border-2 border-ugle-light/60 bg-white px-8 py-4 text-center text-base font-bold text-ugle-slate transition-colors hover:border-black/10 hover:bg-gray-50 md:text-lg"
            >
              View Preset Scenarios (100h / 500h / 1,000h)
            </a>
          </div>

          <ul className="mx-auto mt-6 flex w-fit flex-col items-start gap-x-6 gap-y-2 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">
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
      </div>
    </section>
  );
}
