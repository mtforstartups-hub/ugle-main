import { CheckSquare, ChevronDown, Film } from "lucide-react";

const NLE_MATRIX_ROWS = [
  {
    nle: "DaVinci Resolve",
    format: "EDL",
    detail: "Multi-File Clip List export with exact source timecodes",
    useCase:
      "Documentary stringouts, selects reels, and color/conform handoffs",
  },
  {
    nle: "Adobe Premiere Pro",
    format: "XML",
    detail: "Multi-File Clip List with #/? filename relinking",
    useCase:
      "Agency edits, multi-cam interviews, and complex folder hierarchies",
  },
  {
    nle: "Final Cut Pro",
    format: "FCPXML",
    detail: "Native Multi-File Clip List sequence export",
    useCase:
      "High-velocity YouTube, commercial, and Apple Silicon post workflows",
  },
];

const DELIVERABLE_ROWS = [
  {
    category: "Story & Editorial Sign-Off",
    formats: "Producer Approval CSV",
    polish: "Structured rows with clip references, text, and timecodes",
    recipient: "Producers, showrunners, legal reviewers",
  },
  {
    category: "Standalone Review Clips",
    formats: "MP3, MP4, ZIP",
    polish:
      "Automatic 200ms breath pad prevents clipped words and harsh cuts",
    recipient: "Clients, podcast producers, social editors",
  },
  {
    category: "Captions & Subtitles",
    formats: "SRT, VTT",
    polish:
      "Time-aligned caption files ready for YouTube, broadcast, and web players",
    recipient: "Distribution teams, localization vendors",
  },
  {
    category: "Paper Edits & Documentation",
    formats: "TXT, Markdown",
    polish: "Clean plain-text and structured Markdown transcripts",
    recipient: "Writers, journalists, researchers, AI note workflows",
  },
];

const SAMPLE_CLIPS = [
  { file: "CamA_01.mov", tc: "00:04:12", quote: "budget approval..." },
  { file: "CamB_03.mov", tc: "00:18:45", quote: "timeline shift..." },
  { file: "Audio_09.wav", tc: "00:31:02", quote: "final sign-off..." },
  { file: "CamA_07.mov", tc: "00:44:19", quote: "launch window..." },
];

const WAVEFORM_BARS = [
  18, 22, 16, 20, 48, 76, 92, 68, 84, 96, 72, 64, 88, 54, 78, 44, 20, 16, 24,
  18,
];

