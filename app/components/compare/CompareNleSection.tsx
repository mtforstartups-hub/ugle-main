import Link from "next/link";
import {
  ArrowRight,
  CheckSquare,
  FileSpreadsheet,
  Film,
  HardDrive,
  Scissors,
  Search,
} from "lucide-react";

const INPUT_DRIVES = [
  { name: "Camera Drive A", detail: "Multi-cam interviews & dailies" },
  { name: "Archive RAID (6 mo ago)", detail: "Past season selects & B-roll" },
  { name: "Audio / Field Drive", detail: "Podcasts, lavs & wild tracks" },
  { name: "Studio NAS Mount", detail: "Shared unimported raw folders" },
];

const NLE_OUTPUTS = [
  {
    name: "DaVinci Resolve",
    format: "EDL",
    detail: "Multi-File Clip List with exact source timecodes",
    icon: Film,
  },
  {
    name: "Premiere Pro",
    format: "XML + #/? Relink",
    detail: "Special-character safe media relinking on import",
    icon: Scissors,
  },
  {
    name: "Final Cut Pro",
    format: "FCPXML",
    detail: "Native sequence export straight into your library",
    icon: Film,
  },
];

export default function CompareNleSection() {
  return (
    <section
      id="vs-built-in-nle"
      className="w-full bg-[#1C1C1C] py-16 text-white md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#75C043]">
            Ugle.ai vs. Built-In NLE Search (Premiere Pro &amp; DaVinci Resolve)
          </div>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-white md:text-[2.5rem]">
            Built to Supercharge Premiere Pro and DaVinci Resolve&mdash;Not
            Replace Them
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-white/75">
            <p>
              Modern NLEs like{" "}
              <a
                href="https://kreateflo.com/blog/adobe-premiere-pro-vs-capcut-2026-ai-feature-comparison-1"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-[#9BE26B]"
              >
                Premiere Pro
              </a>{" "}
              ($275.88/yr) and{" "}
              <a
                href="https://www.blackmagicdesign.com/in/products/davinciresolve/photo"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-[#9BE26B]"
              >
                DaVinci Resolve Studio 21
              </a>{" "}
              ($295 one-time) include useful built-in text search&mdash;but that
              search lives locked inside one open project file at a time. When a
              producer asks for a soundbite from six months ago, or when your
              assistant editor needs to search 100 hours across four camera
              drives before creating bins, opening heavyweight NLE projects
              slows everyone down.
            </p>
            <p>
              Ugle.ai v1.0.1 sits cleanly in front of your NLE as a dedicated
              local discovery layer. Search across entire archives in 30ms
              (99.4% relevant recall, 89% Top-1 best match), build a Multi-File
              Clip List, and export directly into DaVinci Resolve (EDL),
              Premiere Pro (XML with #/? relinking), or Final Cut Pro
              (FCPXML)&mdash;plus Producer Approval CSVs, 200ms breath pad
              MP3/MP4/ZIP clips, and SRT/VTT/TXT/Markdown transcripts. Explore
              every export workflow on our{" "}
              <Link
                href="/integrations"
                className="font-semibold text-[#9BE26B] underline decoration-[#75C043]/60 underline-offset-2 hover:text-white"
              >
                NLE &amp; producer integrations page
              </Link>
              .
            </p>
          </div>
        </div>

        {/* Companion Layer Architecture Graphic */}
        <figure className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg md:mt-12 md:p-8">
          <figcaption className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#75C043]">
              Companion Layer Architecture
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/60">
              Cross-Drive Discovery &rarr; Multi-File Clip Lists &rarr; Native
              NLE Timelines
            </span>
          </figcaption>

          <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
            {/* Stage 1: Multiple Hard Drives */}
            <div className="space-y-2.5 lg:col-span-4">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white/60">
                1. Multiple Local Drives &amp; Archives
              </div>
              {INPUT_DRIVES.map((drive) => (
                <div
                  key={drive.name}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-3"
                >
                  <HardDrive
                    className="mt-0.5 size-4 shrink-0 text-[#75C043]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white">
                      {drive.name}
                    </div>
                    <div className="text-[11px] text-white/65">
                      {drive.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Arrow 1 */}
            <div className="hidden justify-center lg:col-span-1 lg:flex">
              <ArrowRight
                className="size-5 text-[#75C043]"
                aria-hidden="true"
              />
            </div>

            {/* Stage 2: Ugle.ai v1.0.1 Companion Layer */}
            <div className="rounded-2xl border-2 border-[#75C043] bg-[#141414] p-6 text-white shadow-xl lg:col-span-3">
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#75C043]">
                <Search className="size-3.5" aria-hidden="true" />
                Companion Layer
              </div>
              <h3 className="mt-2 text-lg font-extrabold tracking-tight text-white">
                Ugle.ai v1.0.1
              </h3>
              <p className="mt-1 text-xs font-medium text-white/75">
                Cross-Project 30ms Hybrid Search
              </p>

              <div className="mt-4 space-y-2 border-t border-white/10 pt-4 font-mono text-[11px]">
                <div className="flex items-center justify-between text-white/85">
                  <span>Relevant Recall</span>
                  <span className="font-bold text-[#9BE26B]">99.4%</span>
                </div>
                <div className="flex items-center justify-between text-white/85">
                  <span>Top-1 Best Match</span>
                  <span className="font-bold text-[#9BE26B]">89%</span>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#75C043]/40 bg-[#75C043]/15 px-3 py-2 text-[11px] font-semibold text-[#9BE26B]">
                <CheckSquare className="size-3.5 shrink-0" aria-hidden="true" />
                <span>Multi-File Clip List Ready</span>
              </div>
            </div>

            {/* Arrow 2 */}
            <div className="hidden justify-center lg:col-span-1 lg:flex">
              <ArrowRight
                className="size-5 text-[#75C043]"
                aria-hidden="true"
              />
            </div>

            {/* Stage 3: Native NLE Outputs */}
            <div className="space-y-2.5 lg:col-span-3">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white/60">
                3. Direct NLE Timeline Exports
              </div>
              {NLE_OUTPUTS.map((nle) => {
                const Icon = nle.icon;
                return (
                  <div
                    key={nle.name}
                    className="rounded-xl border border-white/10 bg-white/5 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-xs font-bold text-white">
                        <Icon
                          className="size-3.5 shrink-0 text-[#75C043]"
                          aria-hidden="true"
                        />
                        {nle.name}
                      </span>
                      <span className="rounded-md border border-[#75C043]/40 bg-[#75C043]/15 px-2 py-0.5 font-mono text-[10px] font-bold text-[#9BE26B]">
                        {nle.format}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-snug text-white/65">
                      {nle.detail}
                    </p>
                  </div>
                );
              })}

              <div className="flex items-center gap-2 rounded-xl border border-dashed border-white/20 bg-white/5 px-3.5 py-2.5 text-[11px] font-medium text-white/75">
                <FileSpreadsheet
                  className="size-3.5 shrink-0 text-[#75C043]"
                  aria-hidden="true"
                />
                <span>
                  + Producer CSV, 200ms pad MP3/MP4/ZIP &amp; SRT/VTT/TXT/MD
                </span>
              </div>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
