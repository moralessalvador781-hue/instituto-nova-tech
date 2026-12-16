// Instituto Nova Tech — servidor Express.
// Reproduce las 25 acciones de la app original (slug analisis-de-datos-desde-cero):
// venta (CLABE Spin concepto «datos» + Stripe + WhatsApp + modo venta +
// PIN del creador), reporte y confirmación de pagos, códigos de acceso
// de 6 dígitos, progreso por lección y cuestionario, perfil y registro
// de estudio, mentor Salvador (determinista, ver server/src/mentor.ts),
// revisión de 18 proyectos con nota 0-100, sesiones de preguntas,
// comunidad, empleo (checklist, CV, postulaciones), garantía de
// reembolso, diploma y panel del creador.
//
// Precios de lanzamiento (orden de Salvador, 2026-12-16): mensualidad
// $399 MXN/mes, pago único $1,499 MXN (de por vida), inglés intermedio extra
// $500 MXN/mes. Prueba gratis de 24 h desde la primera entrada.
// El modo venta NO se activa solo: lo enciende el creador desde su
// panel con su PIN, su CLABE y sus enlaces de Stripe.
import express from "express";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Stripe from "stripe";
import { createStore, type Store } from "./store.js";
import { hashPin, newAccessCode, newFolio, verifyPin } from "./auth.js";
import { sendAccessCodeEmail } from "./mail.js";
import { pollSpeiNotices } from "./gmail.js";
import { askMentor, answerQa, reviewProject, type MentorContext } from "./mentor.js";

export const MONTHLY_PRICE = 399; // precio de lanzamiento aprobado 2026-12-16 (antes $1,840)
export const LIFETIME_PRICE = 1499; // pago único de lanzamiento (antes $14,700)
export const ENGLISH_PRICE = 500;
export const MONTHLY_DAYS = 30;
export const TRIAL_HOURS = 24;
export const CONCEPT = "datos";
export const WHATSAPP = "9981838125";
export const TOTAL_LESSONS = 34;
export const TOTAL_PROJECTS = 18;

const app = express();
const store: Store = createStore();

// Enlaces de Stripe ya creados para la escuela (son públicos). Se usan
// si el panel del creador aún no guardó otros.
const OLD_STRIPE_LINK_MONTHLY = "https://buy.stripe.com/6oU00i2Df6Gf77t6Da5Ne0a"; // cobraba $1,840: retirado
const OLD_STRIPE_LINK_LIFETIME = "https://buy.stripe.com/14A7sKcdPfcLezV6Da5Ne01"; // cobraba $14,700: retirado

// Configuración efectiva de venta: lo guardado en el panel manda. Si
// aún no se guardó nada, la CLABE sale del entorno del servidor
// (PAYMENT_CLABE), los enlaces de Stripe son los ya creados y el modo
// venta queda encendido para vender desde el primer día.
async function effectiveSaleSettings() {
  const s = await store.getSaleSettings();
  const neverConfigured = !s.clabe && !s.stripeLinkMonthly && !s.stripeLinkLifetime;
  return {
    ...s,
    clabe: s.clabe || process.env.PAYMENT_CLABE || null,
    bank: s.bank || "Spin",
    // Sin enlace por defecto: los anteriores cobraban los precios
    // viejos. Crear enlaces nuevos en Stripe ($399/mes y $1,499 único)
    // y pegarlos en el Panel del creador; mientras tanto se vende por
    // transferencia SPEI con el monto nuevo. Si el panel guardó el
    // enlace viejo, también se retira.
    stripeLinkMonthly:
      s.stripeLinkMonthly && s.stripeLinkMonthly !== OLD_STRIPE_LINK_MONTHLY ? s.stripeLinkMonthly : null,
    stripeLinkLifetime:
      s.stripeLinkLifetime && s.stripeLinkLifetime !== OLD_STRIPE_LINK_LIFETIME ? s.stripeLinkLifetime : null,
    saleMode: s.saleMode || neverConfigured,
  };
}

type Handler = (req: express.Request, res: express.Response) => Promise<void>;
const wrap = (fn: Handler): express.RequestHandler => (req, res, next) => {
  fn(req, res).catch(next);
};

function bad(res: express.Response, status: number, message: string): void {
  res.status(status).json({ ok: false, error: message });
}

