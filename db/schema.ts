// Instituto Nova Tech — esquema de base de datos (Drizzle ORM + Postgres/Neon).
// Refleja las 25 acciones de la app original (analisis-de-datos-desde-cero).
import { pgTable, serial, text, integer, boolean, timestamp, date } from "drizzle-orm/pg-core";

// Perfil del alumno (expediente): se identifica por su correo (el mismo
// con el que pagó). Nombre, meta y minutos de estudio al día.
export const profiles = pgTable("profiles", {
  email: text("email").primaryKey(),
  name: text("name"),
  goal: text("goal"),
  dailyMinutes: integer("daily_minutes").default(30).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Avance por lección: terminada + nota del cuestionario (0-3).
export const progress = pgTable("progress", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  lessonId: text("lesson_id").notNull(),
  completed: boolean("completed").default(false).notNull(),
  quizScore: integer("quiz_score"),
  quizTotal: integer("quiz_total"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Registro de estudio por día (para la racha del mentor).
export const studyLog = pgTable("study_log", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  day: date("day").notNull(),
  minutes: integer("minutes").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Proyectos: borrador + revisión del mentor (nota 0-100).
export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  projectId: text("project_id").notNull(),
  draft: text("draft"),
  reviewScore: integer("review_score"),
  reviewVerdict: text("review_verdict"),
  reviewStrengths: text("review_strengths"), // JSON: string[]
  reviewImprovements: text("review_improvements"), // JSON: string[]
  reviewNextStep: text("review_next_step"),
  reviewedAt: timestamp("reviewed_at"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Mensajes del chat con el mentor (alumno y mentor).
export const mentorMessages = pgTable("mentor_messages", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  role: text("role").notNull(), // user | mentor
  text: text("text").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Sesiones semanales de preguntas (reserva + respuesta del mentor).
export const qaBookings = pgTable("qa_bookings", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  slot: text("slot").notNull(), // p. ej. "Sesión grupal · jueves, 17 de diciembre · 19:00 (hora CDMX)"
  topic: text("topic").notNull(),
  question: text("question").notNull(),
  answer: text("answer"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Comunidad de alumnos (publicar y listar, máx. 50 visibles).
export const communityPosts = pgTable("community_posts", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  name: text("name").notNull(),
  text: text("text").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Postulaciones a empleo (registro para la garantía).
export const applications = pgTable("applications", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  company: text("company").notNull(),
  role: text("role").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Lista de preparación del plan de empleo (8 casillas).
export const jobChecks = pgTable("job_checks", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  itemId: text("item_id").notNull(),
  checked: boolean("checked").default(false).notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Solicitudes de la garantía de reembolso (revisión manual del creador).
export const refundClaims = pgTable("refund_claims", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  details: text("details").notNull(),
  status: text("status").notNull().default("pending"), // pending | approved | rejected
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Diploma / constancia: fecha de emisión (la primera descarga).
export const certificates = pgTable("certificates", {
  email: text("email").primaryKey(),
  issuedAt: timestamp("issued_at").defaultNow().notNull(),
});

// Conclusión del proyecto final (lección 34).
export const conclusions = pgTable("conclusions", {
  email: text("email").primaryKey(),
  text: text("text").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Pago reportado: mensualidad $2,300 / pago único $14,700 / inglés $500.
export const payments = pgTable("payments", {
  id: serial("id").primaryKey(),
  folio: text("folio").notNull().unique(),
  email: text("email").notNull(),
  studentName: text("student_name"),
  kind: text("kind").notNull(), // monthly | lifetime | english
  amount: integer("amount").notNull(), // MXN enteros (2300 / 14700 / 500, +500 si suma inglés)
  method: text("method"), // spei | stripe
  status: text("status").notNull().default("pending"), // pending | confirmed | rejected
  accessCode: text("access_code"),
  englishExtra: boolean("english_extra").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Código de acceso: mensualidad (30 días desde la primera entrada, con
// prueba gratis de 24 h) o pago único (permanente). englishExtra marca
// que el alumno también tiene el inglés intermedio.
export const accessCodes = pgTable("access_codes", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  email: text("email").notNull(),
  kind: text("kind").notNull(), // monthly | lifetime | english
  englishExtra: boolean("english_extra").default(false).notNull(),
  expiresAt: timestamp("expires_at"),
  firstUsedAt: timestamp("first_used_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Configuración de venta del creador (una sola fila). El PIN se guarda
// con hash scrypt, nunca en claro. La primera vez se crea el PIN.
// CLABE y enlaces Stripe quedan VACÍOS por defecto: el creador los pone
// en su panel. Jamás se inventa una CLABE ni se pegan enlaces en el código.
export const saleSettings = pgTable("sale_settings", {
  id: serial("id").primaryKey(),
  clabe: text("clabe"),
  bank: text("bank"),
  holder: text("holder"),
  stripeLinkMonthly: text("stripe_link_monthly"), // suscripción $2,300
  stripeLinkLifetime: text("stripe_link_lifetime"), // pago único $14,700
  stripeLinkEnglish: text("stripe_link_english"), // inglés intermedio $500/mes
  whatsapp: text("whatsapp"),
  saleMode: boolean("sale_mode").default(false).notNull(),
  creatorPinHash: text("creator_pin_hash"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Avisos SPEI leídos de Gmail (un aviso por mensaje; processed = false
// hasta que el barrido lo case con un pago pendiente o lo decida el creador).
export const bankNotifications = pgTable("bank_notifications", {
  id: serial("id").primaryKey(),
  messageId: text("message_id").notNull().unique(),
  amountMxn: integer("amount_mxn").notNull(),
  concept: text("concept").notNull(),
  senderName: text("sender_name").notNull(),
  bankReference: text("bank_reference").notNull().default(""),
  trackingKey: text("tracking_key").notNull().default(""),
  movementId: text("movement_id").notNull().default(""),
  processed: boolean("processed").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
