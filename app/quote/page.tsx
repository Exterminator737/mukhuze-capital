"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const services = [
  { value: "MONTHLY_ACCOUNTING", label: "Monthly Accounting" },
  { value: "PAYROLL", label: "Payroll" },
  { value: "TAX_SUBMISSIONS", label: "Tax Submissions" },
  { value: "FINANCIAL_STATEMENTS", label: "Financial Statements" },
  { value: "COMPANY_REGISTRATION", label: "Company Registration" },
  { value: "ADVISORY", label: "Advisory" },
];

const brackets = [
  "Solo / Founder-run",
  "1–10 employees",
  "11–50 employees",
  "51+ employees",
  "< R1m turnover",
  "R1m–R5m turnover",
  "R5m–R20m turnover",
  "> R20m turnover",
];

export default function QuotePage() {
  const [submitting, setSubmitting] = React.useState(false);
  const [success, setSuccess] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  type QuotePayload = {
    name: string;
    email: string;
    company: string;
    serviceType: string;
    bracket: string;
    notes?: string;
  };

  async function onSubmit(formData: FormData) {
    setSubmitting(true);
    setError(null);
    setSuccess(null);
    const payload: QuotePayload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      company: String(formData.get("company") || ""),
      serviceType: String(formData.get("serviceType") || ""),
      bracket: String(formData.get("bracket") || ""),
      notes: formData.get("notes") ? String(formData.get("notes")) : undefined,
    };
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok || !json.ok)
        throw new Error(json.error || "Failed to submit");
      setSuccess(
        "Thanks! Your request has been submitted. We will contact you shortly."
      );
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Something went wrong";
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    void onSubmit(formData);
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-semibold text-slate-900">Request a Quote</h1>
      <p className="mt-2 text-slate-600">
        Share a few details and we will get back to you with a tailored
        proposal.
      </p>

      {success && (
        <div
          className="mt-6 rounded-md border border-green-200 bg-green-50 px-4 py-3 text-green-800"
          role="status"
          aria-live="polite"
        >
          {success}
        </div>
      )}
      {error && (
        <div
          className="mt-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-red-800"
          role="alert"
          aria-live="assertive"
        >
          {error}
        </div>
      )}

      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <Label htmlFor="name">Full name</Label>
            <Input id="name" name="name" required placeholder="Jane Doe" />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              placeholder="jane@company.com"
            />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="company">Company name</Label>
            <Input
              id="company"
              name="company"
              required
              placeholder="Company Ltd"
            />
          </div>
          <div>
            <Label htmlFor="serviceType">Type of service</Label>
            <Select
              id="serviceType"
              name="serviceType"
              defaultValue={services[0].value}
            >
              {services.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="bracket">Company size / turnover</Label>
            <Select id="bracket" name="bracket" defaultValue={brackets[0]}>
              {brackets.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </Select>
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="notes">Additional notes</Label>
            <Textarea
              id="notes"
              name="notes"
              placeholder="Share context, timelines, or questions"
            />
          </div>
        </div>
        <Button type="submit" variant="primary" isLoading={submitting}>
          Submit Request
        </Button>
      </form>
    </div>
  );
}
