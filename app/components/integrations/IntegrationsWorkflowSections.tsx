import Link from "next/link";
import { ArrowRight, Laptop, Monitor, ShieldCheck } from "lucide-react";

const TOOLKIT_ROWS = [
  {
    feature: "4 Suggested Search Chips",
    howItWorks:
      "Context-aware quick-query chips surfaced in the search workspace",
    timeSaved: "Jump into key themes without guessing exact keywords",
  },
  {
    feature: "Green / Orange / Red Confidence Bubbles",
    howItWorks: "Color-coded word-level confidence indicators",
    timeSaved:
      "Audit only uncertain words instead of proof-listening every minute",
  },
  {
    feature: "Cmd+Enter Edit-in-Place",
    howItWorks: "Instant keyboard-driven inline transcript editing",
    timeSaved:
      "Fix typos directly in context without opening external editors",
  },
  {
    feature: "Replace All",
    howItWorks: "Bulk find-and-replace across the transcript",
    timeSaved: "Correct proper nouns, product names, and acronyms once",
  },
];

function getPlatformRows(annualPrice: string) {
  return [
    {
      dimension: "Desktop OS Support",
      spec: "macOS 13.4+ and Windows 10 64-bit+",
    },
    {
      dimension: "Installer Footprint",
      spec: "~192 MB native package",
    },
    {
      dimension: "Enterprise Fleet Deployment",
      spec: "Jamf PKG (macOS) and Windows MSI (Windows)",
    },
    {
      dimension: "Data Residency & Privacy",
      spec: "100% local index · AES-256 hardware-derived encryption · Zero telemetry",
    },
    {
      dimension: "Machine Licensing",
      spec: `2 personal machines per seat · ${annualPrice}/user/yr flat (0% metering) · Free Education/Non-Commercial`,
    },
  ];
}

const SUGGESTED_CHIPS = [
  "quarterly review",
  "client feedback",
  "location permit",
  "soundbite",
];

function TranscriptPaneVisual() {
  return (
    <figure className="rounded-2xl border border-ugle-light/60 bg-white p-5 shadow-sm md:p-7">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-ugle-light/60 pb-4">
        <div>
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            Transcript workspace
          </div>
          <h3 className="mt-1 text-base font-bold text-ugle-slate md:text-lg">
            4 Suggested Search Chips &amp; Inline Verification
          </h3>
        </div>
        <span className="rounded border border-ugle-light bg-[#F8FAF9] px-2.5 py-1 font-mono text-[11px] font-semibold text-ugle-slate">
          Replace All
        </span>
      </figcaption>

      <div className="mt-5 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {SUGGESTED_CHIPS.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-ugle-light bg-[#F8FAF9] px-3 py-1 text-xs font-medium text-ugle-slate"
            >
              {chip}
            </span>
          ))}
        </div>

        <div className="rounded-xl border border-ugle-light/70 bg-[#F8FAF9] p-4">
          <p className="text-sm leading-loose text-ugle-slate md:text-[15px]">
            &ldquo;The{" "}
            <span className="border-b-2 border-[#5DA233] pb-0.5 font-medium">
              post-house
            </span>{" "}
            locked the{" "}
            <span className="border-b-2 border-amber-500 bg-amber-50 px-1 py-0.5 font-medium">
              color conform
            </span>{" "}
            for{" "}
            <span className="inline-flex flex-wrap items-center gap-1.5">
              <span className="border-b-2 border-rose-500 bg-rose-50 px-1 py-0.5 font-semibold text-rose-900">
                DaVinci Resolve
              </span>
              <span className="rounded-md bg-ugle-slate px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                Cmd+Enter Edit-in-Place
              </span>
            </span>{" "}
            before exporting the final selects.&rdquo;
          </p>
        </div>
      </div>
    </figure>
  );
}

