import { Cloud, HardDrive, Lock, Search } from "lucide-react";

const THROUGHPUT_ROWS = [
  {
    workload: "Sustained high-speed ingest",
    hardware: "M4 Pro Mac (Apple Silicon)",
    result: "~22 hrs of footage / hr",
    impact:
      "Process a full week of interviews during a single lunch break.",
  },
  {
    workload: "Overnight archive indexing",
    hardware: "Base Mac mini",
    result: "100 hours in 6–8 hours",
    impact:
      "Point Ugle.ai at a 100h documentary drive overnight; edit at 9 AM.",
  },
  {
    workload: "Live demo benchmark",
    hardware: "1h 20m mixed footage",
    result: "~4 minutes total",
    impact:
      "Immediate turnaround for breaking news, agencies, and dailies.",
  },
  {
    workload: "First-file availability",
    hardware: "Smallest-to-largest auto-queue",
    result: "First file searchable in ~30s",
    impact:
      "Start pulling selects immediately without waiting for full-drive completion.",
  },
];

function IndexingTimeline() {
  return (
    <figure className="rounded-2xl border border-ugle-light/60 bg-white p-5 shadow-sm md:p-7">
      <figcaption className="border-b border-ugle-light/60 pb-4">
        <div className="flex items-center justify-between gap-3">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            Indexing timeline
          </div>
          <span className="shrink-0 rounded-full border border-ugle-light/70 bg-[#F8FAF9] px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-ugle-gray">
            Illustrative
          </span>
        </div>
        <h3 className="mt-1.5 text-base font-bold text-ugle-slate md:text-lg">
          Cloud upload-wait vs. local auto-queue
        </h3>
      </figcaption>

      <div className="mt-6 space-y-8">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Cloud className="size-4 text-ugle-gray" aria-hidden="true" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ugle-slate">
              Cloud MAM
            </span>
            <span className="text-xs text-ugle-gray">upload, then search</span>
          </div>
          <div className="relative flex h-11 items-center gap-2 overflow-hidden rounded-lg border border-ugle-light/70 bg-[#F8FAF9] px-3">
            <div
              className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(58,58,58,0.07)_0px,rgba(58,58,58,0.07)_1px,transparent_1px,transparent_8px)]"
              aria-hidden="true"
            />
            <Lock
              className="relative size-3.5 shrink-0 text-ugle-gray"
              aria-hidden="true"
            />
            <span className="relative text-[10px] font-semibold text-ugle-gray sm:text-xs">
              Uploading 100h proxies…
            </span>
            <span className="relative ml-auto hidden shrink-0 items-center gap-1.5 rounded-full border border-ugle-light bg-white px-2 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.08em] text-ugle-gray sm:inline-flex">
              <Lock className="size-2.5" aria-hidden="true" />
              Search locked
            </span>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-ugle-gray">
            Search stays locked until the full proxy upload completes — hours
            later.
          </p>
        </div>

        <div>
          <div className="mb-2 flex items-center gap-2">
            <HardDrive
              className="size-4 text-[#5DA233]"
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ugle-slate">
              Ugle.ai
            </span>
            <span className="text-xs text-ugle-gray">
              smallest-to-largest queue
            </span>
          </div>

          <div className="relative h-11 overflow-hidden rounded-lg border border-[#75C043]/30 bg-[#EDF6E5]">
            <div
              className="absolute inset-y-0 left-0 w-[42%] bg-[#75C043] sm:w-[34%]"
              aria-hidden="true"
            />
            <div
              className="absolute inset-y-0 left-[42%] right-0 bg-[repeating-linear-gradient(135deg,rgba(117,192,67,0.22)_0px,rgba(117,192,67,0.22)_1px,transparent_1px,transparent_8px)] sm:left-[34%]"
              aria-hidden="true"
            />
            <div
              className="absolute inset-y-0 left-[42%] w-0.5 -translate-x-1/2 bg-white sm:left-[34%]"
              aria-hidden="true"
            />
            <div className="absolute inset-0 flex items-center justify-between gap-3 px-3">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#1C1C1C]">
                <Search className="size-3.5" aria-hidden="true" />
                <span className="sm:hidden">Search open</span>
                <span className="hidden sm:inline">Search open ~30s</span>
              </span>
              <span className="hidden text-[10px] font-semibold text-[#4F7F2F] sm:block">
                Indexing continues
              </span>
            </div>
          </div>

          <dl className="mt-3 grid grid-cols-3 gap-3 border-t border-dashed border-ugle-light/80 pt-3">
            <div>
              <dt className="font-mono text-sm font-extrabold text-[#4F7F2F]">
                ~30s
              </dt>
              <dd className="mt-0.5 text-[10px] leading-snug text-ugle-gray">
                First file searchable
              </dd>
            </div>
            <div>
              <dt className="font-mono text-sm font-extrabold text-ugle-slate">
                ~4 min
              </dt>
              <dd className="mt-0.5 text-[10px] leading-snug text-ugle-gray">
                1h 20m demo done
              </dd>
            </div>
            <div>
              <dt className="font-mono text-sm font-extrabold text-ugle-slate">
                6–8h
              </dt>
              <dd className="mt-0.5 text-[10px] leading-snug text-ugle-gray">
                100h archive done
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <p className="mt-6 border-t border-ugle-light/60 pt-3 text-[10px] leading-relaxed text-ugle-gray">
        Timings are illustrative. Indexing continues in the background after
        the first file becomes searchable.
      </p>
    </figure>
  );
}