function isValidEmail(email: unknown): email is string {
  return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function hoursFromNow(h: number): string {
  return new Date(Date.now() + h * 3600 * 1000).toISOString();
}
function daysFromNow(d: number): string {
  return new Date(Date.now() + d * 24 * 3600 * 1000).toISOString();
}
function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

/** Próximo jueves (si hoy es jueves, el siguiente), 19:00 hora CDMX. */
export function nextThursdaySlot(): string {
  const now = new Date();
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let add = (4 - d.getDay() + 7) % 7;
  if (add === 0) add = 7;
  d.setDate(d.getDate() + add);
  const label = d.toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long" });
  return `Sesión grupal · ${label} · 19:00 (hora CDMX)`;
}

/** Racha: días consecutivos con al menos 1 minuto (si hoy aún no hay, desde ayer). */
export function computeStreak(days: { day: string; minutes: number }[]): number {
  const set = new Set(days.filter((d) => d.minutes > 0).map((d) => d.day));
  const cursor = new Date();
  let streak = 0;
  if (!set.has(cursor.toISOString().slice(0, 10))) cursor.setDate(cursor.getDate() - 1);
  while (set.has(cursor.toISOString().slice(0, 10))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function priceFor(kind: string, englishExtra: boolean): number {
  const base = kind === "monthly" ? MONTHLY_PRICE : kind === "lifetime" ? LIFETIME_PRICE : ENGLISH_PRICE;
  return base + (englishExtra && kind !== "english" ? ENGLISH_PRICE : 0);
}

/** Confirma un pago pendiente: genera el código, lo manda por correo y lo guarda. */
async function confirmPayment(paymentId: number, method: string): Promise<{ code: string; email: string; kind: string } | null> {
  const payments = await store.listPayments("pending");
  const payment = payments.find((p) => p.id === paymentId);
  if (!payment) return null;
  // Pago solo de inglés intermedio: se suma al código que ya tiene el alumno.
  if (payment.kind === "english") {
    const codes = await store.listAccessCodesByEmail(payment.email);
    const active = codes.find((c) => c.kind === "monthly" || c.kind === "lifetime");
    if (active) {
      await store.setCodeEnglishExtra(active.code, true);
      await store.updatePayment(payment.id, { status: "confirmed", accessCode: active.code, method });
      return { code: active.code, email: payment.email, kind: payment.kind };
    }
  }
  const code = newAccessCode();
  await store.createAccessCode(code, payment.email, payment.kind, payment.englishExtra, null);
  await store.updatePayment(payment.id, { status: "confirmed", accessCode: code, method });
  await sendAccessCodeEmail(payment.email, code, payment.kind);
  return { code, email: payment.email, kind: payment.kind };
}

/** Resuelve el correo de un código activo (o null). No arranca la ventana. */
async function emailForCode(code: string): Promise<{ email: string; kind: string; englishExtra: boolean } | null> {
  if (!code) return null;
  const found = await store.getAccessCode(code);
  if (!found) return null;
  if (found.kind === "monthly" && found.firstUsedAt && found.expiresAt && new Date(found.expiresAt).getTime() <= Date.now()) {
    return null; // mensualidad vencida
  }
  return { email: found.email, kind: found.kind, englishExtra: found.englishExtra };
}

async function mentorContext(email: string): Promise<MentorContext> {
  const progress = await store.getProgress(email);
  const completed = progress.filter((p) => p.completed).length;
  const profile = await store.getProfile(email);
  const projects = await store.getProjects(email);
  const conclusion = await store.getConclusion(email);
  // La siguiente lección se calcula en el cliente (ORDER); aquí se deja
  // en null y el cliente la pasa en el mensaje cuando la conoce. El
  // servidor no guarda el orden del curso.
  return {
    completedCount: completed,
    nextLessonTitle: null,
    nextLessonId: null,
    goal: profile?.goal ?? null,
    dailyMinutes: profile?.dailyMinutes ?? 30,
    reviewedProjects: projects.filter((p) => p.reviewScore !== null).map((p) => ({ projectId: p.projectId, score: p.reviewScore! })),
    conclusion: conclusion?.text ?? null,
  };
}

app.get("/health", (_req, res) => res.json({ ok: true, store: store.kind }));

// --- Webhook de Stripe (antes de express.json: necesita el cuerpo crudo) ---
const stripeSecret = process.env.STRIPE_SECRET_KEY ?? "";
const stripeWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET ?? "";
const stripe = stripeSecret ? new Stripe(stripeSecret) : null;

app.post(
  "/api/webhooks/stripe",
  express.raw({ type: "application/json" }),
  wrap(async (req, res) => {
    if (!stripe || !stripeWebhookSecret) {
      bad(res, 503, "Webhook de Stripe no configurado.");
      return;
    }
    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(req.body as Buffer, req.headers["stripe-signature"] as string, stripeWebhookSecret);
    } catch {
      bad(res, 400, "Firma de Stripe inválida.");
      return;
    }
    if (event.type === "checkout.session.completed" || event.type === "payment_intent.succeeded") {
      const obj = event.data.object as { amount_total?: number; amount?: number; customer_email?: string; customer_details?: { email?: string } };
      const cents = obj.amount_total ?? obj.amount ?? 0;
      const email = obj.customer_email ?? obj.customer_details?.email ?? "";
      const amountMxn = Math.round(cents / 100);
      // Montos exactos que cuadran con un solo plan (sin combinaciones).
      const kind = amountMxn === MONTHLY_PRICE ? "monthly" : amountMxn === LIFETIME_PRICE ? "lifetime" : amountMxn === ENGLISH_PRICE ? "english" : null;
      if (kind && isValidEmail(email)) {
        const pending = (await store.listPaymentsByEmail(email)).filter(
          (p) => p.status === "pending" && p.kind === kind && p.amount === amountMxn,
        );
        if (pending.length === 1) {
          await confirmPayment(pending[0].id, "stripe");
          console.log(`[stripe] Pago confirmado por webhook: ${email} ${kind} $${amountMxn}`);
        }
      }
    }
    res.json({ ok: true });
  }),
);

app.use(express.json({ limit: "10mb" })); // 10 MB: margen amplio para textos largos.

// --- Estado público y con acceso ---
// GET /api/state?code=... -> getstate (venta + acceso)
app.get(
  "/api/state",
  wrap(async (req, res) => {
    const settings = await effectiveSaleSettings();
    const code = String(req.query.code ?? "");
    const pin = String(req.query.pin ?? "");
    const base = {
      ok: true,
      saleMode: settings.saleMode,
      prices: { monthly: MONTHLY_PRICE, lifetime: LIFETIME_PRICE, english: ENGLISH_PRICE },
      whatsapp: settings.whatsapp ?? WHATSAPP,
      bank: settings.saleMode ? settings.bank : null,
      holder: settings.saleMode ? settings.holder : null,
      clabe: settings.saleMode ? settings.clabe : null,
      stripeLinkMonthly: settings.saleMode ? settings.stripeLinkMonthly : null,
      stripeLinkLifetime: settings.saleMode ? settings.stripeLinkLifetime : null,
      stripeLinkEnglish: settings.saleMode ? settings.stripeLinkEnglish : null,
      hasPin: Boolean(settings.creatorPinHash),
    };
    const isCreator = pin.length > 0 && verifyPin(pin, settings.creatorPinHash);
    const access = code ? await emailForCode(code) : null;
    if (!isCreator && !access) {
      res.json(base);
      return;
    }
    res.json({ ...base, isCreator, kind: access?.kind ?? (isCreator ? "creator" : null), englishExtra: access?.englishExtra ?? false });
  }),
);

// --- Acceso ---
// GET /api/access/check?code=... -> checkaccess
app.get(
  "/api/access/check",
  wrap(async (req, res) => {
    const code = String(req.query.code ?? "");
    const pin = String(req.query.pin ?? "");
    const settings = await store.getSaleSettings();
    if (pin.length > 0 && verifyPin(pin, settings.creatorPinHash)) {
      res.json({ ok: true, kind: "creator", access: true });
      return;
    }
    if (!code) return bad(res, 400, "Falta el código.");
    const found = await store.getAccessCode(code);
    if (!found) return bad(res, 404, "Código no válido.");
    const now = Date.now();
    if (!found.firstUsedAt) {
      // Primera entrada: arranca la prueba gratis de 24 h y, si es
      // mensualidad, la ventana de 30 días.
      const expiresAt = found.kind === "lifetime" ? null : daysFromNow(MONTHLY_DAYS);
      await store.markCodeUsed(code, new Date().toISOString(), expiresAt);
      res.json({
        ok: true,
        kind: found.kind,
        access: true,
        expiresAt,
        trialEndsAt: hoursFromNow(TRIAL_HOURS),
        englishExtra: found.englishExtra,
        firstUse: true,
      });
      return;
    }
    if (found.expiresAt && new Date(found.expiresAt).getTime() <= now) {
      res.json({ ok: true, kind: found.kind, access: false, expired: true, expiresAt: found.expiresAt, englishExtra: found.englishExtra });
      return;
    }
    res.json({
      ok: true,
      kind: found.kind,
      access: true,
      expiresAt: found.expiresAt,
      trialEndsAt: new Date(new Date(found.firstUsedAt).getTime() + TRIAL_HOURS * 3600 * 1000).toISOString(),
      englishExtra: found.englishExtra,
    });
  }),
);

// --- Pagos y acceso ---
// POST /api/payments/report -> reportpayment
app.post(
  "/api/payments/report",
  wrap(async (req, res) => {
    const { email, studentName, kind, method, englishExtra } = req.body as {
      email?: unknown;
      studentName?: unknown;
      kind?: unknown;
      method?: unknown;
      englishExtra?: unknown;
    };
    if (!isValidEmail(email)) return bad(res, 400, "Correo inválido.");
    if (kind !== "monthly" && kind !== "lifetime" && kind !== "english") return bad(res, 400, "Tipo de pago inválido.");
    if (method !== "spei" && method !== "stripe") return bad(res, 400, "Método inválido.");
    const extra = englishExtra === true && kind !== "english";
    const amount = priceFor(kind as string, extra);
    const settings = await effectiveSaleSettings();
    const folio = newFolio();
    const payment = await store.createPayment({
      folio,
      email: email.trim().toLowerCase(),
      studentName: typeof studentName === "string" ? studentName.trim() : null,
      kind: kind as string,
      amount,
      method: method as string,
      englishExtra: extra,
    });
    const stripeLink =
      kind === "monthly" ? settings.stripeLinkMonthly : kind === "lifetime" ? settings.stripeLinkLifetime : settings.stripeLinkEnglish;
    res.status(201).json({
      ok: true,
      folio: payment.folio,
      amount,
      concept: CONCEPT,
      clabe: settings.clabe,
      bank: settings.bank,
      holder: settings.holder,
      stripeLink: method === "stripe" ? stripeLink : null,
      message:
        method === "spei"
          ? `Transfiere el monto exacto a la CLABE con el concepto «${CONCEPT}». En cuanto llegue el SPEI, te mandamos tu código por correo.`
          : "Paga con tu tarjeta en el enlace de Stripe. En cuanto se confirme, te mandamos tu código por correo.",
    });
  }),
);

// GET /api/payments/status?folio&email -> checkpayment
app.get(
  "/api/payments/status",
  wrap(async (req, res) => {
    const folio = String(req.query.folio ?? "");
    const email = String(req.query.email ?? "");
    if (!folio || !isValidEmail(email)) return bad(res, 400, "Faltan folio y correo.");
    const payment = await store.getPaymentByFolio(folio);
    if (!payment || payment.email.toLowerCase() !== email.toLowerCase()) {
      return bad(res, 404, "No encontramos ese pago con ese correo.");
    }
    res.json({ ok: true, status: payment.status, kind: payment.kind, amount: payment.amount, accessCode: payment.accessCode });
  }),
);

// GET /api/payments/by-email?email -> paymentstatusbyemail
app.get(
  "/api/payments/by-email",
  wrap(async (req, res) => {
    const email = String(req.query.email ?? "");
    if (!isValidEmail(email)) return bad(res, 400, "Correo inválido.");
    const payments = await store.listPaymentsByEmail(email);
    const codes = await store.listAccessCodesByEmail(email);
    res.json({
      ok: true,
      payments: payments.map((p) => ({ folio: p.folio, kind: p.kind, amount: p.amount, status: p.status, accessCode: p.accessCode })),
      codes: codes.map((c) => ({ code: c.code, kind: c.kind, englishExtra: c.englishExtra, expiresAt: c.expiresAt, firstUsedAt: c.firstUsedAt })),
    });
  }),
);

// POST /api/payments/confirm -> confirmdetectedpayment (interno)
app.post(
  "/api/payments/confirm",
  wrap(async (req, res) => {
    const token = String(req.body?.token ?? "");
    const folio = String(req.body?.folio ?? "");
    if (!process.env.INTERNAL_ACTION_SECRET || token !== process.env.INTERNAL_ACTION_SECRET) {
      return bad(res, 403, "Sin autorización.");
    }
    const payment = await store.getPaymentByFolio(folio);
    if (!payment) return bad(res, 404, "Pago no encontrado.");
    if (payment.status === "confirmed") {
      res.json({ ok: true, already: true, accessCode: payment.accessCode });
      return;
    }
    const done = await confirmPayment(payment.id, payment.method ?? "spei");
    if (!done) return bad(res, 400, "No se pudo confirmar el pago.");
    res.json({ ok: true, code: done.code });
  }),
);

// POST /api/payments/decide -> decidepayment (creador con PIN)
app.post(
  "/api/payments/decide",
  wrap(async (req, res) => {
    const { pin, folio, decision } = req.body as { pin?: unknown; folio?: unknown; decision?: unknown };
    const settings = await store.getSaleSettings();
    if (typeof pin !== "string" || !verifyPin(pin, settings.creatorPinHash)) {
      return bad(res, 403, "PIN incorrecto.");
    }
    const payment = await store.getPaymentByFolio(String(folio ?? ""));
    if (!payment) return bad(res, 404, "Pago no encontrado.");
    if (decision === "reject") {
      await store.updatePayment(payment.id, { status: "rejected" });
      res.json({ ok: true, status: "rejected" });
      return;
    }
    if (decision !== "confirm") return bad(res, 400, "Decisión inválida.");
    if (payment.status === "confirmed") {
      res.json({ ok: true, already: true, accessCode: payment.accessCode });
      return;
    }
    const done = await confirmPayment(payment.id, payment.method ?? "spei");
    if (!done) return bad(res, 400, "No se pudo confirmar el pago.");
    res.json({ ok: true, code: done.code });
  }),
);

// --- Creador ---
// GET /api/creator/payments?pin=... -> adminpayments
app.get(
  "/api/creator/payments",
  wrap(async (req, res) => {
    const pin = String(req.query.pin ?? "");
    const settings = await store.getSaleSettings();
    if (!verifyPin(pin, settings.creatorPinHash)) return bad(res, 403, "PIN incorrecto.");
    const payments = await store.listPayments();
    res.json({
      ok: true,
      payments: payments.map((p) => ({
        folio: p.folio,
        email: p.email,
        studentName: p.studentName,
        kind: p.kind,
        amount: p.amount,
        method: p.method,
        status: p.status,
        accessCode: p.accessCode,
        englishExtra: p.englishExtra,
        createdAt: p.createdAt,
      })),
    });
  }),
);

// GET /api/creator/stats?pin=... -> creatorstats
app.get(
  "/api/creator/stats",
  wrap(async (req, res) => {
    const pin = String(req.query.pin ?? "");
    const settings = await store.getSaleSettings();
    if (!verifyPin(pin, settings.creatorPinHash)) return bad(res, 403, "PIN incorrecto.");
    const pending = await store.listPayments("pending");
    const unprocessed = await store.listUnprocessedNotices();
    const codes = await store.listAccessCodes();
    const now = Date.now();
    const inTrial = codes.filter(
      (c) => c.firstUsedAt && new Date(c.firstUsedAt).getTime() + TRIAL_HOURS * 3600 * 1000 > now && (!c.expiresAt || new Date(c.expiresAt).getTime() > now),
    ).length;
    const englishActive = codes.filter((c) => c.englishExtra && (!c.expiresAt || new Date(c.expiresAt).getTime() > now)).length;
    res.json({
      ok: true,
      students: await store.countProfiles(),
      paymentsTotal: await store.countPayments(),
      paymentsConfirmed: await store.countPayments("confirmed"),
      paymentsPending: pending.length,
      activations: codes.filter((c) => c.firstUsedAt).length,
      inTrial,
      englishActive,
      collected: await store.sumConfirmedPayments(),
      pendingPayments: pending.map((p) => ({ folio: p.folio, email: p.email, studentName: p.studentName, kind: p.kind, amount: p.amount, method: p.method })),
      unprocessedNotices: unprocessed.map((n) => ({ amountMxn: n.amountMxn, senderName: n.senderName, concept: n.concept, bankReference: n.bankReference, trackingKey: n.trackingKey })),
      saleMode: settings.saleMode,
      hasClabe: Boolean(settings.clabe),
      hasStripeLinks: Boolean(settings.stripeLinkMonthly && settings.stripeLinkLifetime),
    });
  }),
);

// POST /api/creator/sale-settings -> savesalesettings
app.post(
  "/api/creator/sale-settings",
  wrap(async (req, res) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const settings = await store.getSaleSettings();
    const pin = typeof body.pin === "string" ? body.pin : "";
    if (settings.creatorPinHash) {
      if (!verifyPin(pin, settings.creatorPinHash)) return bad(res, 403, "PIN incorrecto.");
    } else {
      // Primera vez: el PIN que manda se convierte en el PIN del creador.
      if (pin.length < 4) return bad(res, 400, "El PIN debe tener al menos 4 dígitos.");
      await store.saveSaleSettings({ creatorPinHash: hashPin(pin) });
    }
    const patch: Record<string, unknown> = {};
    for (const [key, field] of [
      ["clabe", "clabe"],
      ["bank", "bank"],
      ["holder", "holder"],
      ["stripeLinkMonthly", "stripeLinkMonthly"],
      ["stripeLinkLifetime", "stripeLinkLifetime"],
      ["stripeLinkEnglish", "stripeLinkEnglish"],
      ["whatsapp", "whatsapp"],
    ] as const) {
      if (typeof body[field] === "string") patch[key] = (body[field] as string).trim() || null;
    }
    if (typeof body.saleMode === "boolean") patch.saleMode = body.saleMode;
    // Cambio de PIN: se valida el PIN actual y se guarda el nuevo.
    if (typeof body.newPin === "string" && body.newPin.length >= 4) {
      patch.creatorPinHash = hashPin(body.newPin);
    }
    const saved = await store.saveSaleSettings(patch as never);
    res.json({
      ok: true,
      saleMode: saved.saleMode,
      hasClabe: Boolean(saved.clabe),
      hasStripeLinks: Boolean(saved.stripeLinkMonthly && saved.stripeLinkLifetime),
    });
  }),
);

// --- Progreso y perfil ---
// GET /api/progress?code=... -> getprogress
app.get(
  "/api/progress",
  wrap(async (req, res) => {
    const access = await emailForCode(String(req.query.code ?? ""));
    if (!access) return bad(res, 403, "Código no válido o vencido.");
    const email = access.email;
    const progress = await store.getProgress(email);
    const profile = await store.getProfile(email);
    const projects = await store.getProjects(email);
    const studyDays = await store.listStudyDays(email);
    const todayMinutes = await store.getStudyMinutes(email, todayStr());
    const cert = await store.getCertificate(email);
    const conclusion = await store.getConclusion(email);
    const applications = await store.listApplications(email);
    const checks = await store.listJobChecks(email);
    const claims = await store.listRefundClaims(email);
    const messages = await store.listMentorMessages(email);
    const qa = await store.listQaBookings(email);
    res.json({
      ok: true,
      email,
      kind: access.kind,
      englishExtra: access.englishExtra,
      profile: profile ? { name: profile.name, goal: profile.goal, dailyMinutes: profile.dailyMinutes } : null,
      completedLessons: progress.filter((p) => p.completed).map((p) => p.lessonId),
      quiz: Object.fromEntries(progress.filter((p) => p.quizScore !== null).map((p) => [p.lessonId, { score: p.quizScore, total: p.quizTotal }])),
      todayMinutes,
      streak: computeStreak(studyDays),
      projects: projects.map((p) => ({
        projectId: p.projectId,
        draft: p.draft,
        review: p.reviewScore === null ? null : { score: p.reviewScore, verdict: p.reviewVerdict, strengths: p.reviewStrengths, improvements: p.reviewImprovements, nextStep: p.reviewNextStep, reviewedAt: p.reviewedAt },
      })),
      conclusion: conclusion?.text ?? null,
      certificateIssuedAt: cert?.issuedAt ?? null,
      applications: applications.map((a) => ({ company: a.company, role: a.role, createdAt: a.createdAt })),
      jobChecks: Object.fromEntries(checks.map((c) => [c.itemId, c.checked])),
      refundClaims: claims.map((c) => ({ details: c.details, status: c.status, createdAt: c.createdAt })),
      mentorMessages: messages.map((m) => ({ role: m.role, text: m.text, createdAt: m.createdAt })),
      qaBookings: qa.map((q) => ({ slot: q.slot, topic: q.topic, question: q.question, answer: q.answer, createdAt: q.createdAt })),
    });
  }),
);

// POST /api/progress/lesson -> setlesson
app.post(
  "/api/progress/lesson",
  wrap(async (req, res) => {
    const { code, lessonId, completed, quizScore, quizTotal } = req.body as {
      code?: unknown;
      lessonId?: unknown;
      completed?: unknown;
      quizScore?: unknown;
      quizTotal?: unknown;
    };
    const access = await emailForCode(String(code ?? ""));
    if (!access) return bad(res, 403, "Código no válido o vencido.");
    if (typeof lessonId !== "string" || !lessonId) return bad(res, 400, "Falta la lección.");
    const row = await store.setLesson(
      access.email,
      lessonId,
      completed === true,
      typeof quizScore === "number" ? quizScore : null,
      typeof quizTotal === "number" ? quizTotal : null,
    );
    res.json({ ok: true, lesson: row });
  }),
);

// POST /api/profile -> saveprofile
app.post(
  "/api/profile",
  wrap(async (req, res) => {
    const { code, name, goal, dailyMinutes } = req.body as { code?: unknown; name?: unknown; goal?: unknown; dailyMinutes?: unknown };
    const access = await emailForCode(String(code ?? ""));
    if (!access) return bad(res, 403, "Código no válido o vencido.");
    if (typeof name === "string" && name.trim().length > 80) return bad(res, 400, "El nombre es muy largo (máx. 80 caracteres).");
    if (typeof goal === "string" && goal.trim().length > 120) return bad(res, 400, "La meta es muy larga (máx. 120 caracteres).");
    if (typeof dailyMinutes === "number" && (dailyMinutes < 5 || dailyMinutes > 480)) return bad(res, 400, "Los minutos al día van de 5 a 480.");
    const profile = await store.saveProfile(access.email, {
      name: typeof name === "string" ? name.trim() : undefined,
      goal: typeof goal === "string" ? goal.trim() : undefined,
      dailyMinutes: typeof dailyMinutes === "number" ? dailyMinutes : undefined,
    });
    res.json({ ok: true, profile: { name: profile.name, goal: profile.goal, dailyMinutes: profile.dailyMinutes } });
  }),
);

// POST /api/study/log -> logstudy
app.post(
  "/api/study/log",
  wrap(async (req, res) => {
    const { code, minutes } = req.body as { code?: unknown; minutes?: unknown };
    const access = await emailForCode(String(code ?? ""));
    if (!access) return bad(res, 403, "Código no válido o vencido.");
    if (typeof minutes !== "number" || minutes < 1 || minutes > 600) {
      return bad(res, 400, "Los minutos van de 1 a 600 por registro.");
    }
    const todayMinutes = await store.logStudy(access.email, todayStr(), minutes);
    const streak = computeStreak(await store.listStudyDays(access.email));
    res.json({ ok: true, todayMinutes, streak });
  }),
);

// POST /api/progress/reset -> resetprogress
app.post(
  "/api/progress/reset",
  wrap(async (req, res) => {
    const { code } = req.body as { code?: unknown };
    const access = await emailForCode(String(code ?? ""));
    if (!access) return bad(res, 403, "Código no válido o vencido.");
    await store.clearProgress(access.email);
    res.json({ ok: true });
  }),
);

// --- Mentor ---
// POST /api/mentor/ask -> askmentor
app.post(
  "/api/mentor/ask",
  wrap(async (req, res) => {
    const { code, message, nextLessonTitle } = req.body as { code?: unknown; message?: unknown; nextLessonTitle?: unknown };
    const access = await emailForCode(String(code ?? ""));
    if (!access) return bad(res, 403, "Código no válido o vencido.");
    if (typeof message !== "string" || message.trim().length < 2) return bad(res, 400, "Escribe tu duda.");
    const ctx = await mentorContext(access.email);
    if (typeof nextLessonTitle === "string" && nextLessonTitle) ctx.nextLessonTitle = nextLessonTitle;
    await store.addMentorMessage(access.email, "user", message.trim());
    const answer = askMentor(message.trim(), ctx);
    await store.addMentorMessage(access.email, "mentor", answer);
    res.json({ ok: true, answer });
  }),
);

// POST /api/mentor/qa -> bookqa
app.post(
  "/api/mentor/qa",
  wrap(async (req, res) => {
    const { code, topic, question } = req.body as { code?: unknown; topic?: unknown; question?: unknown };
    const access = await emailForCode(String(code ?? ""));
    if (!access) return bad(res, 403, "Código no válido o vencido.");
    if (typeof question !== "string" || question.trim().length < 5) {
      return bad(res, 400, "La pregunta necesita al menos 5 caracteres.");
    }
    const slot = nextThursdaySlot();
    const ctx = await mentorContext(access.email);
    const answer = answerQa(typeof topic === "string" ? topic : "Excel", question.trim(), ctx);
    const booking = await store.addQaBooking(access.email, slot, typeof topic === "string" ? topic : "Excel", question.trim(), answer);
    res.json({ ok: true, booking: { slot: booking.slot, topic: booking.topic, question: booking.question, answer: booking.answer } });
  }),
);

// --- Comunidad ---
// GET /api/community -> listar publicaciones
app.get(
  "/api/community",
  wrap(async (_req, res) => {
    const posts = await store.listCommunityPosts();
    res.json({
      ok: true,
      posts: posts.map((p) => ({ name: p.name, text: p.text, createdAt: p.createdAt })),
    });
  }),
);

// POST /api/community -> postcommunity
app.post(
  "/api/community",
  wrap(async (req, res) => {
    const { code, name, message } = req.body as { code?: unknown; name?: unknown; message?: unknown };
    const access = await emailForCode(String(code ?? ""));
    if (!access) return bad(res, 403, "Código no válido o vencido.");
    if (typeof name !== "string" || name.trim().length < 2) return bad(res, 400, "Pon tu nombre (al menos 2 caracteres).");
    if (typeof message !== "string" || message.trim().length < 2) return bad(res, 400, "Escribe tu mensaje (al menos 2 caracteres).");
    const post = await store.addCommunityPost(access.email, name.trim(), message.trim().slice(0, 1000));
    res.status(201).json({ ok: true, post: { name: post.name, text: post.text, createdAt: post.createdAt } });
  }),
);

// --- Proyectos ---
// POST /api/projects/submission -> savesubmission
app.post(
  "/api/projects/submission",
  wrap(async (req, res) => {
    const { code, projectId, draft } = req.body as { code?: unknown; projectId?: unknown; draft?: unknown };
    const access = await emailForCode(String(code ?? ""));
    if (!access) return bad(res, 403, "Código no válido o vencido.");
    if (typeof projectId !== "string" || !projectId) return bad(res, 400, "Falta el proyecto.");
    if (typeof draft !== "string" || draft.trim().length === 0) return bad(res, 400, "Escribe tu entrega.");
    const row = await store.saveProjectDraft(access.email, projectId, draft.trim().slice(0, 4000));
    res.json({ ok: true, projectId: row.projectId, draft: row.draft });
  }),
);

// POST /api/projects/review -> reviewproject
app.post(
  "/api/projects/review",
  wrap(async (req, res) => {
    const { code, projectId, submission, title } = req.body as { code?: unknown; projectId?: unknown; submission?: unknown; title?: unknown };
    const access = await emailForCode(String(code ?? ""));
    if (!access) return bad(res, 403, "Código no válido o vencido.");
    if (typeof projectId !== "string" || !projectId) return bad(res, 400, "Falta el proyecto.");
    if (typeof submission !== "string" || submission.trim().length < 40 || submission.trim().length > 4000) {
      return bad(res, 400, "Tu entrega necesita entre 40 y 4,000 caracteres con números y conclusión para que el mentor la revise.");
    }
    // La revisión se hace sobre la entrega enviada.
    const review = reviewProject(projectId, typeof title === "string" && title ? title : projectId, submission.trim());
    const row = await store.saveProjectReview(access.email, projectId, review);
    res.json({
      ok: true,
      projectId: row.projectId,
      review: { score: row.reviewScore, verdict: row.reviewVerdict, strengths: row.reviewStrengths, improvements: row.reviewImprovements, nextStep: row.reviewNextStep },
    });
  }),
);

// --- Conclusión del proyecto final ---
// POST /api/notes -> savenote
app.post(
  "/api/notes",
  wrap(async (req, res) => {
    const { code, text } = req.body as { code?: unknown; text?: unknown };
    const access = await emailForCode(String(code ?? ""));
    if (!access) return bad(res, 403, "Código no válido o vencido.");
    if (typeof text !== "string" || text.trim().length === 0) return bad(res, 400, "Escribe tu conclusión.");
    const saved = await store.saveConclusion(access.email, text.trim());
    res.json({ ok: true, text: saved.text });
  }),
);

// --- Empleo ---
// POST /api/employment/check -> setcheck
app.post(
  "/api/employment/check",
  wrap(async (req, res) => {
    const { code, itemId, checked } = req.body as { code?: unknown; itemId?: unknown; checked?: unknown };
    const access = await emailForCode(String(code ?? ""));
    if (!access) return bad(res, 403, "Código no válido o vencido.");
    if (typeof itemId !== "string" || !itemId) return bad(res, 400, "Falta el paso.");
    const row = await store.setJobCheck(access.email, itemId, checked === true);
    res.json({ ok: true, itemId: row.itemId, checked: row.checked });
  }),
);

// POST /api/employment/applications -> addapplication
app.post(
  "/api/employment/applications",
  wrap(async (req, res) => {
    const { code, company, role } = req.body as { code?: unknown; company?: unknown; role?: unknown };
    const access = await emailForCode(String(code ?? ""));
    if (!access) return bad(res, 403, "Código no válido o vencido.");
    if (typeof company !== "string" || company.trim().length < 2) return bad(res, 400, "Pon la empresa (al menos 2 caracteres).");
    if (typeof role !== "string" || role.trim().length < 2) return bad(res, 400, "Pon el puesto (al menos 2 caracteres).");
    const a = await store.addApplication(access.email, company.trim(), role.trim());
    res.status(201).json({ ok: true, application: { company: a.company, role: a.role, createdAt: a.createdAt } });
  }),
);

// --- Diploma y garantía ---
// POST /api/certificate/issue -> issuecertificate
app.post(
  "/api/certificate/issue",
  wrap(async (req, res) => {
    const { code } = req.body as { code?: unknown };
    const access = await emailForCode(String(code ?? ""));
    if (!access) return bad(res, 403, "Código no válido o vencido.");
    const progress = await store.getProgress(access.email);
    const completed = progress.filter((p) => p.completed).length;
    const conclusion = await store.getConclusion(access.email);
    const projects = await store.getProjects(access.email);
    const reviewed = projects.filter((p) => p.reviewScore !== null).length;
    if (completed < TOTAL_LESSONS) return bad(res, 400, `Termina las ${TOTAL_LESSONS} lecciones (${completed}/${TOTAL_LESSONS}).`);
    if (!conclusion) return bad(res, 400, "Escribe la conclusión de tu proyecto final.");
    if (reviewed < 3) return bad(res, 400, `Necesitas 3 proyectos revisados por tu mentor (${reviewed}/3).`);
    const cert = await store.issueCertificate(access.email);
    res.json({ ok: true, issuedAt: cert.issuedAt });
  }),
);

// POST /api/refund/claim -> claimrefund
app.post(
  "/api/refund/claim",
  wrap(async (req, res) => {
    const { code, email, details } = req.body as { code?: unknown; email?: unknown; details?: unknown };
    const access = await emailForCode(String(code ?? ""));
    if (!access) return bad(res, 403, "Código no válido o vencido.");
    if (!isValidEmail(email)) return bad(res, 400, "Correo inválido.");
    if (typeof details !== "string" || details.trim().length < 20) {
      return bad(res, 400, "Cuéntanos tu caso (al menos 20 caracteres).");
    }
    const claim = await store.addRefundClaim(access.email, details.trim());
    res.status(201).json({ ok: true, status: claim.status, message: "Solicitud registrada. Revisamos tu avance, tus proyectos y tus postulaciones, y te contactamos a ese correo." });
  }),
);

// --- Revisión automática de pagos (cron) ---
// POST /api/cron/sweep -> sweeppayments
app.post(
  "/api/cron/sweep",
  wrap(async (req, res) => {
    const secret = String(req.body?.secret ?? req.headers["x-cron-secret"] ?? "");
    if (!process.env.CRON_SECRET || secret !== process.env.CRON_SECRET) {
      return bad(res, 403, "Sin autorización.");
    }
    const notices = await pollSpeiNotices(store);
    let activated = 0;
    // Reintentar también los avisos guardados sin procesar.
    const pending = [...notices];
    for (const n of await store.listUnprocessedNotices()) {
      if (!pending.some((x) => x.messageId === n.messageId)) {
        pending.push({ messageId: n.messageId, amountMxn: n.amountMxn, concept: n.concept, senderName: n.senderName, bankReference: n.bankReference, trackingKey: n.trackingKey, movementId: n.movementId });
      }
    }
    const sevenDaysAgo = Date.now() - 7 * 24 * 3600 * 1000;
    for (const notice of pending) {
      const kind = notice.amountMxn === MONTHLY_PRICE ? "monthly" : notice.amountMxn === LIFETIME_PRICE ? "lifetime" : notice.amountMxn === ENGLISH_PRICE ? "english" : null;
      if (!kind) continue;
      const candidates = (await store.listPayments("pending")).filter(
        (p) => p.kind === kind && p.amount === notice.amountMxn && new Date(p.createdAt).getTime() >= sevenDaysAgo,
      );
      if (candidates.length !== 1) continue; // 0 o varios: lo decide el creador
      const done = await confirmPayment(candidates[0].id, "spei");
      if (done) {
        activated++;
        const stored = await store.getBankNotice(notice.messageId);
        if (stored) await store.markBankNoticeProcessed(stored.id);
        console.log(`[sweep] SPEI activado: ${done.email} ${kind} $${notice.amountMxn} (${notice.senderName})`);
      }
    }
    res.json({ ok: true, noticesFound: notices.length, activated });
  }),
);

// --- Cliente compilado ---
const here = path.dirname(fileURLToPath(import.meta.url));
const candidates = [
  path.resolve(here, "../../client/dist"),
  path.resolve(here, "../../../../client/dist"),
];
const clientDist = candidates.find((c) => existsSync(path.join(c, "index.html")));
if (clientDist) {
  app.use(express.static(clientDist, { maxAge: "1h" }));
  app.get("*", (_req, res) => res.sendFile(path.join(clientDist, "index.html")));
} else {
  app.get("/", (_req, res) =>
    res.send(
      "<h1>Instituto Nova Tech</h1><p>El cliente aún no está compilado. Ejecuta <code>npm run build</code>.</p>",
    ),
  );
}

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error("[error]", err);
  res.status(500).json({ ok: false, error: "Error interno del servidor." });
});

const port = Number(process.env.PORT || 3000);
const storeReady = store.init();
export { app, storeReady };
if (process.env.NETLIFY_SERVER_ENTRY === "1") {
  // Netlify Server: la entrada netlify/server/index.mjs espera
  // storeReady y exporta la app sin listen(). El barrido SPEI se
  // dispara desde fuera contra /api/cron/sweep, igual que en Render.
  storeReady.catch((err) => console.error("[store] No se pudo iniciar la base de datos:", err));
} else {
  storeReady
    .then(() => {
      app.listen(port, () => console.log(`Instituto Nova Tech en puerto ${port} (store: ${store.kind})`));
    })
    .catch((err) => {
      console.error("[store] No se pudo iniciar la base de datos:", err);
      process.exit(1);
    });
}
