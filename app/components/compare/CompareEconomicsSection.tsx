import Link from "next/link";
import { ArrowRight, Calculator, Check, ShieldCheck } from "lucide-react";

const TCO_BARS = [
  {
    label: "Ugle.ai v1.0.1",
    formula: "5 seats × $225/yr flat · 0% metering · 2 machines/seat",
    total: "$3,375",
    widthPercent: 23,
    highlighted: true,
  },
  {
    label: "Shade",
    formula: "5 seats × $357/seat/yr · 500 GB storage cap",
    total: "$5,355",
    widthPercent: 36,
    highlighted: false,
  },
  {
    label: "Trint Pro",
    formula: "5 seats × ~$948/seat/yr · Cloud browser workflow",
    total: "~$14,220",
    widthPercent: 96,
    highlighted: false,
  },
  {
    label: "Iconik",
    formula: "5 seats × $780/yr base + 3,000 hrs × $1/hr AI metering",
    total: "$14,700+",
    widthPercent: 100,
    highlighted: false,
  },
];

export default function CompareEconomicsSection({
  annualPrice = "$225",
  origAnnualPrice = "$300",
}: {
  annualPrice?: string;
  origAnnualPrice?: string;
}) {
  const licenseHighlights = [
    `${annualPrice}/user/yr flat (${origAnnualPrice}/yr standard, 15% loyalty renewal)`,
    "2 personal machines per seat via Dodo Payments",
    "Free Education/Non-Commercial tier",
    "Ungated 15-day trial · Read-only index retained",
  ];
  return (
    <section
      id="flat-economics"
      className="w-full bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Predictable Flat Economics &amp; Zero Lock-In
            </div>
            <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
              One Flat License. Two Personal Machines. Zero Hostage Indexes.
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ugle-gray">
              <p>
                When you compare tools across a multi-year horizon, licensing
                terms matter as much as sticker price. Ugle.ai v1.0.1 is priced
                at {annualPrice}/user/yr flat ({origAnnualPrice}/yr standard, 15%
                loyalty renewal, 0% metering, 2 personal machines via Dodo
                Payments), with a Free Education/Non-Commercial tier for
                students, faculty, and non-commercial researchers.
              </p>
              <p>
                Better yet, you can validate everything before spending a
                dollar: our ungated 15-day trial requires no credit card and no
                account, and if you do not upgrade, your local index is retained
                in read-only mode. Model your exact annual budget against
                metered alternatives using our{" "}
                <Link
                  href="/calculator"
                  className="font-semibold text-[#4F7F2F] underline decoration-[#75C043]/60 underline-offset-2 hover:text-[#3A6120]"
                >
                  savings calculator
                </Link>
                , or review full plan details on our{" "}
                <Link
                  href="/pricing"
                  className="font-semibold text-[#4F7F2F] underline decoration-[#75C043]/60 underline-offset-2 hover:text-[#3A6120]"
                >
                  pricing page
                </Link>{" "}
                and recent releases in the{" "}
                <Link
                  href="/changelog"
                  className="font-semibold text-[#4F7F2F] underline decoration-[#75C043]/60 underline-offset-2 hover:text-[#3A6120]"
                >
                  changelog
                </Link>
                .
              </p>
            </div>

            <ul className="mt-6 space-y-2.5">
              {licenseHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-ugle-slate"
                >
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-[#5DA233]"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Interactive-Preview TCO CTA Card */}
          <div className="lg:col-span-7">
            <figure className="rounded-2xl border border-ugle-light/70 bg-[#F8FAF9] p-6 shadow-sm md:p-8">
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-ugle-light/70 pb-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
                  <Calculator className="size-3.5" aria-hidden="true" />
                  3-Year Cost Comparison Preview
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ugle-gray">
                  5-Person Post Team &middot; 1,000 hrs/yr (3,000 hrs total)
                </span>
              </figcaption>

              <div className="mt-6 space-y-4">
                {TCO_BARS.map((bar) => (
                  <div
                    key={bar.label}
                    className={`rounded-xl border p-4 ${
                      bar.highlighted
                        ? "border-2 border-[#75C043] bg-[#1C1C1C] text-white shadow-md"
                        : "border-ugle-light/70 bg-white text-ugle-slate"
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {bar.highlighted && (
                          <ShieldCheck
                            className="size-4 text-[#75C043]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="text-sm font-extrabold">
                          {bar.label}
                        </span>
                      </div>
                      <span
                        className={`font-mono text-base font-extrabold ${
                          bar.highlighted ? "text-[#9BE26B]" : "text-ugle-slate"
                        }`}
                      >
                        {bar.total}
                      </span>
                    </div>

                    <div
                      className={`mt-2.5 h-3 w-full overflow-hidden rounded-full ${
                        bar.highlighted ? "bg-white/15" : "bg-ugle-light/60"
                      }`}
                    >
                      <div
                        style={{ width: `${bar.widthPercent}%` }}
                        className={`h-full rounded-full ${
                          bar.highlighted
                            ? "bg-linear-to-r from-[#5DA233] to-[#75C043]"
                            : "bg-ugle-gray/45"
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <p
                      className={`mt-2 font-mono text-[11px] ${
                        bar.highlighted ? "text-white/75" : "text-ugle-gray"
                      }`}
                    >
                      {bar.formula}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-ugle-light/70 pt-5 sm:flex-row sm:items-center">
                <p className="text-xs leading-relaxed text-ugle-gray">
                  Adjust seat count, annual hours, and competitor tiers to model
                  your studio&apos;s exact 3-year savings.
                </p>
                <Link
                  href="/calculator"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-ugle-green px-6 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#86d950] hover:shadow-lg"
                >
                  <span>Open Interactive TCO Calculator</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
