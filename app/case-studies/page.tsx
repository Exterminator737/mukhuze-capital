import Link from "next/link";

export const metadata = {
  title: "Case Studies — Mukhuze Capital",
  description:
    "Real outcomes for growing businesses using our accounting, payroll, and tax services.",
};

export default function CaseStudies() {
  const cases = [
    {
      title: "Food startup scales finance ops",
      summary:
        "Migrated from spreadsheets to automated bookkeeping and monthly reporting. Reduced month-end by 60%.",
    },
    {
      title: "SaaS founder tames cash flow",
      summary:
        "Introduced forecasting and monthly reviews, improving runway visibility and decision-making.",
    },
    {
      title: "Retail group cleans up tax submissions",
      summary:
        "Standardized VAT and PAYE processes with on-time submissions and clear audit trails.",
    },
  ];

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-semibold text-slate-900">Case Studies</h1>
        <p className="mt-2 text-slate-600 max-w-2xl">
          A few examples of how we’ve helped clients simplify their finance
          workflows and focus on growth.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2">
        {cases.map((c) => (
          <article
            key={c.title}
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <h2 className="font-semibold text-slate-900">{c.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{c.summary}</p>
          </article>
        ))}
      </div>

      <section className="rounded-2xl bg-slate-50 border border-slate-200 p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-slate-900">
          Ready to write your success story?
        </h2>
        <p className="mt-2 text-slate-600">
          Tell us about your goals and we’ll tailor a plan for you.
        </p>
        <div className="mt-4">
          <Link
            href="/quote"
            className="inline-flex rounded-md bg-slate-900 text-white px-5 py-2.5 hover:bg-slate-800"
          >
            Request a Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
