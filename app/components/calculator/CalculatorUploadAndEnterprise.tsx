import Link from "next/link";
import {
  Check,
  Clock,
  CloudUpload,
  Cpu,
  GraduationCap,
  HardDrive,
  Keyboard,
  Lock,
  Search,
  Zap,
} from "lucide-react";

const UPLOAD_POINTS = [
  {
    title: "First File Searchable in ~30 Seconds",
    body: "Ugle.ai's smallest-to-largest queue prioritizes short clips first so editors start pulling soundbites immediately while multi-hour interviews process in the background.",
    icon: Clock,
  },
  {
    title: "Predictable Local Throughput",
    body: "Process ~22 hours of footage per hour on an Apple M4 Pro, or index a 100-hour archive in 6–8 hours overnight on a Base Mac mini.",
    icon: Cpu,
  },
  {
    title: "30ms Hybrid Search Recall",
    body: "Once indexed, search across your entire local archive in 30ms with 99.4% recall and 89% Top-1 accuracy—even with Wi-Fi completely turned off.",
    icon: Search,
  },
];

export function CalculatorUploadWaitSection() {
  return (
    <section
      id="upload-wait-time"
      className="w-full bg-[#1C1C1C] py-16 text-white md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#75C043]">
              The Hidden TCO Line Item &middot; Studio Upload Wait Time
            </div>
            <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-white md:text-[2.5rem]">
              Metered Invoices Are Only Half the Cost. Waiting on Uploads Kills
              Edit Velocity.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/75">
              Uploading 100 to 1,000 hours of video proxies to cloud
              servers&mdash;especially on asymmetric studio broadband or
              location hotel Wi-Fi&mdash;burns billable assistant-editor hours
              before a single word is searchable. Ugle.ai indexes directly from
              local SSDs, RAID arrays, or external hard drives:
            </p>

            <ul className="mt-6 space-y-4">
              {UPLOAD_POINTS.map((pt) => {
                const Icon = pt.icon;
                return (
                  <li key={pt.title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-[#75C043]/40 bg-[#75C043]/15 text-[#9BE26B]">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-white">
                        {pt.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/70">
                        {pt.body}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right Split Visual: Broadband Upload Progress Bar vs. Local 30-Second Queue */}
          <div className="lg:col-span-6">
            <figure className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl">
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#75C043]">
                  Broadband Upload vs. Local 30s Queue
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/60">
                  100-Hour Shoot Ingest
                </span>
              </figcaption>

              {/* Cloud Upload Progress Box */}
              <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-4">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-bold text-amber-300">
                    <CloudUpload className="size-3.5" aria-hidden="true" />
                    Cloud Broadband Upload (50 Mbps)
                  </span>
                  <span className="font-bold text-amber-200">
                    ~20.5 hrs wait
                  </span>
                </div>
                <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full w-[18%] rounded-full bg-linear-to-r from-amber-500 to-orange-400"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-white/65">
                  <span>Uploading 450 GB proxies...</span>
                  <span className="text-amber-300">Search locked</span>
                </div>
              </div>

              {/* Local 30-Second Queue Box */}
              <div className="rounded-xl border-2 border-[#75C043] bg-[#141414] p-4">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#9BE26B]">
                    <HardDrive className="size-3.5" aria-hidden="true" />
                    Ugle.ai Local Queue (0s Upload)
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#75C043]">
                    <Zap className="size-3" aria-hidden="true" />
                    ~30s to First Search
                  </span>
                </div>

                <div className="mt-3 space-y-2 font-mono text-[11px]">
                  <div className="flex items-center justify-between rounded-lg border border-[#75C043]/30 bg-[#75C043]/10 px-3 py-2 text-white">
                    <span className="inline-flex items-center gap-2">
                      <Check
                        className="size-3.5 text-[#75C043]"
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                      Clip_01_ShortByte.mov (2m)
                    </span>
                    <span className="font-bold text-[#9BE26B]">
                      Searchable @ 30s
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white/80">
                    <span>Interview_CamA_04.mov (45m)</span>
                    <span className="text-[#75C043]">Indexing @ ~22x</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white/60">
                    <span>Full_Archive_Drive (100h)</span>
                    <span>6–8h overnight (Mac mini)</span>
                  </div>
                </div>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CalculatorEnterpriseSection() {
  return (
    <section id="enterprise-qa" className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            Enterprise Rollout, Precision Review &amp; Zero-Risk Trial
          </div>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
            Built to Pass Both Post-Production QA and Studio IT Audits
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-12 lg:grid-cols-3">
          {/* Card 1 */}
          <div className="flex flex-col justify-between rounded-2xl border border-ugle-light/70 bg-[#F8FAF9] p-6">
            <div>
              <span className="inline-flex size-10 items-center justify-center rounded-xl border border-[#75C043]/40 bg-[#F0F9EA] text-[#4F7F2F]">
                <Keyboard className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-extrabold text-ugle-slate">
                Faster Transcript Verification
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ugle-gray">
                Spot uncertain words instantly via{" "}
                <strong className="text-ugle-slate">Confidence Bubbles</strong>{" "}
                and fix names or terminology in place with{" "}
                <strong className="text-ugle-slate">
                  Cmd+Enter Edit-in-Place
                </strong>
                , then export{" "}
                <strong className="text-ugle-slate">
                  Multi-File Clip Lists
                </strong>{" "}
                to DaVinci Resolve EDL, Premiere Pro XML (with #/? relinking),
                Final Cut Pro FCPXML, Producer Approval CSV, or 200ms breath-pad
                MP3/MP4/ZIP.
              </p>
            </div>
            <Link
              href="/integrations"
              className="mt-5 inline-flex text-xs font-bold text-[#4F7F2F] underline decoration-[#75C043]/60 underline-offset-2 hover:text-[#3A6120]"
            >
              Explore 30ms hybrid search, Confidence Bubbles, and
              Resolve/Premiere/FCPX exports
            </Link>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col justify-between rounded-2xl border border-ugle-light/70 bg-[#F8FAF9] p-6">
            <div>
              <span className="inline-flex size-10 items-center justify-center rounded-xl border border-[#75C043]/40 bg-[#F0F9EA] text-[#4F7F2F]">
                <Lock className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-extrabold text-ugle-slate">
                Zero-Telemetry Local Security
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ugle-gray">
                Every transcript and search index lives locally inside an{" "}
                <strong className="text-ugle-slate">
                  AES-256 hardware-derived index
                </strong>{" "}
                with <strong className="text-ugle-slate">zero telemetry</strong>
                . Studio IT teams can deploy silently across macOS 13.4+ and
                Windows 10 64-bit+ fleets using{" "}
                <strong className="text-ugle-slate">Jamf PKG</strong> and{" "}
                <strong className="text-ugle-slate">Windows MSI</strong>{" "}
                installers.
              </p>
            </div>
            <Link
              href="/security"
              className="mt-5 inline-flex text-xs font-bold text-[#4F7F2F] underline decoration-[#75C043]/60 underline-offset-2 hover:text-[#3A6120]"
            >
              Inspect AES-256 hardware-derived indexing, zero telemetry, and
              Jamf PKG / Windows MSI
            </Link>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col justify-between rounded-2xl border border-ugle-light/70 bg-[#F8FAF9] p-6">
            <div>
              <span className="inline-flex size-10 items-center justify-center rounded-xl border border-[#75C043]/40 bg-[#F0F9EA] text-[#4F7F2F]">
                <GraduationCap className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-extrabold text-ugle-slate">
                Free Education Tier &amp; Ungated Trial
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ugle-gray">
                Education &amp; Non-Commercial users get Ugle.ai{" "}
                <strong className="text-ugle-slate">100% free</strong>.
                Commercial teams can benchmark their own footage with an{" "}
                <strong className="text-ugle-slate">
                  ungated 15-day trial
                </strong>{" "}
                (no credit card, no account required; read-only index retained
                after the trial).
              </p>
            </div>
            <Link
              href="/use-cases/indian-multilingual-media"
              className="mt-5 inline-flex text-xs font-bold text-[#4F7F2F] underline decoration-[#75C043]/60 underline-offset-2 hover:text-[#3A6120]"
            >
              See how Indian newsrooms &amp; OTT teams search 9 Indic scripts
              offline
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
