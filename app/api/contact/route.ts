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

/**
 * Pregunta anti-spam mostrada en el propio formulario (no es un secreto).
 * Frena bots básicos, pero no sustituye a un CAPTCHA ni a un límite de envíos.
 */
const CONTACT_CHECK_ANSWER = "rutasin";

export async function POST(req: Request) {
  // Idioma de las respuestas: el del formulario; español hasta leerlo.
  let t = apiMessages(readLocale(undefined));
  try {
    const { apiKey, recipient, from } = getMailConfig("CONTACT_RECIPIENT_EMAIL");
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

    const name = readText(body?.name, FIELD_LIMITS.short, true);
    const email = readText(body?.email, FIELD_LIMITS.email, true);
    const subject = readText(body?.subject, FIELD_LIMITS.short, true);
    const message = readText(body?.message, FIELD_LIMITS.long, true);
    const securityCode = readText(body?.securityCode, FIELD_LIMITS.short, true);

    if (
      name === null ||
      email === null ||
      subject === null ||
      message === null ||
      securityCode === null
    ) {
      return NextResponse.json(
        { success: false, error: t.errors.allFieldsRequired },
        { status: 400 }
      );
    }

    if (securityCode.toLowerCase() !== CONTACT_CHECK_ANSWER) {
      return NextResponse.json(
        { success: false, error: t.errors.wrongSecurityCode },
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
      subject: fmt(mail.contact.subject, singleLine(subject)),
      html: `
        <div style="font-family:Arial,sans-serif;padding:20px;color:#333;">
          <h2 style="color:#f97316;">${mail.contact.heading}</h2>
          <p><strong>${mail.contact.name}:</strong> ${escapeHtml(name)}</p>
          <p><strong>${mail.contact.email}:</strong> ${escapeHtml(email)}</p>
          <p><strong>${mail.contact.subjectLabel}:</strong> ${escapeHtml(subject)}</p>
          <p><strong>${mail.customerLanguage}:</strong> ${mail.languageNames[locale]}</p>
          <div style="margin-top:20px;padding:15px;background:#f4f4f4;border-radius:8px;">
            <p><strong>${mail.contact.message}:</strong></p>
            <p style="white-space:pre-wrap;">${escapeHtml(message)}</p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend Error:", error);
      return NextResponse.json(
        { success: false, error: t.errors.messageNotSent },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (error) {
    console.error("Contact API Error:", error);
    return NextResponse.json(
      { success: false, error: t.errors.unexpected },
      { status: 500 }
    );
  }
}