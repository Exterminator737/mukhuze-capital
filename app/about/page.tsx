export const metadata = {
  title: "About — Mukhuze Capital",
  description:
    "Our mission, values, and team. We help growing businesses with modern, reliable accounting services.",
};

export default function About() {
  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-3xl font-semibold text-slate-900">
          About Mukhuze Capital
        </h1>
        <p className="mt-2 text-slate-600 max-w-2xl">
          We exist to give founders and finance teams clarity and confidence.
          Our approach blends modern tooling with experienced accountants to
          deliver on-time, accurate results.
        </p>
      </header>

      <section>
        <h2 className="text-xl font-semibold text-slate-900">Our values</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          {[
            {
              t: "Reliability",
              d: "We meet deadlines and communicate proactively.",
            },
            {
              t: "Clarity",
              d: "We keep your numbers simple and decision-ready.",
            },
            { t: "Integrity", d: "We act in your best interest, always." },
            {
              t: "Progress",
              d: "We constantly improve systems and processes.",
            },
          ].map((v) => (
            <div
              key={v.t}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="font-semibold text-slate-900">{v.t}</div>
              <div className="mt-2 text-sm text-slate-600">{v.d}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-900">Leadership</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          {[
            {
              n: "Lead Accountant",
              b: "10+ years in accounting and tax across SMEs.",
            },
            {
              n: "Operations Lead",
              b: "Process design and tools for efficient month-end.",
            },
          ].map((p) => (
            <div
              key={p.n}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="font-semibold text-slate-900">{p.n}</div>
              <div className="mt-2 text-sm text-slate-600">{p.b}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-slate-50 border border-slate-200 p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-slate-900">Our approach</h2>
        <p className="mt-2 text-slate-600 max-w-3xl">
          We combine robust bookkeeping processes with automation where it makes
          sense. You get clean ledgers, clear reports, and responsive support—no
          surprises at month-end.
        </p>
      </section>
    </div>
  );
}
