// Instituto Nova Tech — correo por Brevo (códigos de acceso).
// Sin BREVO_API_KEY, el envío se apaga solo (el código queda guardado
// y se puede consultar con folio + correo). Nunca se imprime la clave.
const brevoKey = process.env.BREVO_API_KEY ?? "";
const brevoSender = process.env.BREVO_SENDER_EMAIL ?? "";
const mailFrom = process.env.MAIL_FROM ?? "Instituto Nova Tech <noreply@colegiopatriaenlinea.mx>";

export function mailConfigured(): boolean {
  return brevoKey.length > 0 && brevoSender.length > 0;
}

export async function sendAccessCodeEmail(to: string, code: string, kind: string): Promise<boolean> {
  if (!mailConfigured()) {
    console.warn("[mail] Sin BREVO_API_KEY: código no enviado por correo.");
    return false;
  }
  const plan =
    kind === "monthly"
      ? "mensualidad de $2,300 MXN"
      : kind === "lifetime"
        ? "pago único de $14,700 MXN"
        : "inglés intermedio de $500 MXN";
  const vigencia =
    kind === "lifetime"
      ? "Tu acceso es de por vida. Tu prueba gratis dura 24 horas desde tu primera entrada."
      : "Tu prueba gratis dura 24 horas desde tu primera entrada. Después necesitas tu pago activo para seguir.";
  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "Content-Type": "application/json", "api-key": brevoKey },
      body: JSON.stringify({
        sender: { email: brevoSender, name: "Instituto Nova Tech" },
        to: [{ email: to }],
        subject: `Tu código de acceso — Instituto Nova Tech (${code})`,
        htmlContent: `<p>Hola,</p><p>Tu pago de la ${plan} quedó confirmado.</p><p>Tu código de acceso es:</p><p style="font-size:28px;font-weight:bold;letter-spacing:4px">${code}</p><p>${vigencia}</p><p>Entra en la escuela, escribe tu código y empieza a estudiar.</p><p>Instituto Nova Tech — WhatsApp 998 183 8125</p>`,
        textContent: `Hola,\n\nTu pago de la ${plan} quedó confirmado.\n\nTu código de acceso es: ${code}\n\n${vigencia}\n\nEntra en la escuela, escribe tu código y empieza a estudiar.\n\nInstituto Nova Tech — WhatsApp 998 183 8125`,
      }),
    });
    if (!res.ok) {
      console.error(`[mail] Brevo ${res.status}: ${(await res.text()).slice(0, 200)}`);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[mail] Error enviando código:", (err as Error).message);
    return false;
  }
}

export { mailFrom };
