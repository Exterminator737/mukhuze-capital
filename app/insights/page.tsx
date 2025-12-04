export const metadata = {
  title: "Insights — Mukhuze Capital",
  description:
    "Latest articles and practical guides on accounting, payroll, tax, and scaling finance operations.",
};

export default function Insights() {
  const posts = [
    {
      title: "5 bookkeeping habits to simplify month-end",
      tag: "Accounting",
      excerpt:
        "Practical steps to keep your ledger clean and month-end painless.",
    },
    {
      title: "Payroll essentials for growing teams",
      tag: "Payroll",
      excerpt: "From payslips to submissions—what to set up early.",
    },
    {
      title: "VAT & PAYE submissions: a simple checklist",
      tag: "Tax",
      excerpt: "Stay compliant with deadlines and documentation.",
    },
  ];
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-semibold text-slate-900">
          Insights & Articles
        </h1>
        <p className="mt-2 text-slate-600 max-w-2xl">
          Actionable advice for founders and finance teams—no fluff.
        </p>
      </header>
      <div className="grid gap-6 sm:grid-cols-2">
        {posts.map((p) => (
          <article
            key={p.title}
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <div className="text-xs uppercase tracking-wide text-slate-500">
              {p.tag}
            </div>
            <h2 className="mt-1 font-semibold text-slate-900">{p.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{p.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
