import Link from "next/link";
import SectionNav from "@/components/section-nav";

export const metadata = {
  title: "Financial Services — Mukhuze Capital",
  description:
    "Advisory and accounting for financial services: banking & capital markets, insurance, wealth & asset management, payments & fintech.",
};

export default function FinancialServices() {
  const sectors = [
    {
      title: "Banking & Capital Markets",
      desc: "Regulatory reporting, controls, reconciliations, and finance change.",
    },
    {
      title: "Insurance",
      desc: "Premiums, claims, commissions, solvency, and statutory reporting.",
    },
    {
      title: "Wealth & Asset Management",
      desc: "Fund accounting, performance reporting, and investor communications.",
    },
    {
      title: "Payments & FinTech",
      desc: "Gateway settlement, scheme fees, reconciliation at scale, compliance.",
    },
  ];

  const capabilities = [
    {
      title: "Regulatory & Compliance",
      points: [
        "VAT, PAYE, SARS submissions",
        "IFRS/IFRS for SMEs packs",
        "Internal controls & policies",
      ],
    },
    {
      title: "Finance Transformation",
      points: [
        "Close acceleration",
        "Chart of accounts design",
        "Tooling and integrations",
      ],
    },
    {
      title: "Data & Reporting",
      points: [
        "Dashboards & KPIs",
        "Management accounts",
        "Board-ready insights",
      ],
    },
    {
      title: "Risk & Controls",
      points: ["Reconciliation frameworks", "Process mapping", "Audit support"],
    },
    {
      title: "Tax & Statutory",
      points: [
        "Provisional & annual returns",
        "Financial statements",
        "Entity registrations",
      ],
    },
  ];

  const insights = [
    {
      tag: "Regulatory",
      title: "A simple checklist for on‑time filings",
      blurb: "Reduce penalties and surprises with a clear calendar.",
    },
    {
      tag: "Operations",
      title: "Closing the books faster",
      blurb: "Practical steps to shrink month‑end timelines.",
    },
    {
      tag: "FinTech",
      title: "Reconciling high‑volume payments",
      blurb: "Patterns to match transactions at scale.",
    },
  ];

  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-white">
        <div className="absolute left-0 top-0 h-1.5 w-40 bg-amber-400" />
        <div className="grid gap-8 sm:grid-cols-2 items-center px-6 py-12 sm:px-12">
          <div>
            <nav
              className="text-sm text-slate-600 mb-2"
              aria-label="Breadcrumb"
            >
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="hover:underline">
                    Home
                  </Link>
                </li>
                <li className="text-slate-400">/</li>
                <li>
                  <Link href="/industries" className="hover:underline">
                    Industries
                  </Link>
                </li>
                <li className="text-slate-400">/</li>
                <li className="text-slate-900">Financial Services</li>
              </ol>
            </nav>
            <p className="text-xs uppercase tracking-wider text-slate-500">
              Industries
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-semibold text-slate-900">
              Financial Services
            </h1>
            <p className="mt-3 text-slate-600">
              Navigating regulation, scale, and speed. We help finance teams
              deliver accurate numbers, timely submissions, and decision‑ready
              insight.
            </p>
            <div className="mt-6 flex gap-3">
              <Link
                href="/quote"
                className="inline-flex rounded-md bg-amber-400 text-slate-900 px-5 py-2.5 hover:bg-amber-300 shadow-sm"
              >
                Talk to our FS team
              </Link>
              <Link
                href="/services"
                className="inline-flex rounded-md bg-white text-slate-900 border border-slate-200 px-5 py-2.5 hover:bg-slate-50"
              >
                What we do
              </Link>
            </div>
          </div>
          <div className="h-56 rounded-2xl bg-linear-to-br from-slate-900 via-slate-800 to-slate-700 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-amber-400/40 blur-2xl" />
            <div className="absolute bottom-6 left-6 h-10 w-28 rounded-md bg-amber-400/90" />
            <div className="absolute bottom-6 left-40 h-10 w-10 rounded-md bg-white/15" />
            <div className="absolute bottom-6 left-54 h-10 w-16 rounded-md bg-white/10" />
          </div>
        </div>
      </section>

      {/* In-page subnav */}
      <div className="sticky top-16 z-30 bg-white/80 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
          <SectionNav
            items={[
              { id: "sectors", label: "Sectors" },
              { id: "capabilities", label: "Capabilities" },
              { id: "outcomes", label: "Outcomes" },
              { id: "insights", label: "Insights" },
            ]}
          />
        </div>
      </div>

      {/* Sectors */}
      <section id="sectors" className="scroll-mt-24">
        <h2 className="text-2xl font-semibold text-slate-900">
          Sectors we serve
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {sectors.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl bg-white p-6 border border-slate-200"
            >
              <div className="h-1 w-10 bg-amber-400 rounded" />
              <h3 className="mt-3 font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="scroll-mt-24">
        <h2 className="text-2xl font-semibold text-slate-900">
          Capabilities for FS
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {capabilities.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl bg-white p-6 border border-slate-200"
            >
              <h3 className="font-semibold text-slate-900">{c.title}</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {c.points.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-400" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Outcomes */}
      <section id="outcomes" className="scroll-mt-24">
        <h2 className="text-2xl font-semibold text-slate-900">
          Client outcomes
        </h2>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { k: "60%", v: "faster month‑end" },
            { k: "98%", v: "on‑time filings" },
            { k: "24h", v: "avg first response" },
            { k: "R1bn+", v: "reconciled yearly" },
          ].map((s) => (
            <div
              key={s.v}
              className="rounded-xl bg-white border border-slate-200 p-5 text-center"
            >
              <div className="text-2xl font-semibold text-slate-900">{s.k}</div>
              <div className="text-xs text-slate-600 mt-1">{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Insights */}
      <section id="insights" className="scroll-mt-24">
        <h2 className="text-2xl font-semibold text-slate-900">
          Insights & perspectives
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {insights.map((i) => (
            <article
              key={i.title}
              className="rounded-2xl bg-white p-6 border border-slate-200"
            >
              <div className="text-xs uppercase tracking-wide text-slate-500">
                {i.tag}
              </div>
              <h3 className="mt-1 font-semibold text-slate-900">{i.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{i.blurb}</p>
            </article>
          ))}
        </div>
        <div className="mt-6">
          <Link
            href="/insights"
            className="text-slate-900 underline decoration-amber-300 underline-offset-4 hover:decoration-amber-400"
          >
            View all insights
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-2xl bg-slate-900 text-white p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold">
              Speak with our Financial Services team
            </h3>
            <p className="text-slate-300 mt-1">
              Share your goals—get a tailored plan in 24 hours.
            </p>
          </div>
          <Link
            href="/quote"
            className="inline-flex rounded-md bg-amber-400 text-slate-900 px-5 py-2.5 hover:bg-amber-300"
          >
            Request a Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