function NleExportVisual() {
  return (
    <figure className="rounded-2xl border border-ugle-light/60 bg-white p-5 shadow-sm md:p-7">
      <figcaption className="border-b border-ugle-light/60 pb-4">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
          3-step timeline handoff
        </div>
        <h3 className="mt-1.5 text-base font-bold text-ugle-slate md:text-lg">
          Multi-File Clip List &rarr; One-Click NLE Timeline
        </h3>
      </figcaption>

      <div className="mt-5 space-y-4">
        {/* Step 1: Multi-File Clip List */}
        <div className="rounded-xl border border-ugle-light/70 bg-[#F8FAF9] p-4">
          <div className="mb-2.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ugle-slate">
            1. Multi-File Clip List (4 checked soundbites)
          </div>
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {SAMPLE_CLIPS.map((clip) => (
              <div
                key={clip.file}
                className="flex items-center gap-2 rounded-lg border border-ugle-light bg-white px-2.5 py-2 text-xs"
              >
                <CheckSquare
                  className="size-3.5 shrink-0 text-[#5DA233]"
                  aria-hidden="true"
                />
                <span className="truncate font-mono text-[11px] font-semibold text-ugle-slate">
                  {clip.file}
                </span>
                <span className="ml-auto font-mono text-[10px] text-ugle-gray">
                  {clip.tc}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Step 2: Export Dropdown */}
        <div className="rounded-xl border border-ugle-light/70 bg-[#F8FAF9] p-4">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-ugle-slate">
              2. One-Click Export Format
            </span>
            <ChevronDown
              className="size-4 text-ugle-gray"
              aria-hidden="true"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-lg border border-[#75C043]/40 bg-[#F0F9EA] px-3 py-1.5 font-mono text-[11px] font-bold text-[#4F7F2F]">
              DaVinci Resolve (EDL)
            </span>
            <span className="rounded-lg border border-ugle-light bg-white px-3 py-1.5 font-mono text-[11px] font-bold text-ugle-slate">
              Premiere Pro (XML — #/? Relink)
            </span>
            <span className="rounded-lg border border-ugle-light bg-white px-3 py-1.5 font-mono text-[11px] font-bold text-ugle-slate">
              Final Cut Pro (FCPXML)
            </span>
          </div>
        </div>

        {/* Step 3: NLE Timeline Tracks */}
        <div className="rounded-xl bg-[#1C1C1C] p-4 text-white">
          <div className="mb-2.5 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#75C043]">
            <Film className="size-3.5" aria-hidden="true" />
            3. Populated NLE Timeline Sequence
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {SAMPLE_CLIPS.map((clip, i) => (
              <div
                key={clip.file}
                className="rounded border border-[#75C043]/40 bg-[#75C043]/20 px-2 py-2 font-mono text-[10px] text-white"
              >
                Clip {i + 1}
              </div>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}

function BreathPadVisual() {
  return (
    <figure className="rounded-2xl border border-ugle-light/60 bg-white p-5 shadow-sm md:p-7">
      <figcaption className="border-b border-ugle-light/60 pb-4">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
          200ms breath pad waveform
        </div>
        <h3 className="mt-1.5 text-base font-bold text-ugle-slate md:text-lg">
          Natural Breath Room — Zero Clipped Syllables
        </h3>
      </figcaption>

      <div className="mt-6 rounded-xl border border-ugle-light/70 bg-[#F8FAF9] p-4 md:p-5">
        {/* Waveform bar visualization */}
        <div className="flex h-24 items-center gap-1 rounded-lg border border-ugle-light bg-white px-3 py-3">
          {WAVEFORM_BARS.map((height, idx) => {
            const isPad = idx < 4 || idx >= 16;
            return (
              <div
                key={idx}
                className={`flex-1 rounded-full ${
                  isPad ? "bg-[#75C043]" : "bg-sky-500"
                }`}
                style={{ height: `${height}%` }}
              />
            );
          })}
        </div>

        {/* Pad Labels */}
        <div className="mt-3 grid grid-cols-3 gap-2 text-center font-mono text-[10px]">
          <div className="rounded-md border border-[#75C043]/40 bg-[#F0F9EA] px-2 py-1.5 font-bold text-[#4F7F2F]">
            +200ms Lead-In
          </div>
          <div className="rounded-md border border-sky-200 bg-sky-50 px-2 py-1.5 font-bold text-sky-800">
            Spoken Soundbite
          </div>
          <div className="rounded-md border border-[#75C043]/40 bg-[#F0F9EA] px-2 py-1.5 font-bold text-[#4F7F2F]">
            +200ms Tail-Out
          </div>
        </div>

        {/* File-type pills */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-ugle-light/60 pt-4">
          <span className="rounded-full border border-ugle-light bg-white px-3 py-1 font-mono text-[11px] font-semibold text-ugle-slate">
            MP3 / MP4 / ZIP
          </span>
          <span className="rounded-full border border-ugle-light bg-white px-3 py-1 font-mono text-[11px] font-semibold text-ugle-slate">
            CSV
          </span>
          <span className="rounded-full border border-ugle-light bg-white px-3 py-1 font-mono text-[11px] font-semibold text-ugle-slate">
            SRT / VTT / TXT / MD
          </span>
        </div>
      </div>
    </figure>
  );
}

export function NativeNleSection() {
  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Native NLE Timeline Exports
            </div>
            <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
              One Multi-File Clip List. Every Major NLE Timeline.
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ugle-gray">
              <p>
                Searching footage in a standalone tool only saves time if your
                selects land cleanly on your editing timeline. Ugle.ai v1.0.1
                lets editors and assistant editors assemble Multi-File Clip
                Lists across dozens of camera cards and interview days, then
                export timeline-ready sequences directly into DaVinci Resolve,
                Adobe Premiere Pro, and Final Cut Pro.
              </p>
              <p>
                Every export preserves exact source file paths and timecode
                ranges so you never manually scrub through hours of dailies
                again. For Premiere Pro editors working with real-world camera
                folders or client-named files containing special characters,
                Ugle.ai includes dedicated #/? filename relinking in its XML
                export—preventing broken media links on import.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <NleExportVisual />
          </div>
        </div>

        {/* Native NLE Export Matrix */}
        <div className="mt-14 md:mt-16">
          <div className="mb-4">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Table 1
            </div>
            <h3 className="mt-1 text-xl font-bold text-ugle-slate md:text-2xl">
              Native NLE Export Matrix (Ugle.ai v1.0.1)
            </h3>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-ugle-light/60 bg-white shadow-sm">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ugle-light/60 bg-[#F8FAF9]">
                  <th className="w-1/5 px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    Target NLE
                  </th>
                  <th className="w-1/6 px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    Export Format
                  </th>
                  <th className="w-1/3 px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    Key Technical Detail
                  </th>
                  <th className="px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    Ideal Editorial Use Case
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ugle-light/50 text-sm">
                {NLE_MATRIX_ROWS.map((row) => (
                  <tr
                    key={row.nle}
                    className="align-top transition-colors hover:bg-[#F8FAF9]/70"
                  >
                    <td className="px-5 py-4 font-semibold text-ugle-slate">
                      {row.nle}
                    </td>
                    <td className="px-5 py-4 font-mono text-[13px] font-bold text-ugle-slate">
                      {row.format}
                    </td>
                    <td className="px-5 py-4 text-ugle-gray">{row.detail}</td>
                    <td className="px-5 py-4 leading-relaxed text-ugle-gray">
                      {row.useCase}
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

export function ProducerExportsSection() {
  return (
    <section className="w-full border-t border-ugle-light/60 bg-[#F8FAF9] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Producer Approvals, Breath-Padded Clips &amp; Transcripts
            </div>
            <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-ugle-slate md:text-[2.5rem]">
              Deliver Review-Ready Clips and Transcripts to Non-Editors
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ugle-gray">
              <p>
                Producers, directors, researchers, and clients rarely want to
                open an NLE just to approve soundbites. Ugle.ai v1.0.1 bridges
                the gap between editorial and story teams with non-NLE
                deliverables ready for immediate review, sign-off, and
                publishing.
              </p>
              <p>
                Export a structured Producer Approval CSV to circulate
                timecoded selects in spreadsheets, or render standalone MP3, MP4,
                or bundled ZIP clip packages featuring an automatic 200ms breath
                pad so dialogue cuts never clip the first or last syllable. When
                you need subtitles, show notes, or archival documentation,
                export clean SRT, VTT, TXT, or Markdown transcripts in one
                click.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <BreathPadVisual />
          </div>
        </div>

        {/* Producer, Media & Transcript Export Formats */}
        <div className="mt-14 md:mt-16">
          <div className="mb-4">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5DA233]">
              Table 2
            </div>
            <h3 className="mt-1 text-xl font-bold text-ugle-slate md:text-2xl">
              Producer, Media &amp; Transcript Export Formats
            </h3>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-ugle-light/60 bg-white shadow-sm">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ugle-light/60 bg-[#F8FAF9]">
                  <th className="w-1/5 px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    Deliverable Category
                  </th>
                  <th className="w-1/5 px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    Supported Formats
                  </th>
                  <th className="w-1/3 px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    Built-In Polish &amp; Advantage
                  </th>
                  <th className="px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray">
                    Primary Recipient
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ugle-light/50 text-sm">
                {DELIVERABLE_ROWS.map((row) => (
                  <tr
                    key={row.category}
                    className="align-top transition-colors hover:bg-[#F8FAF9]/70"
                  >
                    <td className="px-5 py-4 font-semibold text-ugle-slate">
                      {row.category}
                    </td>
                    <td className="px-5 py-4 font-mono text-[13px] font-bold text-ugle-slate">
                      {row.formats}
                    </td>
                    <td className="px-5 py-4 text-ugle-gray">{row.polish}</td>
                    <td className="px-5 py-4 leading-relaxed text-ugle-gray">
                      {row.recipient}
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
