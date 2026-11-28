import Link from "next/link";
import { CloudOff, Laptop, Lock, Package, TrendingUp } from "lucide-react";

function getTable4Rows(annualPrice: string, origAnnualPrice: string) {
  return [
    {
      spec: "Installer Size",
      detail: "~192 MB",
    },
    {
      spec: "Supported Operating Systems",
      detail: "macOS 13.4+ and Windows 10 64-bit+",
    },
    {
      spec: "Local Index Encryption",
      detail: "AES-256 hardware-derived local index",
    },
    {
      spec: "Telemetry & Cloud Uploads",
      detail: "Zero telemetry · 100% offline processing",
    },
    {
      spec: "Enterprise IT Packaging",
      detail: "Jamf PKG (macOS) and Windows MSI",
    },
    {
      spec: "Licensing & Machine Activation",
      detail: `${annualPrice}/user/yr flat (${origAnnualPrice}/yr standard, 15% loyalty renewal, 0% metering, 2 personal machines via Dodo Payments); Free Education/Non-Commercial tier`,
    },
  ];
}

function AirGappedSchematic() {
  return (
    <figure className="rounded-2xl border border-ugle-light/60 bg-white p-5 shadow-sm md:p-7">
      <figcaption className="border-b border-ugle-light/60 pb-4">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
          Security schematic
        </div>
        <h3 className="mt-1.5 text-base font-bold text-ugle-slate md:text-lg">
          Air-Gapped Workstation
        </h3>
      </figcaption>

      <div className="mt-6 grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
        {/* Dashed Security Perimeter */}
        <div className="rounded-xl border-2 border-dashed border-[#75C043]/60 bg-[#F0F9EA]/60 p-5 sm:col-span-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#4F7F2F] shadow-2xs">
            <Lock className="size-3" aria-hidden="true" />
            AES-256 Hardware-Derived Index &middot; Zero Telemetry
          </div>

          <div className="flex items-center gap-3 rounded-lg border border-ugle-light bg-white p-3.5">
            <Laptop
              className="size-6 shrink-0 text-ugle-slate"
              aria-hidden="true"
            />
            <div>
              <div className="text-sm font-bold text-ugle-slate">
                Mac &amp; Windows Workstation
              </div>
              <div className="text-xs text-ugle-gray">
                Media, transcripts &amp; search stay on local drive
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-ugle-light bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-ugle-slate">
              <Package className="size-3 text-[#5DA233]" aria-hidden="true" />
              Jamf PKG
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-ugle-light bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-ugle-slate">
              <Package className="size-3 text-[#5DA233]" aria-hidden="true" />
              Windows MSI
            </span>
          </div>
        </div>

        {/* Crossed-out Cloud Upload */}
        <div className="flex flex-col items-center justify-center rounded-xl border border-ugle-light/70 bg-[#F8FAF9] p-4 text-center sm:col-span-4">
          <div className="mb-2 flex size-10 items-center justify-center rounded-full bg-white text-ugle-gray shadow-2xs">
            <CloudOff className="size-5" aria-hidden="true" />
          </div>
          <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate">
            Cloud Upload Blocked
          </div>
          <p className="mt-1 text-[11px] leading-snug text-ugle-gray">
            Zero media or query traffic leaves the perimeter
          </p>
        </div>
      </div>
    </figure>
  );
}

