import { prisma } from "@/lib/prisma";
import type { Quote } from "@prisma/client";

export default async function AdminQuotesPage() {
  const quotes = await prisma.quote.findMany({
    orderBy: { createdAt: "desc" },
  });
  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-900">
        Submitted Quotes
      </h1>
      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full border border-slate-200 rounded-md overflow-hidden">
          <thead className="bg-slate-50 text-left text-sm text-slate-600">
            <tr>
              <th className="px-3 py-2 border-b">Date</th>
              <th className="px-3 py-2 border-b">Name</th>
              <th className="px-3 py-2 border-b">Email</th>
              <th className="px-3 py-2 border-b">Company</th>
              <th className="px-3 py-2 border-b">Service</th>
              <th className="px-3 py-2 border-b">Size/Turnover</th>
              <th className="px-3 py-2 border-b">Notes</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {quotes.map((q: Quote) => (
              <tr key={q.id} className="odd:bg-white even:bg-slate-50">
                <td className="px-3 py-2 border-b align-top">
                  {new Date(q.createdAt).toLocaleString()}
                </td>
                <td className="px-3 py-2 border-b align-top">{q.name}</td>
                <td className="px-3 py-2 border-b align-top">
                  <a className="underline" href={`mailto:${q.email}`}>
                    {q.email}
                  </a>
                </td>
                <td className="px-3 py-2 border-b align-top">{q.company}</td>
                <td className="px-3 py-2 border-b align-top">
                  {q.serviceType}
                </td>
                <td className="px-3 py-2 border-b align-top">{q.bracket}</td>
                <td className="px-3 py-2 border-b align-top max-w-md">
                  {q.notes || "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
