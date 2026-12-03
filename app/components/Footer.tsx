import Link from "next/link";
import Image from "next/image";
import FooterNewsletter from "./forms/FooterNewsletter";
import RegionSwitcher from "./RegionSwitcher";
import FooterCookieButton from "./cookie/FooterCookieButton";

export default function Footer() {
  return (
    <footer className="bg-[#1C1C1C] text-white pt-10 md:pt-16 overflow-hidden border-t border-ugle-slate/20 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 mb-4 md:mb-6 relative">
          <div className="md:col-span-6 lg:col-span-5 flex flex-col">
            <Image
              src="/Ugle Logo White.png"
              alt="Ugle Logo"
              width={110}
              height={40}
            />
            {/* <Logo dark /> */}
            <p className="mt-6 text-gray-400 font-medium leading-relaxed mb-8">
              The local-first search application for media professionals. Find
              the soundbite. Pull the clip. Hit the deadline.
            </p>
            <div className="w-full flex flex-col relative min-h-24">
              <label className="block font-mono text-xs text-[#75C043] mb-3 tracking-widest uppercase font-semibold">
                Become an Ugler Now
              </label>
              <FooterNewsletter />
            </div>
          </div>

          <div className="md:col-span-6 lg:col-start-8 lg:col-span-5 flex flex-col justify-between mt-4 md:mt-0">
            <div className="grid grid-cols-2 gap-6 sm:gap-8">
              <div className="flex flex-col gap-4 text-sm font-semibold text-gray-400">
                <Link
                  href="/how-it-works"
                  className="hover:text-white transition-colors"
                >
                  How it works
                </Link>
                <Link
                  href="/use-cases"
                  className="hover:text-white transition-colors"
                >
                  Use cases
                </Link>
                <Link
                  href="/pricing"
                  className="hover:text-white transition-colors"
                >
                  Pricing
                </Link>
                <Link
                  href="/request-demo"
                  className="hover:text-white transition-colors"
                >
                  Request Demo
                </Link>
                <Link
                  href="/download"
                  className="hover:text-white transition-colors text-[#75C043]"
                >
                  Request Trial
                </Link>
              </div>

              <div className="flex flex-col gap-4 text-sm font-semibold text-gray-400">
                <Link
                  href="/security"
                  className="hover:text-white transition-colors"
                >
                  Security
                </Link>
                <Link
                  href="/changelog"
                  className="hover:text-white transition-colors"
                >
                  Changelog
                </Link>
                <Link
                  href="/blog"
                  className="hover:text-white transition-colors"
                >
                  Blog
                </Link>
                <Link
                  href="/answers"
                  className="hover:text-white transition-colors"
                >
                  Answers
                </Link>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </div>
            </div>

            <div className="mt-8 relative z-10">
              <a
                href="https://www.producthunt.com/products/ugle?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-ugle"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block transition-opacity hover:opacity-90"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1278604&theme=neutral&t=1793338510612"
                  alt="Ugle - Search across local audio/video archives by meaning, locally | Product Hunt"
                  style={{ width: "250px", height: "54px" }}
                  width="250"
                  height="54"
                  loading="lazy"
                  decoding="async"
                />
              </a>

              <div className="mt-5 flex items-center gap-3">
                {[
                  {
                    href: "https://www.instagram.com/getugle",
                    label: "Ugle on Instagram",
                    icon: (
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                    ),
                  },
                  {
                    href: "https://www.linkedin.com/company/get-ugle",
                    label: "Ugle on LinkedIn",
                    icon: (
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect width="4" height="12" x="2" y="9" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    ),
                  },
                  {
                    href: "https://www.facebook.com/p/Ugle-61592685365816/",
                    label: "Ugle on Facebook",
                    icon: (
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      </svg>
                    ),
                  },
                  {
                    href: "https://twitter.com/get_ugle",
                    label: "Ugle on X (Twitter)",
                    icon: (
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    ),
                  },
                  {
                    href: "https://www.producthunt.com/products/ugle",
                    label: "Ugle on Product Hunt",
                    icon: (
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M13.604 8.4h-3.405V12h3.405c.995 0 1.801-.806 1.801-1.8 0-.995-.806-1.8-1.801-1.8zM12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm1.604 14.4h-3.405V18H7.801V6h5.803c2.319 0 4.2 1.881 4.2 4.2s-1.881 4.2-4.2 4.2z" />
                      </svg>
                    ),
                  },
                ].map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-lg border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:border-[#75C043]/60 hover:bg-white/10 flex items-center justify-center transition-colors"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 right-0 z-0 pointer-events-none group">
            <Image
              src="/Ugle Mark White.png"
              alt="Ugle Mark"
              width={80}
              height={80}
            />
          </div>
        </div>

        <div className="py-3 md:py-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap gap-4 items-center">
            <Link
              href="/privacy-policy"
              className="text-gray-400 hover:text-white transition-colors font-mono text-xs"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-gray-400 hover:text-white transition-colors font-mono text-xs"
            >
              Terms of Service
            </Link>
            <Link
              href="/eula"
              className="text-gray-400 hover:text-white transition-colors font-mono text-xs"
            >
              EULA
            </Link>
            <FooterCookieButton />
          </div>
          <div className="text-gray-400 font-mono text-xs text-center sm:text-left">
            © 2026 Ugle. All rights reserved.
          </div>

          <RegionSwitcher />
        </div>
      </div>
    </footer>
  );
}
