import Link from "next/link";
import { AlertTriangle, CloudUpload, Gauge, HardDrive, Zap } from "lucide-react";

const CLOUD_TRADEOFF_ROWS = [
  {
    criteria: "Annual Cost & Caps",
    cloud: "$288/yr (30h/mo) to ~$948/seat/yr, or $15/hr PAYG",
    ugle: "$225/user/yr flat ($300/yr std, 15% loyalty renewal, 0% metering)",
  },
  {
    criteria: "Ingest Latency",
    cloud: "Must upload video/proxies over internet before search unlocks",
    ugle: "First file searchable in ~30s locally (~22 hrs/hr on M4 Pro)",
  },
  {
    criteria: "Pre-Release Privacy",
    cloud: "Media leaves local drives to third-party cloud servers",
    ugle: "AES-256 hardware-derived local index · Zero telemetry",
  },
  {
    criteria: "Regional / Indic Support",
    cloud: "Varies by cloud tier and per-minute billing",
    ugle: "99+ languages + 701 MB 9-language Indic-Transcribe Flex pack",
  },
];

export default function CompareCloudSection() {
  return (
    <section
      id="vs-cloud-transcription"
      className="w-full border-y border-ugle-light/60 bg-[#F8FAF9] py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            Ugle.ai vs. Cloud Transcription &amp; Text-Based Editors
          </div>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
            Zero Upload Wait and Zero Metering vs. Descript, Trint, Reduct.video
            &amp; Simon Says
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-ugle-gray">
            <p>
              Cloud platforms like{" "}
              <a
                href="https://www.descript.com/pricing"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ugle-slate underline decoration-ugle-light underline-offset-2 hover:text-[#5DA233]"
              >
                Descript
              </a>{" "}
              ($288/yr Creator, 30h/mo cap),{" "}
              <a
                href="https://sonix.ai/resources/trint-pricing/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ugle-slate underline decoration-ugle-light underline-offset-2 hover:text-[#5DA233]"
              >
                Trint
              </a>{" "}
              (~$948/seat/yr Pro),{" "}
              <a
                href="https://reduct.video/blog/video-to-text-transcription-services/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ugle-slate underline decoration-ugle-light underline-offset-2 hover:text-[#5DA233]"
              >
                Reduct.video
              </a>{" "}
              ($480/yr Pro, 300h cap), and{" "}
              <a
                href="https://www.simonsaysai.com/pricing"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ugle-slate underline decoration-ugle-light underline-offset-2 hover:text-[#5DA233]"
              >
                Simon Says
              </a>{" "}
              ($15/hr PAYG / $396/yr Pro) were built around uploading proxies to
              remote servers. That creates two recurring friction points for
              busy production teams: bandwidth bottlenecks on multi-camera
              shoots and strict hourly ceilings that punish documentary or
              long-form archives.
            </p>
            <p>
              Ugle.ai v1.0.1 runs Whisper Large v3 Turbo and Metal GPU BGE-M3
              (60.2 texts/s) directly on your workstation—indexing ~22 hrs/hr on
              an M4 Pro Mac or 100 hours in 6–8 hours on a Base Mac mini, with
              the first file searchable in ~30s via smallest-to-largest
              auto-queue (see full speed data in our{" "}
              <Link
                href="/benchmarks"
                className="font-semibold text-[#4F7F2F] underline decoration-[#75C043]/60 underline-offset-2 hover:text-[#3A6120]"
              >
                performance benchmarks
              </Link>
              ). You get 90–95% transcription accuracy across 99+ languages plus
              the 701 MB 9-language{" "}
              <Link
                href="/use-cases/indian-multilingual-media"
                className="font-semibold text-[#4F7F2F] underline decoration-[#75C043]/60 underline-offset-2 hover:text-[#3A6120]"
              >
                Indic-Transcribe Flex pack
              </Link>
              , Green/Orange/Red Confidence Bubbles, Cmd+Enter Edit-in-Place,
              Replace All, and 4 Suggested Search chips—all at $225/user/yr flat
              with 0% metering.
            </p>
          </div>
        </div>

        {/* 2-Column Visual Callout: Hidden Cloud Friction vs. Local Velocity */}
        <figure className="mt-10 rounded-2xl border border-ugle-light/70 bg-white p-6 shadow-sm md:mt-12 md:p-8">
          <figcaption className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-ugle-light/60 pb-4">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Hidden Cloud Friction vs. Local Velocity
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ugle-gray">
              Metered Cloud Caps vs. Unlimited Local Indexing
            </span>
          </figcaption>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Left: Cloud Meter Wall */}
            <div className="flex flex-col justify-between rounded-2xl border border-amber-200/80 bg-amber-50/40 p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-amber-800">
                    <CloudUpload className="size-4" aria-hidden="true" />
                    Cloud Transcription Platforms
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-amber-900">
                    <AlertTriangle className="size-3" aria-hidden="true" />
                    Cap Hit
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-extrabold text-ugle-slate">
                  Metered Ceilings &amp; Upload Bottlenecks
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ugle-gray">
                  Multi-cam documentary shoots and back-catalog drives slam into
                  monthly quotas, forcing overage fees or tier upgrades.
                </p>

                {/* Meter Gauge hitting 30h/mo / 300h Cap Wall */}
                <div className="mt-5 rounded-xl border border-amber-200/90 bg-white p-4">
                  <div className="flex items-center justify-between font-mono text-[11px] font-semibold">
                    <span className="flex items-center gap-1.5 text-ugle-slate">
                      <Gauge
                        className="size-3.5 text-amber-600"
                        aria-hidden="true"
                      />
                      Monthly / Annual Quota
                    </span>
                    <span className="font-bold text-red-600">
                      30h/mo &middot; 300h Cap Wall
                    </span>
                  </div>
                  <div className="relative mt-3 h-4 w-full overflow-hidden rounded-full bg-amber-100">
                    <div
                      className="h-full w-[94%] rounded-full bg-linear-to-r from-amber-400 via-orange-500 to-red-500"
                      aria-hidden="true"
                    />
                    <div
                      className="absolute inset-y-0 right-1.5 w-1 bg-red-800"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-ugle-gray">
                    <span>0 hrs</span>
                    <span>Upload queue + proxy wait</span>
                    <span className="font-bold text-red-700">
                      $15/hr PAYG / Overage
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Ugle.ai Unlimited Local Velocity */}
            <div className="flex flex-col justify-between rounded-2xl border-2 border-[#75C043] bg-[#1C1C1C] p-6 text-white shadow-md">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#75C043]">
                    <HardDrive className="size-4" aria-hidden="true" />
                    Ugle.ai v1.0.1 Local Engine
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#75C043]/40 bg-[#75C043]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#9BE26B]">
                    <Zap className="size-3" aria-hidden="true" />
                    0% Metering
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-extrabold text-white">
                  Unlimited Local Drive Indexing
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                  Whisper Large v3 Turbo + Metal GPU BGE-M3 index straight off
                  local drives with zero uploads and zero hourly caps.
                </p>

                {/* Unlimited Local Indexing Bar */}
                <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between font-mono text-[11px] font-semibold">
                    <span className="text-white/90">Local Throughput</span>
                    <span className="font-bold text-[#75C043]">
                      ~22 hrs/hr &middot; 0% Metering
                    </span>
                  </div>
                  <div className="mt-3 h-4 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full w-full rounded-full bg-linear-to-r from-[#5DA233] to-[#75C043]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-white/70">
                    <span>First file searchable in ~30s</span>
                    <span className="font-bold text-[#9BE26B]">
                      $225/user/yr Flat &middot; Unlimited Hours
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </figure>

        {/* Table 2: Cloud Transcription Trade-Offs vs. Ugle.ai v1.0.1 */}
        <div className="mt-12 md:mt-14">
          <div className="mb-4">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Table 2
            </div>
            <h3 className="mt-1 text-xl font-bold text-ugle-slate md:text-2xl">
              Cloud Transcription Trade-Offs vs. Ugle.ai v1.0.1
            </h3>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-ugle-light/70 bg-white shadow-sm">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ugle-light bg-[#F8FAF9]">
                  <th
                    scope="col"
                    className="w-[24%] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                  >
                    Evaluation Criteria
                  </th>
                  <th
                    scope="col"
                    className="w-[38%] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                  >
                    Cloud Tools (Descript, Trint, Reduct, Simon Says)
                  </th>
                  <th
                    scope="col"
                    className="w-[38%] bg-[#F0F9EA]/80 px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#3F6D22]"
                  >
                    Ugle.ai v1.0.1
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ugle-light/60 text-sm">
                {CLOUD_TRADEOFF_ROWS.map((row) => (
                  <tr
                    key={row.criteria}
                    className="transition-colors hover:bg-[#F8FAF9]/60"
                  >
                    <th
                      scope="row"
                      className="px-5 py-4 align-top font-bold text-ugle-slate"
                    >
                      {row.criteria}
                    </th>
                    <td className="px-5 py-4 align-top text-ugle-gray">
                      {row.cloud}
                    </td>
                    <td className="bg-[#F0F9EA]/45 px-5 py-4 align-top font-semibold text-ugle-slate">
                      {row.ugle}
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
