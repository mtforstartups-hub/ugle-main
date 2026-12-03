import Link from "next/link";
import { Cpu, Film, Lock, Search } from "lucide-react";

const TABLE_2_ROWS = [
  {
    metric: "Hybrid Query Latency",
    benchmark: "30ms",
    tech: "Local lexical + semantic vector index",
    meaning:
      "Instant search-as-you-type across massive multi-project drives",
  },
  {
    metric: "Relevant Recall",
    benchmark: "99.4%",
    tech: "Hybrid keyword + BGE-M3 embeddings",
    meaning: "Virtually zero missed soundbites, even on paraphrased queries",
  },
  {
    metric: "Top-1 Best Match",
    benchmark: "89%",
    tech: "Semantic re-ranking",
    meaning:
      "The exact clip you need lands at position #1 nearly 9 out of 10 times",
  },
  {
    metric: "Embedding Throughput",
    benchmark: "60.2 texts/s",
    tech: "Metal GPU BGE-M3",
    meaning: "Rapid semantic indexing alongside local speech recognition",
  },
  {
    metric: "Speech Engine",
    benchmark: "Local on-device inference",
    tech: "Whisper Large v3 Turbo",
    meaning: "High-speed local transcription with zero cloud API metering",
  },
];

const SUGGESTED_CHIPS = [
  "contract dispute",
  "budget approval",
  "timeline delay",
  "witness quote",
];