function DeploymentVisual() {
  return (
    <figure className="rounded-2xl border border-ugle-light/60 bg-white p-5 shadow-sm md:p-7">
      <figcaption className="border-b border-ugle-light/60 pb-4">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
          Enterprise fleet deployment
        </div>
        <h3 className="mt-1.5 text-base font-bold text-ugle-slate md:text-lg">
          Native Mac &amp; Windows MDM Packages
        </h3>
      </figcaption>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-ugle-light/70 bg-[#F8FAF9] p-4">
          <div className="mb-2 flex items-center gap-2">
            <Laptop className="size-4 text-[#5DA233]" aria-hidden="true" />
            <span className="font-mono text-xs font-bold text-ugle-slate">
              macOS 13.4+ &middot; Jamf PKG
            </span>
          </div>
          <span className="inline-block rounded-full border border-[#75C043]/30 bg-[#F0F9EA] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#4F7F2F]">
            M4 Pro / Mac mini Ready
          </span>
        </div>

        <div className="rounded-xl border border-ugle-light/70 bg-[#F8FAF9] p-4">
          <div className="mb-2 flex items-center gap-2">
            <Monitor className="size-4 text-[#5DA233]" aria-hidden="true" />
            <span className="font-mono text-xs font-bold text-ugle-slate">
              Windows 10 64-bit+ &middot; Windows MSI
            </span>
          </div>
          <span className="inline-block rounded-full border border-ugle-light bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ugle-gray">
            Managed Workstation Ready
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#1C1C1C] px-4 py-3 text-center font-mono text-[11px] font-semibold text-white">
        <ShieldCheck
          className="size-4 shrink-0 text-[#75C043]"
          aria-hidden="true"
        />
        <span>
          ~192 MB Native Installer &middot; AES-256 Hardware-Derived Local Index
          &middot; Zero Telemetry.
        </span>
      </div>
    </figure>
  );
}

export function TranscriptPolishSection() {
  return (
    <section className="w-full border-t border-ugle-light/60 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              In-App Search &amp; Transcript Polish
            </div>
            <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
              Clean Up Transcripts in Seconds Before Hitting Export
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ugle-gray">
              <p>
                Garbage-in transcripts create extra cleanup inside your NLE.
                Ugle.ai v1.0.1 equips editors with fast, keyboard-first
                verification tools directly inside the local search
                workspace—powered by Whisper Large v3 Turbo (90–95%
                transcription accuracy across 99+ languages, plus the optional
                701 MB 9-language Indic-Transcribe Flex pack; see{" "}
                <Link
                  href="/use-cases/indian-multilingual-media"
                  className="font-semibold text-[#5DA233] hover:underline"
                >
                  Indian multilingual workflows
                </Link>
                ) and Metal GPU BGE-M3 hybrid search (30ms latency, 99.4%
                relevant recall, 89% Top-1 best match).
              </p>
              <p>
                Use 4 Suggested Search chips to surface thematic soundbites
                immediately, scan Green/Orange/Red Confidence Bubbles to spot
                uncertain words visually, press Cmd+Enter for Edit-in-Place
                fixes, and trigger Replace All to standardize recurring speaker
                names, brands, or technical jargon across your transcript before
                exporting SRT, VTT, or Producer Approval CSVs.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <TranscriptPaneVisual />
          </div>
        </div>

        {/* Pre-Export Discovery & Verification Toolkit */}
        <div className="mt-14 md:mt-16">
          <div className="mb-4">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Table 3
            </div>
            <h3 className="mt-1 text-xl font-bold text-ugle-slate md:text-2xl">
              Pre-Export Discovery &amp; Verification Toolkit
            </h3>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-ugle-light/60 bg-white shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ugle-light/60 bg-[#F8FAF9]">
                  <th className="w-1/4 px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    Feature
                  </th>
                  <th className="w-1/3 px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    How It Works in v1.0.1
                  </th>
                  <th className="px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    Time Saved Before Export
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ugle-light/50 text-sm">
                {TOOLKIT_ROWS.map((row) => (
                  <tr
                    key={row.feature}
                    className="align-top transition-colors hover:bg-[#F8FAF9]/70"
                  >
                    <td className="px-5 py-4 font-semibold text-ugle-slate">
                      {row.feature}
                    </td>
                    <td className="px-5 py-4 text-ugle-gray">
                      {row.howItWorks}
                    </td>
                    <td className="px-5 py-4 leading-relaxed text-ugle-gray">
                      {row.timeSaved}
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

export function PlatformSecuritySection({
  annualPrice = "$225",
  origAnnualPrice = "$300",
}: {
  annualPrice?: string;
  origAnnualPrice?: string;
}) {
  const rows = getPlatformRows(annualPrice);

  return (
    <section className="w-full border-t border-ugle-light/60 bg-[#F8FAF9] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              OS Compatibility, Security &amp; Enterprise IT Deployment
            </div>
            <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
              Fits Into Mac, Windows, and Air-Gapped Post-House IT Stacks
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ugle-gray">
              <p>
                Ugle.ai v1.0.1 integrates cleanly into both freelance editing
                suites and tightly managed studio networks. The native ~192 MB
                installer runs on macOS 13.4+ and Windows 10 64-bit+, with zero
                cloud dependencies and zero telemetry. Every local search index
                is encrypted with an AES-256 hardware-derived key so
                pre-release studio assets stay strictly on-premise (read full
                details on{" "}
                <Link
                  href="/security"
                  className="font-semibold text-[#5DA233] hover:underline"
                >
                  security architecture
                </Link>{" "}
                and track updates on the{" "}
                <Link
                  href="/changelog"
                  className="font-semibold text-[#5DA233] hover:underline"
                >
                  v1.0.1 changelog
                </Link>
                ).
              </p>
              <p>
                For post-production houses, broadcasters, and agencies managing
                multiple edit bays, Ugle.ai provides enterprise-ready Jamf PKG
                (macOS) and Windows MSI installers. Standard commercial licenses
                are {annualPrice}/user/yr flat ({origAnnualPrice}/yr standard,
                15% loyalty renewal, 0% metering, 2 personal machines via Dodo
                Payments), with a Free Education/Non-Commercial tier for schools
                and non-commercial labs.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <DeploymentVisual />
          </div>
        </div>

        {/* Platform, Security & IT Deployment Specifications */}
        <div className="mt-14 md:mt-16">
          <div className="mb-4">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Table 4
            </div>
            <h3 className="mt-1 text-xl font-bold text-ugle-slate md:text-2xl">
              Platform, Security &amp; IT Deployment Specifications
            </h3>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-ugle-light/60 bg-white shadow-sm">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ugle-light/60 bg-[#F8FAF9]">
                  <th className="w-1/3 px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    Integration Dimension
                  </th>
                  <th className="px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    Ugle.ai v1.0.1 Specification
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ugle-light/50 text-sm">
                {rows.map((row) => (
                  <tr
                    key={row.dimension}
                    className="align-top transition-colors hover:bg-[#F8FAF9]/70"
                  >
                    <td className="px-5 py-4 font-semibold text-ugle-slate">
                      {row.dimension}
                    </td>
                    <td className="px-5 py-4 leading-relaxed text-ugle-gray">
                      {row.spec}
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

export function LocalHandoffSection() {
  return (
    <section className="w-full border-t border-ugle-light/60 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            From Raw Drive to Timeline Without Cloud Round-Tripping
          </div>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
            Replace Slow Proxy Uploads With a 3-Step Local Handoff
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-ugle-gray">
            <p>
              Traditional cloud MAM and transcription workflows force your team
              to upload terabytes of footage, wait for remote processing, pay
              per-hour metering fees, and then re-download selects or proxies
              back into your NLE. With Ugle.ai v1.0.1, your smallest-to-largest
              auto-queue makes your first file searchable in ~30 seconds (~22
              hrs/hr on M4 Pro Mac; 100h in 6–8h on Base Mac mini), your
              searches run in 30ms, and your Multi-File Clip Lists drop straight
              into Resolve, Premiere, or Final Cut.
            </p>
            <p>
              See how this local pipeline stacks up against{" "}
              <Link
                href="/compare"
                className="font-semibold text-[#5DA233] hover:underline"
              >
                cloud-metered alternatives
              </Link>
              , or{" "}
              <Link
                href="/calculator"
                className="font-semibold text-[#5DA233] hover:underline"
              >
                estimate your annual studio savings
              </Link>
              .
            </p>
          </div>
        </div>

        {/* 3-Step Horizontal Workflow Ribbon */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-ugle-light/60 bg-[#F8FAF9] p-6">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#5DA233]">
                Step 1
              </span>
              <ArrowRight
                className="hidden size-4 text-ugle-gray md:block"
                aria-hidden="true"
              />
            </div>
            <h3 className="text-lg font-bold text-ugle-slate">
              Point at Local Drive
            </h3>
            <p className="mt-1.5 text-sm text-ugle-gray">
              First file searchable in ~30s
            </p>
          </div>

          <div className="rounded-2xl border border-ugle-light/60 bg-[#F8FAF9] p-6">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#5DA233]">
                Step 2
              </span>
              <ArrowRight
                className="hidden size-4 text-ugle-gray md:block"
                aria-hidden="true"
              />
            </div>
            <h3 className="text-lg font-bold text-ugle-slate">
              30ms Hybrid Search &amp; Multi-File Clip List
            </h3>
            <p className="mt-1.5 text-sm text-ugle-gray">
              99.4% Recall + Confidence Bubbles
            </p>
          </div>

          <div className="rounded-2xl border border-[#75C043]/40 bg-[#F0F9EA] p-6">
            <div className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-[#4F7F2F]">
              Step 3
            </div>
            <h3 className="text-lg font-bold text-ugle-slate">
              Export to NLE or Producer
            </h3>
            <p className="mt-1.5 text-sm text-ugle-gray">
              EDL / XML / FCPXML / CSV / 200ms Pad MP4
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function IntegrationsBottomCta({
  annualPrice = "$225",
}: {
  annualPrice?: string;
}) {
  return (
    <section className="w-full border-t border-ugle-light/60 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-3xl bg-ugle-slate px-8 py-12 text-center text-white shadow-lg md:px-14 md:py-16">
          <h2 className="mx-auto mb-4 max-w-3xl text-3xl font-extrabold tracking-tight md:text-5xl">
            Test Native EDL, XML &amp; FCPXML Exports on Your Next Edit
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-white/75 md:text-xl">
            Download Ugle.ai v1.0.1 (~192 MB), index a real project folder
            locally, and drop your first Multi-File Clip List into Resolve,
            Premiere, or Final Cut in minutes.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/download"
              className="w-full rounded-xl bg-ugle-green px-8 py-4 text-base font-bold text-white shadow-md transition-colors hover:bg-[#86d950] sm:w-auto"
            >
              Download 15-Day Free Trial
            </Link>
            <Link
              href="/pricing"
              className="w-full rounded-xl border border-white/20 bg-white/10 px-8 py-4 text-base font-bold text-white transition-colors hover:bg-white/15 sm:w-auto"
            >
              View Pricing
            </Link>
          </div>
          <p className="mt-6 text-xs text-white/60 sm:text-sm">
            Ungated 15-day trial &middot; No card, no account &middot; Read-only
            index retained &middot; {annualPrice}/user/yr flat (2 personal
            machines)
          </p>
        </div>
      </div>
    </section>
  );
}
