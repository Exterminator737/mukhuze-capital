import Link from "next/link";

export const metadata = {
  title: "Industries — Mukhuze Capital",
  description:
    "Industry-focused accounting and advisory services. Explore our financial services specialization.",
};

export default function Industries() {
  const tiles = [
    {
      title: "Financial Services",
      desc: "Banking, insurance, wealth, payments & fintech.",
      href: "/industries/financial-services",
    },
    {
      title: "Technology",
      desc: "Scale finance for product-led companies.",
      href: "/services",
    },
    {
      title: "Healthcare",
      desc: "Operational clarity for clinics & providers.",
      href: "/services",
    },
    {
      title: "Retail",
      desc: "Inventory, reconciliation, and reporting.",
      href: "/services",
    },
  ];

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-3xl font-semibold text-slate-900">Industries</h1>
        <p className="mt-2 text-slate-600 max-w-2xl">
          We tailor our services to the needs of each sector. Start with
          Financial Services or browse our core offerings.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2">
        {tiles.map((t) => (
          <Link
            key={t.title}
            href={t.href}
            className="rounded-2xl bg-white p-6 border border-slate-200 hover:shadow-sm transition-shadow"
          >
            <div className="h-1 w-10 bg-amber-400 rounded" />
            <h2 className="mt-3 font-semibold text-slate-900">{t.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{t.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
