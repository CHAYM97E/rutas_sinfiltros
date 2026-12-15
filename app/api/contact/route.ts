import { Resend } from "resend";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      console.error("RESEND_API_KEY is missing");
      return NextResponse.json(
        { success: false, error: "El servicio de correo no está configurado." },
        { status: 500 }
      );
    }

    const { name, email, subject, message, securityCode } =
      await req.json();

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string" ||
      typeof securityCode !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !subject.trim() ||
      !message.trim() ||
      !securityCode.trim()
    ) {
      return NextResponse.json(
        { success: false, error: "Todos los campos son obligatorios." },
        { status: 400 }
      );
    }

    if (securityCode.trim().toLowerCase() !== "rutasin") {
      return NextResponse.json(
        { success: false, error: "Código de seguridad incorrecto." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, error: "Formato de correo electrónico no válido." },
        { status: 400 }
      );
    }

    const escapeHtml = (value: string) =>
      value.replace(/[&<>"']/g, (char) => {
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
      subject: `Nuevo mensaje de contacto: ${subject.trim()}`,
      html: `
        <div style="font-family:Arial,sans-serif;padding:20px;color:#333;">
          <h2 style="color:#f97316;">Nuevo mensaje desde la web</h2>
          <p><strong>Nombre:</strong> ${escapeHtml(name.trim())}</p>
          <p><strong>Email:</strong> ${escapeHtml(email.trim())}</p>
          <p><strong>Asunto:</strong> ${escapeHtml(subject.trim())}</p>
          <div style="margin-top:20px;padding:15px;background:#f4f4f4;border-radius:8px;">
            <p><strong>Mensaje:</strong></p>
            <p style="white-space:pre-wrap;">${escapeHtml(message.trim())}</p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend Error:", error);
      return NextResponse.json(
        { success: false, error: "Error al enviar el mensaje. Revisa la configuración de Resend." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (error) {
    console.error("Contact API Error:", error);
    return NextResponse.json(
      { success: false, error: "Ocurrió un error inesperado. Revisa el terminal de VS Code." },
      { status: 500 }
    );
  }
}