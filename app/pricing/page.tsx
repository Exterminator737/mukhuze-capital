import Link from "next/link";

export const metadata = {
  title: "Pricing — Mukhuze Capital",
  description:
    "Simple monthly plans for accounting, payroll, and tax. Custom quotes for complex needs.",
};

export default function Pricing() {
  const tiers = [
    {
      name: "Starter",
      price: "From R1,999/mo",
      desc: "For early-stage and founder-led teams",
      features: [
        "Up to 100 transactions/mo",
        "Monthly reconciliation",
        "Basic payroll (up to 5)",
      ],
    },
    {
      name: "Growth",
      price: "From R4,999/mo",
      desc: "For expanding SMEs",
      features: [
        "Up to 500 transactions/mo",
        "Payroll (up to 20)",
        "Quarterly management reports",
      ],
    },
    {
      name: "Scale",
      price: "Custom",
      desc: "For high-volume operations",
      features: [
        "High-volume bookkeeping",
        "Advanced payroll",
        "Dedicated account lead",
      ],
    },
  ];

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-semibold text-slate-900">Pricing</h1>
        <p className="mt-2 text-slate-600 max-w-2xl">
          Pick a plan that fits your stage. Not sure? Request a custom quote and
          we’ll recommend the best fit.
        </p>
      </header>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tiers.map((t) => (
          <section
            key={t.name}
            className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col"
          >
            <div className="font-semibold text-slate-900">{t.name}</div>
            <div className="mt-1 text-slate-600">{t.price}</div>
            <p className="mt-2 text-sm text-slate-600">{t.desc}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              {t.features.map((f) => (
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
          </section>
        ))}
      </div>

      <section className="rounded-xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="font-semibold text-slate-900">Add-ons</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-700">
          <li>Annual financial statements</li>
          <li>Catch-up bookkeeping</li>
          <li>System setup & migrations</li>
        </ul>
      </section>
    </div>
  );
}