export default function IndexingSection() {
  return (
    <section
      id="indexing-throughput"
      className="w-full border-b border-ugle-light/60 bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-6">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Indexing throughput
            </div>
            <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
              Built for Multi-Terabyte Shoots, Ready to Search in 30 Seconds
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ugle-gray">
              <p>
                Cloud transcription and MAM platforms force post-production
                teams to wait hours for proxy uploads before a single word
                becomes searchable. Ugle.ai v1.0.1 eliminates upload
                bottlenecks by running Whisper Large v3 Turbo and Metal GPU
                BGE-M3 directly on your workstation.
              </p>
              <p>
                Instead of processing drives alphabetically and locking editors
                out until the entire ingest completes, Ugle.ai uses a
                smallest-to-largest auto-queue. Your shortest selects and B-roll
                clips finish first—making the first file searchable in{" "}
                <strong className="font-semibold text-ugle-slate">~30 seconds</strong>{" "}
                while longer multi-cam interviews continue indexing quietly in
                the background. On an M4 Pro Mac, Ugle.ai sustains{" "}
                <strong className="font-semibold text-ugle-slate">
                  ~22 hours of footage per hour
                </strong>{" "}
                of wall-clock time. On a Base Mac mini, a 100-hour documentary
                drive completes in{" "}
                <strong className="font-semibold text-ugle-slate">
                  6–8 hours
                </strong>{" "}
                overnight.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <IndexingTimeline />
          </div>
        </div>

        <div className="mt-14 md:mt-16">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
                Table 1
              </div>
              <h3 className="mt-1 text-xl font-bold text-ugle-slate md:text-2xl">
                Verified v1.0.1 local indexing throughput
              </h3>
            </div>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.1em] text-ugle-gray sm:inline">
              Apple Silicon · v1.0.1
            </span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-ugle-light/60 bg-white shadow-sm">
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[44rem] border-collapse text-left">
                <caption className="sr-only">
                  Verified Ugle.ai v1.0.1 local indexing throughput by workload
                  and hardware.
                </caption>
                <thead>
                  <tr className="border-b border-ugle-light/60 bg-[#F8FAF9]">
                    <th className="w-[24%] px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                      Benchmark workload
                    </th>
                    <th className="w-[23%] px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                      Hardware / pipeline
                    </th>
                    <th className="w-[23%] px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                      Measured result
                    </th>
                    <th className="px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                      Workflow impact
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ugle-light/50">
                  {THROUGHPUT_ROWS.map((row, index) => (
                    <tr
                      key={row.workload}
                      className="align-top transition-colors hover:bg-[#F8FAF9]/70"
                    >
                      <td
                        className={`border-l-2 px-5 py-4 text-sm font-semibold text-ugle-slate ${
                          index === THROUGHPUT_ROWS.length - 1
                            ? "border-[#75C043]"
                            : "border-transparent"
                        }`}
                      >
                        {row.workload}
                      </td>
                      <td className="px-5 py-4 text-sm text-ugle-gray">
                        {row.hardware}
                      </td>
                      <td className="px-5 py-4 font-mono text-[13px] font-bold text-ugle-slate">
                        {row.result}
                      </td>
                      <td className="px-5 py-4 text-sm leading-relaxed text-ugle-gray">
                        {row.impact}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="divide-y divide-ugle-light/50 md:hidden">
              {THROUGHPUT_ROWS.map((row) => (
                <div key={row.workload} className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="text-sm font-semibold text-ugle-slate">
                      {row.workload}
                    </h4>
                    <span className="shrink-0 text-right font-mono text-[11px] font-bold leading-snug text-[#4F7F2F]">
                      {row.result}
                    </span>
                  </div>
                  <dl className="mt-3 space-y-2">
                    <div className="flex gap-3">
                      <dt className="w-20 shrink-0 font-mono text-[9px] uppercase tracking-[0.1em] text-ugle-gray/80">
                        Hardware
                      </dt>
                      <dd className="text-xs leading-relaxed text-ugle-gray">
                        {row.hardware}
                      </dd>
                    </div>
                    <div className="flex gap-3">
                      <dt className="w-20 shrink-0 font-mono text-[9px] uppercase tracking-[0.1em] text-ugle-gray/80">
                        Impact
                      </dt>
                      <dd className="text-xs leading-relaxed text-ugle-gray">
                        {row.impact}
                      </dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
