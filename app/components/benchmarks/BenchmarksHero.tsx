"use client";

import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

const KPIS = [
  {
    label: "M4 Pro Mac",
    value: "~22",
    unit: "hrs/hr",
    context: "Hours of footage indexed per hour of wall-clock time.",
  },
  {
    label: "Time to first search",
    value: "~30",
    unit: "s",
    context:
      "Smallest-to-largest auto-queue returns hits while larger files keep indexing.",
  },
  {
    label: "Hybrid search latency",
    value: "30",
    unit: "ms",
    context: "Lexical plus semantic query across the entire local index.",
  },
  {
    label: "Relevant recall",
    value: "99.4",
    unit: "%",
    context: "With 89% Top-1 best-match accuracy on internal eval sets.",
  },
];

const TRUST_POINTS = [
  "Ungated 15-day trial",
  "No credit card or account required",
  "~192 MB installer (macOS 13.4+ / Windows 10 64-bit+)",
  "Read-only index retained after trial",
];

export default function BenchmarksHero() {
  const reduceMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.08,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.55,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section className="relative w-full overflow-hidden border-b border-ugle-light/60 bg-linear-to-b from-white to-[#F8FAF9]">
      <div className="mx-auto max-w-7xl px-6 pb-14 pt-12 md:pb-20 md:pt-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="mb-7 flex flex-wrap items-center justify-center gap-3"
          >
            <span className="whitespace-nowrap font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5DA233] sm:text-[11px] sm:tracking-[0.16em]">
              Performance Benchmarks
            </span>
            <span
              className="h-3 w-px bg-ugle-light"
              aria-hidden="true"
            />
            <span className="shrink-0 rounded-full border border-ugle-light/70 bg-white px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ugle-gray shadow-xs">
              Ugle.ai v1.0.1
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="mx-auto max-w-4xl text-balance text-center text-[2.5rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-ugle-slate sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          >
            Index 100 Hours Overnight. Search Every Frame in 30ms.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mx-auto mt-6 max-w-2xl text-center text-base font-medium leading-relaxed text-ugle-gray sm:text-lg md:text-xl"
          >
            Verified local AI speed, retrieval accuracy, and transcription
            benchmarks on Apple Silicon and Windows—with zero cloud uploads,
            zero per-hour metering, and an AES-256 hardware-derived local index.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
          >
            <Link
              href="/download"
              className="flex items-center justify-center rounded-xl bg-ugle-green px-8 py-4 text-center text-base font-bold text-white shadow-lg transition-colors hover:bg-[#86d950] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugle-slate md:text-lg"
            >
              Download 15-Day Free Trial
            </Link>
            <Link
              href="/calculator"
              className="flex items-center justify-center rounded-xl border-2 border-ugle-light/60 bg-white px-8 py-4 text-center text-base font-bold text-ugle-slate transition-colors hover:border-black/10 hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ugle-slate md:text-lg"
            >
              Calculate Your Savings
            </Link>
          </motion.div>

          <motion.ul
            variants={itemVariants}
            className="mx-auto mt-7 flex w-fit flex-col items-start gap-x-6 gap-y-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center"
          >
            {TRUST_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2 text-[13px] leading-snug text-ugle-gray"
              >
                <Check
                  className="mt-0.5 size-3.5 shrink-0 text-[#5DA233]"
                  strokeWidth={3}
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </motion.ul>

          <motion.div variants={itemVariants} className="mt-12 md:mt-14">
            <div className="overflow-hidden rounded-2xl bg-[#1C1C1C] shadow-xl shadow-black/5">
              <div className="flex flex-col gap-2 border-b border-white/10 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between md:px-7">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                  Measured on local hardware
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#75C043]">
                  <ShieldCheck
                    className="size-3.5"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  100% On-Device · Zero Cloud Upload
                </span>
              </div>

              <dl className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
                {KPIS.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="bg-[#1C1C1C] px-5 py-6 md:px-7 md:py-7"
                  >
                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#75C043]">
                      {kpi.label}
                    </dt>
                    <dd className="mt-4 font-mono text-[2.5rem] font-extrabold leading-none tracking-[-0.04em] text-white md:text-[2.6rem]">
                      {kpi.value}
                      <span className="ml-1 text-base font-bold tracking-normal text-white/45">
                        {kpi.unit}
                      </span>
                    </dd>
                    <p className="mt-3 text-xs leading-relaxed text-white/55">
                      {kpi.context}
                    </p>
                  </div>
                ))}
              </dl>

              <div className="border-t border-white/10 px-5 py-3 md:px-7">
                <p className="text-[11px] leading-relaxed text-white/50">
                  v1.0.1 internal evaluation. Throughput varies with codec, drive
                  speed, and clip length.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
