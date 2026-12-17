import { Resend } from "resend";
import { NextResponse } from "next/server";

import {
  escapeHtml,
  FIELD_LIMITS,
  getMailConfig,
  isValidEmail,
  readJsonObject,
  readText,
  singleLine,
  apiMessages,
  mailMessages,
  readLocale,
} from "@/lib/server/mail";
import { fmt } from "@/lib/i18n/format";

/** Valores del selector del formulario: "1"…"4" y "5+". */
const TRAVELERS_PATTERN = /^\d{1,3}\+?$/;

export async function POST(req: Request) {
  // Idioma de las respuestas: el del formulario; español hasta leerlo.
  let t = apiMessages(readLocale(undefined));
  try {
    const { apiKey, recipient, from } = getMailConfig("BOOKING_RECIPIENT_EMAIL");
    const body = await readJsonObject(req);
    const locale = readLocale(body?.locale);
    t = apiMessages(locale);
    const mail = mailMessages();

    if (!apiKey) {
      console.error("RESEND_API_KEY is missing");
      return NextResponse.json(
        { success: false, error: t.errors.mailNotConfigured },
        { status: 500 }
      );
    }

    const tourTitle = readText(body?.tourTitle, FIELD_LIMITS.short, true);
    const name = readText(body?.name, FIELD_LIMITS.short, true);
    const email = readText(body?.email, FIELD_LIMITS.email, true);
    const phone = readText(body?.phone, FIELD_LIMITS.phone, false);
    const travelDate = readText(body?.travelDate, FIELD_LIMITS.short, true);
    const specialRequests = readText(body?.specialRequests, FIELD_LIMITS.long, false);
    const travelers = readText(String(body?.travelers ?? ""), 4, true);

    if (
      tourTitle === null ||
      name === null ||
      email === null ||
      travelDate === null ||
      phone === null ||
      specialRequests === null ||
      travelers === null ||
      !TRAVELERS_PATTERN.test(travelers)
    ) {
      return NextResponse.json(
        { success: false, error: t.errors.missingFields },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { success: false, error: t.errors.invalidEmail },
        { status: 400 }
      );
    }

    const resend = new Resend(apiKey);

    const { data, error } = await resend.emails.send({
      from,
      to: [recipient],
      replyTo: email,
      subject: fmt(mail.booking.subject, singleLine(tourTitle)),
      html: `
        <div style="font-family:Arial,sans-serif;padding:20px;color:#333;">
          <h2>${mail.booking.heading}</h2>
          <p><strong>${mail.booking.tour}:</strong> ${escapeHtml(tourTitle)}</p>
          <p><strong>${mail.booking.name}:</strong> ${escapeHtml(name)}</p>
          <p><strong>${mail.booking.email}:</strong> ${escapeHtml(email)}</p>
          <p><strong>${mail.booking.phone}:</strong> ${escapeHtml(phone)}</p>
          <p><strong>${mail.booking.travelDate}:</strong> ${escapeHtml(travelDate)}</p>
          <p><strong>${mail.booking.travelers}:</strong> ${escapeHtml(travelers)}</p>
          <p><strong>${mail.booking.specialRequests}:</strong> ${escapeHtml(specialRequests)}</p>
          <p><strong>${mail.customerLanguage}:</strong> ${mail.languageNames[locale]}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend Booking Error:", error);
      return NextResponse.json(
        { success: false, error: t.errors.bookingNotSent },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (error) {
    console.error("Booking API Error:", error);
    return NextResponse.json(
      { success: false, error: t.errors.unexpected },
      { status: 500 }
    );
  }
}
