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

/** Valores del selector del formulario: "1"…"4" y "5+". */
const TRAVELERS_PATTERN = /^\d{1,3}\+?$/;

export async function POST(req: Request) {
  try {
    const { apiKey, recipient, from } = getMailConfig("BOOKING_RECIPIENT_EMAIL");

    if (!apiKey) {
      console.error("RESEND_API_KEY is missing");
      return NextResponse.json(
        { success: false, error: "El servicio de correo no está configurado." },
        { status: 500 }
      );
    }

    const body = await readJsonObject(req);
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
        { success: false, error: "Faltan campos obligatorios." },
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
      subject: `Nueva reserva: ${singleLine(tourTitle)}`,
      html: `
        <div style="font-family:Arial,sans-serif;padding:20px;color:#333;">
          <h2>Nueva solicitud de reserva</h2>
          <p><strong>Tour:</strong> ${escapeHtml(tourTitle)}</p>
          <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Teléfono:</strong> ${escapeHtml(phone)}</p>
          <p><strong>Fecha del viaje:</strong> ${escapeHtml(travelDate)}</p>
          <p><strong>Número de viajeros:</strong> ${escapeHtml(travelers)}</p>
          <p><strong>Solicitudes especiales:</strong> ${escapeHtml(specialRequests)}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend Booking Error:", error);
      return NextResponse.json(
        { success: false, error: "No se pudo enviar la reserva." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (error) {
    console.error("Booking API Error:", error);
    return NextResponse.json(
      { success: false, error: "Ocurrió un error inesperado." },
      { status: 500 }
    );
  }
}
