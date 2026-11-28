import Link from "next/link";

const TABLE_3_ROWS = [
  {
    capability: "Global Language Accuracy",
    spec: "90–95% transcription accuracy across 99+ languages",
    benefit:
      "Reliable searchable transcripts without per-minute cloud transcription fees",
  },
  {
    capability: "Indic Language Expansion",
    spec: "701 MB 9-language Indic-Transcribe Flex pack",
    benefit:
      "Purpose-built accuracy for Indian regional and multilingual shoots",
  },
  {
    capability: "Visual Quality Signals",
    spec: "Green / Orange / Red Confidence Bubbles",
    benefit:
      "Instantly audit low-confidence words without listening to the entire take",
  },
  {
    capability: "Rapid Transcript Cleanup",
    spec: "Cmd+Enter Edit-in-Place & Replace All",
    benefit:
      "Fix brand names, technical terms, and speaker phrasing in seconds",
  },
];

function ConfidenceTranscriptVisual() {
  return (
    <figure className="rounded-2xl border border-ugle-light/60 bg-white p-5 shadow-sm md:p-7">
      <figcaption className="border-b border-ugle-light/60 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
            Transcript audit UI
          </div>
          <span className="rounded-full border border-[#75C043]/30 bg-[#F0F9EA] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#4F7F2F]">
            99+ Languages + 701 MB Indic-Transcribe Flex Pack
          </span>
        </div>
        <h3 className="mt-1.5 text-base font-bold text-ugle-slate md:text-lg">
          Confidence Bubbles &amp; Cmd+Enter Edit-in-Place
        </h3>
      </figcaption>

      <div className="mt-6 rounded-xl border border-ugle-light/70 bg-[#F8FAF9] p-5">
        <div className="mb-3 flex flex-wrap items-center gap-3 text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-ugle-slate">
            <span className="size-2 rounded-full bg-[#5DA233]" />
            High confidence
          </span>
          <span className="inline-flex items-center gap-1.5 text-ugle-slate">
            <span className="size-2 rounded-full bg-amber-500" />
            Medium confidence
          </span>
          <span className="inline-flex items-center gap-1.5 text-ugle-slate">
            <span className="size-2 rounded-full bg-rose-500" />
            Low confidence
          </span>
        </div>

        <p className="text-sm leading-loose text-ugle-slate md:text-[15px]">
          &ldquo;We scheduled the shoot near{" "}
          <span className="border-b-2 border-[#5DA233] pb-0.5 font-medium">
            Nariman Point
          </span>{" "}
          before the{" "}
          <span className="border-b-2 border-amber-500 bg-amber-50 px-1 py-0.5 font-medium">
            monsoon briefing
          </span>{" "}
          started, and{" "}
          <span className="relative inline-block">
            <span className="border-b-2 border-rose-500 bg-rose-50 px-1 py-0.5 font-semibold text-rose-900">
              Brihanmumbai
            </span>
            <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-md bg-ugle-slate px-2.5 py-1 font-mono text-[10px] font-semibold text-white shadow-sm sm:ml-2">
              Cmd+Enter to Edit-in-Place
            </span>
          </span>{" "}
          officials confirmed the location.&rdquo;
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-ugle-light/60 pt-3 text-xs text-ugle-gray">
          <span>
            Updates live local database instantly — no drive re-indexing.
          </span>
          <span className="rounded border border-ugle-light bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-ugle-slate">
            Replace All
          </span>
        </div>
      </div>
    </figure>
  );
}

export default function MultilingualSection() {
  return (
    <section className="w-full border-t border-ugle-light/60 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Multilingual &amp; Indic Transcription Accuracy
            </div>
            <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
              90–95% Accuracy Across 99+ Languages—Plus Dedicated Indic Support
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ugle-gray">
              <p>
                Global documentary crews, newsrooms, and Indian production
                houses routinely cut footage where speakers switch languages
                mid-sentence. Ugle.ai v1.0.1 achieves 90–95% transcription
                accuracy across 99+ languages out of the box using local Whisper
                Large v3 Turbo models.
              </p>
              <p>
                For regional and multilingual Indian productions, Ugle.ai
                includes an optional 701 MB 9-language Indic-Transcribe Flex
                pack built specifically for high-accuracy regional workflows
                (see{" "}
                <Link
                  href="/use-cases/indian-multilingual-media"
                  className="font-semibold text-[#5DA233] hover:underline"
                >
                  full regional workflow details
                </Link>
                ). When transcripts need polish before client delivery or NLE
                export, editors get visual Green/Orange/Red Confidence Bubbles
                to spot uncertain words at a glance, Cmd+Enter Edit-in-Place for
                rapid keyboard corrections, and Replace All to fix recurring
                proper nouns across an entire transcript in one action.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <ConfidenceTranscriptVisual />
          </div>
        </div>

        {/* Table 3 */}
        <div className="mt-14 md:mt-16">
          <div className="mb-4">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Table 3
            </div>
            <h3 className="mt-1 text-xl font-bold text-ugle-slate md:text-2xl">
              Transcription Accuracy &amp; Verification Tools
            </h3>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-ugle-light/60 bg-white shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ugle-light/60 bg-[#F8FAF9]">
                  <th className="w-1/4 px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    Capability
                  </th>
                  <th className="w-1/3 px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    v1.0.1 Specification
                  </th>
                  <th className="px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    Production Benefit
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ugle-light/50 text-sm">
                {TABLE_3_ROWS.map((row) => (
                  <tr
                    key={row.capability}
                    className="align-top transition-colors hover:bg-[#F8FAF9]/70"
                  >
                    <td className="px-5 py-4 font-semibold text-ugle-slate">
                      {row.capability}
                    </td>
                    <td className="px-5 py-4 font-mono text-[13px] font-bold text-ugle-slate">
                      {row.spec}
                    </td>
                    <td className="px-5 py-4 leading-relaxed text-ugle-gray">
                      {row.benefit}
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
