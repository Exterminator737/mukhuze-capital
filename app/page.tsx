import Link from "next/link";

export default function Home() {
  const heroImage = process.env.NEXT_PUBLIC_HERO_IMAGE;
  return (
    <div className="space-y-20">
      <section
        className={`relative overflow-hidden rounded-3xl text-white px-6 py-16 sm:px-12 reveal-up ${
          heroImage
            ? "bg-cover bg-center"
            : "bg-linear-to-br from-slate-950 via-slate-900 to-indigo-900"
        }`}
        style={heroImage ? { backgroundImage: `url(${heroImage})` } : undefined}
      >
        {heroImage && <div className="absolute inset-0 bg-slate-950/55" />}
        {!heroImage && (
          <>
            <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-indigo-500/30 blur-3xl animate-float-slow" />
            <div className="absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-sky-400/25 blur-3xl" />
          </>
        )}
        <div className="relative max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-white/10 ring-1 ring-white/15 px-3 py-1 text-xs font-medium">
            Trusted accounting partner
          </span>
          <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">
            Modern, professional accounting for growing businesses
          </h1>
          <p className="mt-4 text-slate-300 text-lg">
            Monthly accounting, payroll, tax submissions, financial statements,
            and company registrations.
          </p>
          <div className="mt-8">
            <Link
              href="/quote"
              className="inline-flex rounded-md bg-linear-to-r from-indigo-500 to-sky-400 text-white px-6 py-3 font-medium hover:from-indigo-400 hover:to-sky-300 transition-all shadow-sm hover:shadow-md active:translate-y-px"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

      <section className="reveal-up">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { k: "200+", v: "SMEs supported" },
            { k: "R1bn+", v: "managed annually" },
            { k: "98%", v: "on-time filings" },
            { k: "24h", v: "avg. first response" },
          ].map((s) => (
            <div
              key={s.v}
              className="rounded-2xl border border-slate-200/70 bg-white/80 backdrop-blur p-5 text-center"
            >
              <div className="text-2xl font-semibold text-slate-900">{s.k}</div>
              <div className="text-xs text-slate-600 mt-1">{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="reveal-up">
        <p className="text-xs uppercase tracking-widest text-slate-500">
          Trusted by teams at
        </p>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-6 text-slate-500">
          {["Acme Co", "Globex", "Umbrella", "Initech"].map((name) => (
            <div
              key={name}
              className="rounded-md border border-slate-200 bg-white/90 backdrop-blur p-4 text-center text-sm hover:shadow-sm transition-shadow"
            >
              {name}
            </div>
          ))}
        </div>
      </section>

      <section className="reveal-up">
        <h2 className="text-2xl font-semibold text-slate-900">Services</h2>
        <p className="text-slate-600 mt-2">
          Flexible services tailored to your stage and needs.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Monthly Accounting",
              desc: "Accurate bookkeeping, reconciliations, and monthly management reports.",
            },
            {
              title: "Payroll",
              desc: "On-time payroll, payslips, and statutory submissions.",
            },
            {
              title: "Tax Submissions",
              desc: "VAT, PAYE, provisional and annual tax filings handled end-to-end.",
            },
            {
              title: "Financial Statements",
              desc: "Year-end preparation and compilation for stakeholders.",
            },
            {
              title: "Company Registration",
              desc: "New company registrations and compliance setup.",
            },
            {
              title: "Advisory",
              desc: "Budgeting, cash flow planning, and process improvements.",
            },
          ].map((s) => (
            <div
              key={s.title}
              className="group rounded-2xl bg-linear-to-b from-slate-100 to-white p-px hover:shadow-lg transition-shadow"
            >
              <div className="rounded-2xl bg-white p-6 h-full">
                <div className="h-10 w-10 rounded-md bg-linear-to-r from-indigo-600 to-sky-500 text-white flex items-center justify-center shadow-sm">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-5 w-5"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5v14" />
                  </svg>
                </div>
                <h3 className="mt-4 font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Link
            href="/services"
            className="text-slate-900 underline decoration-slate-300 underline-offset-4 hover:decoration-slate-800"
          >
            Explore all services
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-slate-900">Why choose us</h2>
        <p className="text-slate-600 mt-2">
          Flexible services tailored to your stage and needs.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {[
            {
              title: "Accurate, on time",
              desc: "We focus on reliable delivery and proactive communication.",
            },
            {
              title: "Scales with you",
              desc: "Packages for startups through to established SMEs.",
            },
            {
              title: "Specialist team",
              desc: "Seasoned accountants and tax professionals.",
            },
            {
              title: "Transparent pricing",
              desc: "Clear monthly fees with no surprises.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <h3 className="font-semibold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-slate-900">How it works</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2">
          {[
            {
              title: "1) Intro call",
              desc: "Understand your business, systems, and goals.",
            },
            {
              title: "2) Onboarding",
              desc: "We connect banks, payroll, and accounting tools.",
            },
            {
              title: "3) Monthly work",
              desc: "Bookkeeping, reconciliations, and submissions.",
            },
            {
              title: "4) Reporting & support",
              desc: "Clear dashboards, reviews, and ongoing advice.",
            },
          ].map((step) => (
            <li
              key={step.title}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="font-semibold text-slate-900">{step.title}</div>
              <div className="mt-2 text-sm text-slate-600">{step.desc}</div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-slate-900">Pricing</h2>
        <p className="text-slate-600 mt-2">
          Simple monthly plans. Custom quotes for complex needs.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              name: "Starter",
              price: "From R1,999/mo",
              features: [
                "Up to 100 txns/mo",
                "Monthly reconciliation",
                "Basic payroll (up to 5)",
              ],
            },
            {
              name: "Growth",
              price: "From R4,999/mo",
              features: [
                "Up to 500 txns/mo",
                "Payroll (up to 20)",
                "Quarterly management reports",
              ],
            },
            {
              name: "Scale",
              price: "Custom",
              features: [
                "High-volume bookkeeping",
                "Advanced payroll",
                "Dedicated account lead",
              ],
            },
          ].map((p) => (
            <div
              key={p.name}
              className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col"
            >
              <div className="font-semibold text-slate-900">{p.name}</div>
              <div className="mt-1 text-slate-600">{p.price}</div>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-slate-900"></span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Link
                  href="/quote"
                  className="inline-flex rounded-md bg-slate-900 text-white px-4 py-2 hover:bg-slate-800"
                >
                  Get started
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-slate-900">
          What clients say
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {[
            {
              quote:
                "They made our month-end painless and our tax always on time.",
              author: "Operations Lead, GrowthCo",
            },
            {
              quote: "Clear reporting and proactive support. Highly recommend.",
              author: "Founder, Craft Foods",
            },
          ].map((t) => (
            <blockquote
              key={t.author}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <p className="text-slate-800">“{t.quote}”</p>
              <footer className="mt-3 text-sm text-slate-600">
                — {t.author}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-slate-900">FAQs</h2>
        <div className="mt-6 space-y-4">
          {[
            {
              q: "Which tools do you support?",
              a: "We work with Xero, QuickBooks, Sage, and common payroll/HR systems.",
            },
            {
              q: "Do you help with SARS submissions?",
              a: "Yes. We manage VAT, PAYE, provisional and annual tax filings.",
            },
            {
              q: "Can you migrate us from spreadsheets?",
              a: "Absolutely. We set up your ledger, chart of accounts, and automations.",
            },
          ].map((f) => (
            <details
              key={f.q}
              className="group rounded-lg border border-slate-200 bg-white p-4"
            >
              <summary className="cursor-pointer list-none font-medium text-slate-900 flex items-center justify-between">
                {f.q}
                <span className="ml-3 text-slate-500 group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="mt-2 text-sm text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-slate-900 text-white px-6 py-12 sm:px-12">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold">
              Ready to level up your finance ops?
            </h2>
            <p className="text-slate-300 mt-2">
              Get a tailored quote in minutes. We’ll respond within one business
              day.
            </p>
          </div>
          <Link
            href="/quote"
            className="inline-flex rounded-md bg-white text-slate-900 px-6 py-3 font-medium hover:bg-slate-100"
          >
            Request a Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
