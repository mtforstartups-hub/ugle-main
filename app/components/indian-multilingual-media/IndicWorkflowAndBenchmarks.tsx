import Link from "next/link";
import {
  CheckSquare,
  Clock,
  Cpu,
  Film,
  HardDrive,
  Keyboard,
  Play,
  Search,
  Zap,
} from "lucide-react";

const WORKFLOW_STEPS = [
  {
    step: "Step 01",
    title: "Start Searching in ~30 Seconds",
    description:
      "Drop an entire shoot folder or NAS volume into Ugle.ai. Its smallest-to-largest queue prioritizes shorter clips first so your first file is searchable in ~30 seconds while longer multi-hour interviews index in the background.",
    callout: "Smallest-to-largest auto-queue",
    icon: Clock,
  },
  {
    step: "Step 02",
    title: "Find the Exact Soundbite at 30ms",
    description:
      "Run hybrid keyword and semantic searches across terabytes of local footage with 99.4% recall and 89% Top-1 accuracy—even across Hinglish and regional scripts.",
    callout: "30ms hybrid · 99.4% recall",
    icon: Search,
  },
  {
    step: "Step 03",
    title: "Verify & Correct Without Leaving the Keyboard",
    description:
      "Spot uncertain words instantly with visual Confidence Bubbles and fix names, places, or brand terms on the fly using Cmd+Enter Edit-in-Place.",
    callout: "Confidence Bubbles + Cmd+Enter",
    icon: Keyboard,
  },
  {
    step: "Step 04",
    title: "Export Straight to Your NLE or Producer's Desk",
    description:
      "Assemble Multi-File Clip Lists and export directly to DaVinci Resolve EDL, Premiere Pro XML (with #/? special-character relinking support), Final Cut Pro FCPXML, Producer Approval CSV, or trimmed 200ms breath-pad MP3/MP4/ZIP review bundles for WhatsApp or email sign-off.",
    callout: "EDL / XML / FCPXML / CSV / MP4",
    icon: Film,
  },
];

const BENCHMARK_METRICS = [
  {
    metric: "~22 hrs/hr",
    label: "Apple M4 Pro Indexing Speed",
    detail: "Clear a full day's multi-cam shoot during a single lunch break",
    icon: Zap,
  },
  {
    metric: "100 hrs in 6–8h",
    label: "Base Mac mini Throughput",
    detail: "Index a full regional docuseries or campaign archive overnight",
    icon: Cpu,
  },
  {
    metric: "~30 seconds",
    label: "First-File Time-to-Search",
    detail: "Pull urgent news bites immediately while long reels process",
    icon: HardDrive,
  },
];

const HARDWARE_SPECS_ROWS = [
  {
    spec: "Apple M4 Pro Indexing Speed",
    metric: "~22 hrs of footage per hour",
    impact: "Clear a full day's multi-cam shoot during a single lunch break",
  },
  {
    spec: "Base Mac mini Throughput",
    metric: "100 hours indexed in 6–8 hours",
    impact:
      "Leave a full regional docuseries or campaign archive indexing overnight",
  },
  {
    spec: "First-File Time-to-Search",
    metric: "~30 seconds (smallest-to-largest queue)",
    impact:
      "News desks can pull urgent bites immediately while long reels process",
  },
  {
    spec: "Hybrid Search Latency & Accuracy",
    metric: "30ms latency · 99.4% recall · 89% Top-1",
    impact: "Instant retrieval across multi-terabyte regional archives",
  },
  {
    spec: "App & Indic Pack Footprint",
    metric: "~192 MB base app + optional 701 MB Indic-Transcribe Flex",
    impact:
      "Fast download even on constrained office or location connections",
  },
  {
    spec: "Supported Operating Systems",
    metric: "macOS 13.4+ & Windows 10 64-bit+",
    impact: "Works across mixed Mac/PC Indian post-production facilities",
  },
];

