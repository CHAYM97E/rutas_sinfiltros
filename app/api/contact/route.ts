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
} from "@/lib/server/mail";

/**
 * Pregunta anti-spam mostrada en el propio formulario (no es un secreto).
 * Frena bots básicos, pero no sustituye a un CAPTCHA ni a un límite de envíos.
 */
const CONTACT_CHECK_ANSWER = "rutasin";

export async function POST(req: Request) {
  try {
    const { apiKey, recipient, from } = getMailConfig("CONTACT_RECIPIENT_EMAIL");

    if (!apiKey) {
      console.error("RESEND_API_KEY is missing");
      return NextResponse.json(
        { success: false, error: "El servicio de correo no está configurado." },
        { status: 500 }
      );
    }

    const body = await readJsonObject(req);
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
        { success: false, error: "Todos los campos son obligatorios." },
        { status: 400 }
      );
    }

    if (securityCode.toLowerCase() !== CONTACT_CHECK_ANSWER) {
      return NextResponse.json(
        { success: false, error: "Código de seguridad incorrecto." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { success: false, error: "Formato de correo electrónico no válido." },
        { status: 400 }
      );
    }

    const resend = new Resend(apiKey);

    const { data, error } = await resend.emails.send({
      from,
      to: [recipient],
      replyTo: email,
      subject: `Nuevo mensaje de contacto: ${singleLine(subject)}`,
      html: `
        <div style="font-family:Arial,sans-serif;padding:20px;color:#333;">
          <h2 style="color:#f97316;">Nuevo mensaje desde la web</h2>
          <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Asunto:</strong> ${escapeHtml(subject)}</p>
          <div style="margin-top:20px;padding:15px;background:#f4f4f4;border-radius:8px;">
            <p><strong>Mensaje:</strong></p>
            <p style="white-space:pre-wrap;">${escapeHtml(message)}</p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend Error:", error);
      return NextResponse.json(
        { success: false, error: "No se pudo enviar el mensaje." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (error) {
    console.error("Contact API Error:", error);
    return NextResponse.json(
      { success: false, error: "Ocurrió un error inesperado." },
      { status: 500 }
    );
  }
}