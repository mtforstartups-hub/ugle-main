import Link from "next/link";
import { ArrowRight, Check, Lock, ShieldCheck } from "lucide-react";

export function IndicPricingSecuritySection({
  annualPrice = "$225",
  origAnnualPrice = "$300",
}: {
  annualPrice?: string;
  origAnnualPrice?: string;
}) {
  const planRows = [
    {
      plan: "Commercial License (Launch Offer)",
      details: `${annualPrice}/user/yr flat (${origAnnualPrice}/yr standard price) · 0% metering · 15% loyalty renewal discount`,
    },
    {
      plan: "Machine Allowance",
      details: "2 personal machines per user (e.g., studio desktop + location laptop)",
    },
    {
      plan: "Billing & Compliance",
      details:
        "Processed via Dodo Payments MoR for clean international/India invoicing",
    },
    {
      plan: "Education & Non-Commercial",
      details:
        "100% free for qualifying students, educators, and non-commercial projects",
    },
    {
      plan: "Trial Terms",
      details:
        "Ungated 15-day trial—no credit card, no account required, and your read-only index is retained after the trial ends",
    },
    {
      plan: "Security & IT Deployment",
      details:
        "AES-256 hardware-derived index, zero telemetry, and silent enterprise rollout via Jamf PKG (macOS) and Windows MSI",
    },
  ];

  const cardFeatures = [
    `Flat ${annualPrice}/user/yr (${origAnnualPrice}/yr standard)`,
    "0% metering · Unlimited hours & archives",
    "15% loyalty renewal discount",
    "2 personal machines per seat",
    "Dodo Payments MoR invoicing",
    "100% free Education & Non-Commercial tier",
  ];

  return (
    <section
      id="pricing-and-security"
      className="w-full border-y border-ugle-light/60 bg-[#F8FAF9] py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            Transparent Pricing, Free Education Tier &amp; Studio-Grade Security
          </div>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
            One Flat Annual Seat. Zero Per-Hour Surprises. Zero Telemetry.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ugle-gray">
            Cloud tools penalize your busiest months with overage charges.
            Ugle.ai charges a single flat rate per user with 0%
            metering&mdash;whether you index 20 hours or 2,000 hours a year.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 md:mt-12 lg:grid-cols-12">
          {/* Left: Plan / Control Table */}
          <div className="space-y-6 lg:col-span-7">
            <div className="overflow-x-auto rounded-2xl border border-ugle-light/70 bg-white shadow-sm">
              <table className="w-full min-w-[540px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-ugle-light bg-[#F8FAF9]">
                    <th
                      scope="col"
                      className="w-[34%] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                    >
                      Plan / Control
                    </th>
                    <th
                      scope="col"
                      className="w-[66%] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                    >
                      Details
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ugle-light/60 text-sm">
                  {planRows.map((row) => (
                    <tr
                      key={row.plan}
                      className="transition-colors hover:bg-[#F8FAF9]/60"
                    >
                      <th
                        scope="row"
                        className="px-5 py-4 align-top font-bold text-ugle-slate"
                      >
                        {row.plan}
                      </th>
                      <td className="px-5 py-4 align-top leading-relaxed text-ugle-gray">
                        {row.details}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Enterprise IT Security Strip */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-ugle-light/70 bg-white p-5 shadow-xs sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <Lock
                  className="mt-0.5 size-5 shrink-0 text-[#5DA233]"
                  aria-hidden="true"
                />
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#5DA233]">
                    Air-Gap &amp; Enterprise IT Ready
                  </div>
                  <p className="mt-1 text-sm font-medium text-ugle-slate">
                    AES-256 hardware-derived indexing, zero telemetry, Jamf PKG
                    &amp; Windows MSI.
                  </p>
                </div>
              </div>
              <Link
                href="/security"
                className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-bold text-[#4F7F2F] underline decoration-[#75C043]/60 underline-offset-2 hover:text-[#3A6120]"
              >
                <span>Review security architecture</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right: Highlighted Pricing Card */}
          <div className="rounded-2xl border-2 border-[#75C043] bg-[#1C1C1C] p-6 text-white shadow-lg md:p-8 lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#75C043]">
              <ShieldCheck className="size-4" aria-hidden="true" />
              Commercial Launch License
            </div>

            <div className="mt-4 flex items-baseline gap-2.5">
              <span className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">
                {annualPrice}
              </span>
              <span className="font-mono text-sm text-white/70">/user/yr</span>
              <span className="font-mono text-sm text-white/45 line-through">
                {origAnnualPrice}
              </span>
            </div>

            <p className="mt-2 text-sm text-white/75">
              Flat annual seat with 0% metering and 15% loyalty renewal.
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
              {cardFeatures.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm text-white/90"
                >
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-[#75C043]"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-3">
              <Link
                href="/download"
                className="flex items-center justify-center rounded-xl bg-ugle-green px-6 py-3.5 text-center text-sm font-bold text-white shadow-md transition-colors hover:bg-[#86d950]"
              >
                Start your ungated 15-day trial
              </Link>
              <Link
                href="/pricing"
                className="flex items-center justify-center rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-center text-sm font-bold text-white transition-colors hover:bg-white/15"
              >
                See flat {annualPrice}/user/yr licensing &amp; free Education
                tier
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function IndicBottomCta({
  annualPrice = "$225",
}: {
  annualPrice?: string;
}) {
  return (
    <section className="w-full border-t border-ugle-light/60 bg-[#F8FAF9] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-3xl bg-ugle-slate px-8 py-12 text-center text-white shadow-lg md:px-14 md:py-16">
          <h2 className="mx-auto mb-4 max-w-3xl text-balance text-3xl font-extrabold tracking-tight md:text-5xl">
            Index Your First Regional Shoot in 30 Seconds&mdash;No Cloud Upload
            Required.
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/75 md:text-xl">
            Download the ~192 MB Ugle.ai v1.0.1 desktop app, add the optional
            701 MB Indic-Transcribe Flex pack, and search all 9 Indian languages
            offline for 15 days free.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/download"
              className="w-full rounded-xl bg-ugle-green px-8 py-4 text-base font-bold text-white shadow-md transition-colors hover:bg-[#86d950] sm:w-auto"
            >
              Download Free 15-Day Trial
            </Link>
            <Link
              href="/calculator"
              className="w-full rounded-xl border border-white/20 bg-white/10 px-8 py-4 text-base font-bold text-white transition-colors hover:bg-white/15 sm:w-auto"
            >
              Run the Cloud vs. Local Cost Calculator
            </Link>
          </div>
          <p className="mt-6 text-xs text-white/60 sm:text-sm">
            {annualPrice}/user/yr flat &middot; 0% metering &middot; 2 personal
            machines &middot; Education &amp; Non-Commercial 100% free
          </p>
        </div>
      </div>
    </section>
  );
}