function HybridArchitectureVisual() {
  return (
    <figure className="rounded-2xl border border-ugle-light/60 bg-white p-5 shadow-sm md:p-7">
      <figcaption className="border-b border-ugle-light/60 pb-4">
        <div className="flex items-center justify-between gap-3">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            Hybrid retrieval architecture
          </div>
          <span className="shrink-0 rounded-full border border-ugle-light/70 bg-[#F8FAF9] px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-ugle-gray">
            100% Local
          </span>
        </div>
        <h3 className="mt-1.5 text-base font-bold text-ugle-slate md:text-lg">
          On-device indexing pipeline &amp; 30ms live query
        </h3>
      </figcaption>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
        {/* Left: Raw media + Whisper Large v3 Turbo + Metal GPU BGE-M3 -> Encrypted local index */}
        <div className="space-y-3 md:col-span-5">
          <div className="flex items-center gap-3 rounded-xl border border-ugle-light/70 bg-[#F8FAF9] px-4 py-3">
            <Film className="size-4 shrink-0 text-ugle-gray" aria-hidden="true" />
            <div>
              <div className="text-xs font-bold text-ugle-slate">Raw media</div>
              <div className="text-[11px] text-ugle-gray">
                Local drives &amp; camera cards
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-ugle-light/70 bg-[#F8FAF9] px-4 py-3">
            <Cpu className="size-4 shrink-0 text-[#5DA233]" aria-hidden="true" />
            <div>
              <div className="text-xs font-bold text-ugle-slate">
                Whisper Large v3 Turbo + Metal GPU BGE-M3
              </div>
              <div className="font-mono text-[11px] font-semibold text-[#5DA233]">
                60.2 texts/s
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-[#75C043]/30 bg-[#F0F9EA] px-4 py-3">
            <Lock className="size-4 shrink-0 text-[#5DA233]" aria-hidden="true" />
            <div>
              <div className="text-xs font-bold text-ugle-slate">
                Encrypted local index
              </div>
              <div className="text-[11px] text-ugle-gray">
                AES-256 hardware-derived key
              </div>
            </div>
          </div>
        </div>

        {/* Right: Live search bar UI mockup */}
        <div className="rounded-xl border border-ugle-light/70 bg-[#F8FAF9] p-4 md:col-span-7">
          {/* Search bar + 30ms badge */}
          <div className="flex items-center justify-between gap-2 rounded-lg border border-ugle-light bg-white px-3.5 py-2.5 shadow-2xs">
            <div className="flex items-center gap-2 text-xs text-ugle-slate">
              <Search
                className="size-3.5 shrink-0 text-[#5DA233]"
                aria-hidden="true"
              />
              <span className="font-medium">
                &ldquo;when they disagreed on the budget&rdquo;
              </span>
            </div>
            <span className="shrink-0 rounded-full bg-[#EDF6E5] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#4F7F2F]">
              30ms
            </span>
          </div>

          {/* 4 Suggested Search chips */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {SUGGESTED_CHIPS.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-ugle-light bg-white px-2.5 py-1 text-[11px] font-medium text-ugle-gray"
              >
                {chip}
              </span>
            ))}
          </div>

          {/* Ranked result card */}
          <div className="mt-3.5 rounded-lg border border-[#75C043]/35 bg-white p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ugle-light/50 pb-2">
              <span className="font-mono text-[11px] font-bold text-ugle-slate">
                #1 &middot; Interview_CamA_04.mov (00:14:22)
              </span>
              <div className="flex items-center gap-1.5">
                <span className="rounded bg-[#F0F9EA] px-2 py-0.5 font-mono text-[10px] font-bold text-[#4F7F2F]">
                  99.4% Relevant Recall
                </span>
                <span className="rounded bg-ugle-slate px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                  89% Top-1 Best Match
                </span>
              </div>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-ugle-gray">
              &ldquo;…we couldn&apos;t sign off on the Q3 numbers until the
              production cap was revised…&rdquo;
            </p>
          </div>
        </div>
      </div>
    </figure>
  );
}

export default function SearchAccuracySection() {
  return (
    <section className="w-full bg-[#F8FAF9] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Hybrid Search Latency &amp; Retrieval Accuracy
            </div>
            <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
              30ms Hybrid Search with 99.4% Relevant Recall
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ugle-gray">
              <p>
                Keyword-only transcript search breaks down the moment an editor
                forgets the exact word a subject used—or searches for a concept,
                emotion, or topic discussed indirectly. Ugle.ai v1.0.1 pairs
                exact lexical matching with on-device semantic embeddings
                powered by BGE-M3 running on Metal GPU at 60.2 texts/s.
              </p>
              <p>
                Across internal evaluation sets, Ugle.ai delivers 99.4% relevant
                recall and 89% Top-1 best-match accuracy while returning results
                in 30ms. Editors can jump straight to the right soundbite using
                4 Suggested Search chips generated from project context, then
                export directly into their NLE—explore the{" "}
                <Link
                  href="/integrations"
                  className="font-semibold text-[#5DA233] hover:underline"
                >
                  full export pipeline
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <HybridArchitectureVisual />
          </div>
        </div>

        {/* Table 2 */}
        <div className="mt-14 md:mt-16">
          <div className="mb-4">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Table 2
            </div>
            <h3 className="mt-1 text-xl font-bold text-ugle-slate md:text-2xl">
              Search Engine Architecture &amp; Retrieval Benchmarks
            </h3>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-ugle-light/60 bg-white shadow-sm">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ugle-light/60 bg-[#F8FAF9]">
                  <th className="w-1/5 px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    Metric
                  </th>
                  <th className="w-1/5 px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    Ugle.ai v1.0.1 Benchmark
                  </th>
                  <th className="w-1/4 px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    Underlying Technology
                  </th>
                  <th className="px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    What It Means for Editors
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ugle-light/50 text-sm">
                {TABLE_2_ROWS.map((row) => (
                  <tr
                    key={row.metric}
                    className="align-top transition-colors hover:bg-[#F8FAF9]/70"
                  >
                    <td className="px-5 py-4 font-semibold text-ugle-slate">
                      {row.metric}
                    </td>
                    <td className="px-5 py-4 font-mono text-[13px] font-bold text-ugle-slate">
                      {row.benchmark}
                    </td>
                    <td className="px-5 py-4 text-ugle-gray">{row.tech}</td>
                    <td className="px-5 py-4 leading-relaxed text-ugle-gray">
                      {row.meaning}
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
