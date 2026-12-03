import Link from "next/link";
import { ProductHuntRatingBadge } from "@/app/components/ProductHuntProof";
import ReviewCarousel from "@/app/components/homepage/ReviewCarousel";

const BENCHMARK_CARDS = [
  {
    label: "Live Demo Benchmark",
    value: "1h20m of footage indexed in ~4 min",
  },
  {
    label: "Base Mac mini Benchmark",
    value: "100 hours indexed in 6–8 hours overnight",
  },
  {
    label: "M4 Pro Mac Benchmark",
    value: "~22 hours of media indexed per hour",
  },
];

export default function BenchmarkSocialProof() {
  return (
    <section className="w-full bg-white border-t border-ugle-light/60 py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="font-mono text-xs tracking-[0.14em] uppercase text-[#5DA233] font-semibold mb-3">
            Built for Editors, Documentarians &amp; Post Teams
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-ugle-slate tracking-tight mb-4">
            Verified Performance on Real Workstations — Not Cloud Demos
          </h2>
          <p className="text-base md:text-lg text-ugle-gray mb-6">
            Featured on Product Hunt — Read editor feedback and launch notes on{" "}
            <a
              href="https://www.producthunt.com/products/ugle?launch=ugle"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#5DA233] font-semibold hover:underline"
            >
              UGLE.AI on Product Hunt
            </a>
            .
          </p>
          <div className="flex justify-center">
            <ProductHuntRatingBadge className="scale-90" />
          </div>
        </div>

        {/* Split layout: Left = Benchmark Proof Cards, Right = Autoplay Review Carousel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-8">
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {BENCHMARK_CARDS.map((card) => (
              <div
                key={card.label}
                className="bg-[#1C1C1C] text-white rounded-2xl p-6 shadow-sm flex-1 flex flex-col justify-center"
              >
                <div className="font-mono text-xs uppercase tracking-wider text-[#75C043] mb-1.5">
                  {card.label}
                </div>
                <div className="text-lg font-bold leading-snug">
                  {card.value}
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7">
            <ReviewCarousel />
          </div>
        </div>

        <p className="text-center text-sm text-ugle-gray max-w-3xl mx-auto">
          Every benchmark is measured locally on real Apple Silicon and Windows
          hardware — no fiber upload queues, no cloud transcoding bills. Review
          every release milestone in the{" "}
          <Link
            href="/changelog"
            className="text-[#5DA233] font-semibold hover:underline"
          >
            v1.0.1 Changelog
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
