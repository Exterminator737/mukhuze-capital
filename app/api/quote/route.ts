import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Resend } from "resend";

export async function POST(request: Request) {
  try {
    const { name, email, company, serviceType, bracket, notes } =
      await request.json();

    if (!name || !email || !company || !serviceType || !bracket) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const quote = await prisma.quote.create({
      data: { name, email, company, serviceType, bracket, notes },
    });

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.QUOTE_INBOX || "info@example.com";

    if (apiKey) {
      const resend = new Resend(apiKey);
      await resend.emails.send({
        from: "onboarding@resend.dev",
        to: [to],
        subject: `New Quote: ${serviceType} — ${company}`,
        text: `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nService: ${serviceType}\nSize/Turnover: ${bracket}\nNotes: ${
          notes || "-"
        }`,
      });
    }

    return NextResponse.json({ ok: true, id: quote.id });
  } catch (err) {
    console.error("Quote POST error:", err);
    return NextResponse.json(
      { ok: false, error: "Invalid request" },
      { status: 400 }
    );
  }
}
