
import { Resend } from "resend";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { success: false, error: "El servicio de correo no está configurado." },
        { status: 500 }
      );
    }

    const {
      tourTitle,
      name,
      email,
      phone,
      travelDate,
      travelers,
      specialRequests,
    } = await req.json();

    if (
      !tourTitle?.trim() ||
      !name?.trim() ||
      !email?.trim() ||
      !travelDate?.trim() ||
      !travelers
    ) {
      return NextResponse.json(
        { success: false, error: "Faltan campos obligatorios." },
        { status: 400 }
      );
    }

    const escapeHtml = (value: unknown) =>
      String(value ?? "").replace(/[&<>"']/g, (char) => {
        const entities: Record<string, string> = {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        };
        return entities[char];
      });

    const resend = new Resend(apiKey);

    const { data, error } = await resend.emails.send({
      from: "Ruta Sin Filtros <onboarding@resend.dev>",
      to: ["maroctraveltour@gmail.com"],
      replyTo: email.trim(),
      subject: `Nueva reserva: ${tourTitle.trim()}`,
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
