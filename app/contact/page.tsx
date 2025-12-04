export const metadata = {
  title: "Contact — Mukhuze Capital",
  description:
    "Get in touch to discuss monthly accounting, payroll, tax submissions, financial statements, and registrations.",
};

export default function Contact() {
  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-3xl font-semibold text-slate-900">Contact Us</h1>
        <p className="mt-2 text-slate-600 max-w-2xl">
          We’d love to learn about your business and how we can help. Reach out
          directly or request a quote and we’ll respond within one business day.
        </p>
      </header>

      <section className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-semibold text-slate-900">Contact details</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li>
              Email:{" "}
              <a className="underline" href="mailto:info@example.com">
                info@example.com
              </a>
            </li>
            <li>
              Phone:{" "}
              <a className="hover:underline" href="tel:+0000000000">
                +00 000 0000
              </a>
            </li>
            <li>Hours: Mon–Fri, 9:00–17:00</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-semibold text-slate-900">Office</h2>
          <p className="mt-2 text-sm text-slate-700">
            Serving clients nationwide. Remote-first team.
          </p>
          <div className="mt-3 text-xs text-slate-500">
            Book a call and we’ll meet you online.
          </div>
        </div>
      </section>

      <section className="rounded-2xl bg-slate-50 border border-slate-200 p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-slate-900">
          Prefer a tailored proposal?
        </h2>
        <p className="mt-2 text-slate-600">
          Share a few details about your company and we’ll send a custom quote.
        </p>
        <div className="mt-4">
          <a
            href="/quote"
            className="inline-flex rounded-md bg-slate-900 text-white px-5 py-2.5 hover:bg-slate-800"
          >
            Request a Quote
          </a>
        </div>
      </section>
    </div>
  );
}