export function SecurityFootprintSection({
  annualPrice = "$225",
  origAnnualPrice = "$300",
}: {
  annualPrice?: string;
  origAnnualPrice?: string;
}) {
  const rows = getTable4Rows(annualPrice, origAnnualPrice);

  return (
    <section className="w-full border-t border-ugle-light/60 bg-[#F8FAF9] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Local Security, Installer Footprint &amp; Enterprise Readiness
            </div>
            <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
              ~192 MB Local Footprint. Zero Telemetry. Zero Cloud Leakage.
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ugle-gray">
              <p>
                Speed means nothing if your pre-release footage, embargoed
                interviews, or confidential legal depositions have to leave the
                building. Ugle.ai v1.0.1 ships as a lightweight ~192 MB native
                installer for macOS 13.4+ and Windows 10 64-bit+, with
                enterprise deployment packages available in Jamf PKG and Windows
                MSI formats.
              </p>
              <p>
                Every local search index is protected with AES-256
                hardware-derived encryption, and the application runs with zero
                telemetry—meaning your media, transcripts, and search queries
                never touch external servers. Review our full{" "}
                <Link
                  href="/security"
                  className="font-semibold text-[#5DA233] hover:underline"
                >
                  security architecture
                </Link>{" "}
                or track every performance update in the{" "}
                <Link
                  href="/changelog"
                  className="font-semibold text-[#5DA233] hover:underline"
                >
                  v1.0.1 changelog
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <AirGappedSchematic />
          </div>
        </div>

        {/* Table 4 */}
        <div className="mt-14 md:mt-16">
          <div className="mb-4">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Table 4
            </div>
            <h3 className="mt-1 text-xl font-bold text-ugle-slate md:text-2xl">
              System Footprint, Security &amp; Deployment Specs
            </h3>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-ugle-light/60 bg-white shadow-sm">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ugle-light/60 bg-[#F8FAF9]">
                  <th className="w-1/3 px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    Specification
                  </th>
                  <th className="px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    Ugle.ai v1.0.1 Detail
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ugle-light/50 text-sm">
                {rows.map((row) => (
                  <tr
                    key={row.spec}
                    className="align-top transition-colors hover:bg-[#F8FAF9]/70"
                  >
                    <td className="px-5 py-4 font-semibold text-ugle-slate">
                      {row.spec}
                    </td>
                    <td className="px-5 py-4 leading-relaxed text-ugle-gray">
                      {row.detail}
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

export function MethodologyEconomicsSection({
  annualPrice = "$225",
}: {
  annualPrice?: string;
}) {
  return (
    <section className="w-full border-t border-ugle-light/60 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Benchmark Methodology &amp; Zero-Metering Economics
            </div>
            <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
              Transparent Testing—and Why Local Speed Changes Your Budget
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ugle-gray">
              <p>
                Every benchmark on this page reflects real-world local execution
                on Ugle.ai v1.0.1 using Whisper Large v3 Turbo and Metal GPU
                BGE-M3 without cloud acceleration or proxy pre-processing.
                Because all compute runs on hardware your team already owns,
                scaling from 50 hours to 5,000 hours of footage adds zero
                overage fees.
              </p>
              <p>
                Compare Ugle.ai&apos;s {annualPrice}/user/yr flat license (0%
                metering, 2 personal machines) against{" "}
                <Link
                  href="/compare"
                  className="font-semibold text-[#5DA233] hover:underline"
                >
                  cloud-metered transcription and MAM tools
                </Link>
                , or{" "}
                <Link
                  href="/calculator"
                  className="font-semibold text-[#5DA233] hover:underline"
                >
                  model your team&apos;s exact annual savings
                </Link>
                .
              </p>
            </div>
          </div>

          {/* Teaser visual: Cost at 500 Hours/Year */}
          <div className="lg:col-span-6">
            <figure className="rounded-2xl border border-ugle-light/60 bg-[#F8FAF9] p-6 shadow-sm md:p-7">
              <figcaption className="flex items-center justify-between gap-2 border-b border-ugle-light/60 pb-4">
                <div>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
                    Budget comparison
                  </div>
                  <h3 className="mt-1 text-base font-bold text-ugle-slate md:text-lg">
                    Cost at 500 Hours/Year
                  </h3>
                </div>
                <TrendingUp
                  className="size-5 text-ugle-gray"
                  aria-hidden="true"
                />
              </figcaption>

              <div className="mt-6 space-y-5">
                <div>
                  <div className="mb-1.5 flex items-baseline justify-between text-xs">
                    <span className="font-bold text-ugle-slate">
                      Ugle.ai v1.0.1 (0% metering)
                    </span>
                    <span className="font-mono font-extrabold text-[#5DA233]">
                      {annualPrice}/user/yr flat
                    </span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full border border-ugle-light/70 bg-white">
                    <div className="h-full w-[18%] rounded-full bg-[#75C043]" />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-baseline justify-between text-xs">
                    <span className="font-semibold text-ugle-gray">
                      Cloud-metered tools (per-hour / overages)
                    </span>
                    <span className="font-mono font-bold text-ugle-slate">
                      Steep rising curve
                    </span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full border border-ugle-light/70 bg-white">
                    <div className="h-full w-[88%] rounded-full bg-gradient-to-r from-amber-400 to-rose-500" />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-ugle-light/60 pt-5">
                <Link
                  href="/calculator"
                  className="rounded-lg bg-ugle-slate px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#222]"
                >
                  Model Your Savings
                </Link>
                <Link
                  href="/compare"
                  className="rounded-lg border border-ugle-light bg-white px-4 py-2.5 text-xs font-bold text-ugle-slate transition-colors hover:bg-gray-50"
                >
                  Compare Cloud Tools
                </Link>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BenchmarksBottomCta() {
  return (
    <section className="w-full border-t border-ugle-light/60 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-3xl bg-ugle-slate px-8 py-12 text-center text-white shadow-lg md:px-14 md:py-16">
          <h2 className="mx-auto mb-4 max-w-3xl text-3xl font-extrabold tracking-tight md:text-5xl">
            Benchmark Ugle.ai on Your Own Footage Today
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/75 md:text-xl">
            Download the ~192 MB installer, point it at a real project drive,
            and search your first clip in ~30 seconds—free for 15 days with zero
            metering.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/download"
              className="w-full rounded-xl bg-ugle-green px-8 py-4 text-base font-bold text-white shadow-md transition-colors hover:bg-[#86d950] sm:w-auto"
            >
              Download Free 15-Day Trial
            </Link>
            <Link
              href="/pricing"
              className="w-full rounded-xl border border-white/20 bg-white/10 px-8 py-4 text-base font-bold text-white transition-colors hover:bg-white/15 sm:w-auto"
            >
              View Flat Pricing
            </Link>
          </div>
          <p className="mt-6 text-xs text-white/60 sm:text-sm">
            No credit card &middot; No account &middot; 2 personal machines
            &middot; Free Education/Non-Commercial tier &middot; Dodo Payments
          </p>
        </div>
      </div>
    </section>
  );
}