export function IndicWorkflowSection() {
  return (
    <section
      id="indian-post-workflows"
      className="w-full bg-[#1C1C1C] py-16 text-white md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#75C043]">
            Built for Indian Newsroom, OTT &amp; Agency Post-Production
            Workflows
          </div>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-white md:text-[2.5rem]">
            From Raw Camera Cards to NLE Timelines Without Touching the Cloud
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/75">
            Indian post-production runs on tight turnarounds where producers,
            assistant editors, and lead cutters need soundbites
            immediately&mdash;not after an overnight upload. Ugle.ai fits
            directly into existing edit bays.{" "}
            <Link
              href="/integrations"
              className="font-semibold text-[#9BE26B] underline decoration-[#75C043]/60 underline-offset-2 hover:text-white"
            >
              Explore Multi-File Clip Lists, Confidence Bubbles, and
              Resolve/Premiere/FCPX exports
            </Link>
            .
          </p>
        </div>

        {/* 4-Step Horizontal Workflow Strip */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#75C043]">
                      {item.step}
                    </span>
                    <Icon
                      className="size-4 text-[#75C043]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-3 text-lg font-extrabold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#75C043]/35 bg-[#75C043]/10 px-3 py-2 font-mono text-[11px] font-semibold text-[#9BE26B]">
                  <CheckSquare
                    className="size-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item.callout}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Demo Video Placeholder */}
        <figure className="mt-10 overflow-hidden rounded-2xl border border-white/15 bg-[#141414] shadow-xl md:mt-12">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3.5">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#75C043]">
              Workflow Demo Video Placeholder
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/60">
              Hinglish &amp; Regional Archive &rarr; 30ms Search &rarr; Resolve
              / Premiere Export
            </span>
          </div>
          <div className="flex aspect-video w-full flex-col items-center justify-center bg-linear-to-br from-[#1C1C1C] via-[#141414] to-[#1A2615] px-6 text-center">
            <div className="flex size-16 items-center justify-center rounded-full border-2 border-[#75C043] bg-[#75C043]/15 text-[#9BE26B] shadow-lg">
              <Play className="ml-0.5 size-7" aria-hidden="true" />
            </div>
            <p className="mt-4 text-base font-bold text-white md:text-lg">
              Indic-Transcribe Flex Walkthrough Video (Placeholder)
            </p>
            <p className="mt-1.5 max-w-lg text-xs leading-relaxed text-white/65 md:text-sm">
              Drop in your recorded Hindi / Tamil / Telugu offline indexing,
              Confidence Bubbles, and NLE export demo video here.
            </p>
          </div>
        </figure>
      </div>
    </section>
  );
}

export function IndicBenchmarksSection() {
  return (
    <section id="studio-hardware" className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            Local Processing Speed on Standard Studio Hardware
          </div>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
            Index 100 Hours Overnight on a Base Mac Mini&mdash;No Cloud GPU
            Bills
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ugle-gray">
            You do not need a server room or cloud credits to index massive
            multilingual libraries. Ugle.ai runs natively on Apple Silicon and
            Windows 10 64-bit+ workstations already sitting in your edit bays.
          </p>
        </div>

        {/* 3-Metric Benchmark Bar */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-3">
          {BENCHMARK_METRICS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-2xl border border-ugle-light/70 bg-[#F8FAF9] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#5DA233]">
                    {item.label}
                  </span>
                  <Icon
                    className="size-4 text-[#5DA233]"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-3 text-3xl font-extrabold tracking-tight text-ugle-slate md:text-4xl">
                  {item.metric}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ugle-gray">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* Hardware Specs Table */}
        <div className="mt-10 overflow-x-auto rounded-2xl border border-ugle-light/70 bg-white shadow-sm md:mt-12">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-ugle-light bg-[#F8FAF9]">
                <th
                  scope="col"
                  className="w-[28%] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                >
                  Benchmark / Spec
                </th>
                <th
                  scope="col"
                  className="w-[32%] bg-[#F0F9EA]/80 px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#3F6D22]"
                >
                  Verified Metric
                </th>
                <th
                  scope="col"
                  className="w-[40%] px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ugle-slate"
                >
                  Practical Studio Impact
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ugle-light/60 text-sm">
              {HARDWARE_SPECS_ROWS.map((row) => (
                <tr
                  key={row.spec}
                  className="transition-colors hover:bg-[#F8FAF9]/60"
                >
                  <th
                    scope="row"
                    className="px-5 py-4 align-top font-bold text-ugle-slate"
                  >
                    {row.spec}
                  </th>
                  <td className="bg-[#F0F9EA]/45 px-5 py-4 align-top font-semibold text-ugle-slate">
                    {row.metric}
                  </td>
                  <td className="px-5 py-4 align-top text-ugle-gray">
                    {row.impact}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
