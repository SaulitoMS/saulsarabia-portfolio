const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Solicitud inválida." }, { status: 400 });
  }

  // Campo trampa para bots: si viene lleno, se responde "ok" sin enviar nada
  if (clean(body.website, 200)) {
    return Response.json({ ok: true });
  }

  const name = clean(body.name, 100);
  const email = clean(body.email, 150);
  const subject = clean(body.subject, 150);
  const message = clean(body.message, 5000);

  if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 10) {
    return Response.json({ error: "Datos inválidos." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from =
    process.env.CONTACT_FROM ?? "Portafolio <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.error("Faltan RESEND_API_KEY o CONTACT_TO en las variables de entorno.");
    return Response.json({ error: "Servicio no disponible." }, { status: 500 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      reply_to: email,
      subject: subject || `Nuevo mensaje de ${name}`,
      text: `Nombre: ${name}\nCorreo: ${email}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    console.error("Error de Resend:", res.status, await res.text());
    return Response.json({ error: "No se pudo enviar." }, { status: 502 });
  }

  return Response.json({ ok: true });
}