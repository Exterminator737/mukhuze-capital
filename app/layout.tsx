import "./globals.css";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import Script from "next/script";
import CookieConsent from "@/components/cookie-consent";

export const metadata = {
  title: "Mukhuze Capital — Accounting Services",
  description:
    "Modern, professional accounting services: monthly accounting, payroll, tax submissions, financial statements, and company registrations.",
};

const inter = Inter({ subsets: ["latin"] });
const heading = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-heading",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} ${heading.variable} min-h-dvh bg-white text-slate-800 antialiased`}
      >
        <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-8">
              <Link href="/" className="font-semibold text-slate-900 text-lg">
                Mukhuze Capital
              </Link>
              <nav className="hidden sm:flex items-center gap-6 text-sm text-slate-700">
                <Link
                  href="/industries"
                  className="hover:text-slate-900 pb-0.5 border-b-2 border-transparent hover:border-amber-400"
                >
                  Industries
                </Link>
                <Link
                  href="/services"
                  className="hover:text-slate-900 pb-0.5 border-b-2 border-transparent hover:border-amber-400"
                >
                  Services
                </Link>
                <Link
                  href="/pricing"
                  className="hover:text-slate-900 pb-0.5 border-b-2 border-transparent hover:border-amber-400"
                >
                  Pricing
                </Link>
                <Link
                  href="/case-studies"
                  className="hover:text-slate-900 pb-0.5 border-b-2 border-transparent hover:border-amber-400"
                >
                  Case Studies
                </Link>
                <Link
                  href="/insights"
                  className="hover:text-slate-900 pb-0.5 border-b-2 border-transparent hover:border-amber-400"
                >
                  Insights
                </Link>
                <Link
                  href="/about"
                  className="hover:text-slate-900 pb-0.5 border-b-2 border-transparent hover:border-amber-400"
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  className="hover:text-slate-900 pb-0.5 border-b-2 border-transparent hover:border-amber-400"
                >
                  Contact
                </Link>
              </nav>
            </div>
            <Link
              href="/quote"
              className="inline-flex items-center gap-1 rounded-md bg-amber-400 text-slate-900 px-4 py-2 hover:bg-amber-300 transition-all shadow-sm hover:shadow-md active:translate-y-px"
            >
              Request a Quote
            </Link>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-4 py-10">{children}</main>
        <footer className="border-t border-slate-200 bg-slate-50/60">
          <div className="max-w-6xl mx-auto px-4 py-8 grid gap-4 sm:grid-cols-2">
            <div>
              <div className="font-semibold text-slate-900">
                Mukhuze Capital
              </div>
              <p className="text-slate-600 mt-2 text-sm">
                Trusted accounting services for growing businesses.
              </p>
            </div>
            <div className="sm:text-right text-slate-600 text-sm">
              <div>
                Email:{" "}
                <a
                  className="underline hover:text-slate-900"
                  href="mailto:info@example.com"
                >
                  info@example.com
                </a>
              </div>
              <div className="mt-1">
                Phone:{" "}
                <a className="hover:text-slate-900" href="tel:+0000000000">
                  +00 000 0000
                </a>
              </div>
              <div className="mt-2 space-x-3">
                <a
                  className="underline hover:text-slate-900"
                  href="#"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  className="underline hover:text-slate-900"
                  href="#"
                  target="_blank"
                  rel="noreferrer"
                >
                  Twitter
                </a>
              </div>
            </div>
          </div>
          <div className="text-center text-xs text-slate-500 pb-6">
            {" "}
            {new Date().getFullYear()} Mukhuze Capital. All rights reserved.
          </div>
        </footer>
        {/* Analytics */}
        {process.env.NEXT_PUBLIC_GA_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
              `}
            </Script>
          </>
        ) : null}
        <CookieConsent />
      </body>
    </html>
  );
}
