import Link from "next/link";

export default function CompareBottomCta({
  annualPrice = "$225",
}: {
  annualPrice?: string;
}) {
  return (
    <section className="w-full border-t border-ugle-light/60 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-3xl bg-ugle-slate px-8 py-12 text-center text-white shadow-lg md:px-14 md:py-16">
          <h2 className="mx-auto mb-4 max-w-3xl text-balance text-3xl font-extrabold tracking-tight md:text-5xl">
            Keep Your Media Local. Keep Your Budget Flat.
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/75 md:text-xl">
            Test Ugle.ai v1.0.1 side-by-side against your current workflow on
            real footage&mdash;free for 15 days with zero card, zero account,
            and zero metering.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/download"
              className="w-full rounded-xl bg-ugle-green px-8 py-4 text-base font-bold text-white shadow-md transition-colors hover:bg-[#86d950] sm:w-auto"
            >
              Download 15-Day Free Trial
            </Link>
            <Link
              href="/calculator"
              className="w-full rounded-xl border border-white/20 bg-white/10 px-8 py-4 text-base font-bold text-white transition-colors hover:bg-white/15 sm:w-auto"
            >
              Calculate Your Savings
            </Link>
          </div>
          <p className="mt-6 text-xs text-white/60 sm:text-sm">
            ~192 MB installer (macOS 13.4+ / Windows 10 64-bit+) &middot;{" "}
            {annualPrice}/user/yr flat &middot; 2 personal machines &middot;
            Dodo Payments
          </p>
        </div>
      </div>
    </section>
  );
}
