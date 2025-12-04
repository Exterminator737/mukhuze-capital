import Link from "next/link";

export const metadata = {
  title: "Services — Mukhuze Capital",
  description:
    "Monthly accounting, payroll, tax submissions, financial statements, and company registrations tailored for growing businesses.",
};

export default function Services() {
  const services = [
    {
      title: "Monthly Accounting",
      points: [
        "Accurate bookkeeping and reconciliations",
        "Monthly management reports and insights",
        "Bank feeds, supplier/customer reconciliations",
      ],
    },
    {
      title: "Payroll",
      points: [
        "On-time payroll processing",
        "Payslips, leave, and benefits tracking",
        "PAYE and UIF submissions",
      ],
    },
    {
      title: "Tax Submissions",
      points: [
        "VAT, PAYE, provisional and annual tax filings",
        "SARS liaison and compliance support",
        "Deadline tracking and reminders",
      ],
    },
    {
      title: "Financial Statements",
      points: [
        "Year-end preparation and compilation",
        "Stakeholder-ready packs and notes",
        "Audit support (where applicable)",
      ],
    },
    {
      title: "Company Registration",
      points: [
        "New registrations and compliance setup",
        "CIPC documentation and guidance",
        "Tax and banking setup support",
      ],
    },
    {
      title: "Advisory",
      points: [
        "Budgeting and cash flow planning",
        "System setup and process improvements",
        "Founders’ finance coaching",
      ],
    },
  ];

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-3xl font-semibold text-slate-900">Our Services</h1>
        <p className="mt-2 text-slate-600 max-w-2xl">
          We provide end-to-end accounting services so you can focus on building
          your business. Choose a package that fits your stage, or request a
          tailored quote.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2">
        {services.map((s) => (
          <section
            key={s.title}
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <h2 className="font-semibold text-slate-900">{s.title}</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {s.points.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-slate-900"></span>
                  {p}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 sm:p-8">
        <h3 className="text-xl font-semibold text-slate-900">
          Not sure where to start?
        </h3>
        <p className="mt-2 text-slate-600">
          Tell us about your company size, tools, and goals. We’ll recommend the
          right plan for you.
        </p>
        <div className="mt-4">
          <Link
            href="/quote"
            className="inline-flex rounded-md bg-slate-900 text-white px-5 py-2.5 hover:bg-slate-800"
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </div>
  );
}
