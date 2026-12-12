// Instituto Nova Tech — capa de datos.
// Dos implementaciones del mismo contrato:
//   - PgStore: Postgres en Neon (producción en Render, DATABASE_URL).
//   - MemoryStore: en memoria, solo cuando no hay DATABASE_URL
//     (desarrollo y pruebas locales; se anuncia en el log al arrancar).
// Las rutas usan solo este contrato, así que el comportamiento es el
// mismo con o sin base de datos.
// El alumno se identifica por su correo (el mismo con el que pagó);
// el código de acceso es la llave de entrada.
import pg from "pg";

export type Profile = {
  email: string;
  name: string | null;
  goal: string | null;
  dailyMinutes: number;
  createdAt: string;
  updatedAt: string;
};

export type ProgressRow = {
  email: string;
  lessonId: string;
  completed: boolean;
  quizScore: number | null;
  quizTotal: number | null;
  updatedAt: string;
};

export type StudyDay = { email: string; day: string; minutes: number };

export type ProjectRow = {
  email: string;
  projectId: string;
  draft: string | null;
  reviewScore: number | null;
  reviewVerdict: string | null;
  reviewStrengths: string[];
  reviewImprovements: string[];
  reviewNextStep: string | null;
  reviewedAt: string | null;
  updatedAt: string;
};

export type MentorMessage = { id: number; email: string; role: string; text: string; createdAt: string };

export type QaBooking = {
  id: number;
  email: string;
  slot: string;
  topic: string;
  question: string;
  answer: string | null;
  createdAt: string;
};

export type CommunityPost = { id: number; email: string; name: string; text: string; createdAt: string };

export type Application = { id: number; email: string; company: string; role: string; createdAt: string };

export type JobCheck = { email: string; itemId: string; checked: boolean };

export type RefundClaim = { id: number; email: string; details: string; status: string; createdAt: string };

export type Certificate = { email: string; issuedAt: string };

export type Conclusion = { email: string; text: string; updatedAt: string };

export type Payment = {
  id: number;
  folio: string;
  email: string;
  studentName: string | null;
  kind: string; // monthly | lifetime | english
  amount: number; // MXN enteros (2300 / 14700 / 500; +500 si suma inglés intermedio)
  method: string | null; // spei | stripe
  status: string; // pending | confirmed | rejected
  accessCode: string | null;
  englishExtra: boolean;
  createdAt: string;
};

export type AccessCode = {
  id: number;
  code: string;
  email: string;
  kind: string; // monthly | lifetime | english
  englishExtra: boolean;
  expiresAt: string | null;
  firstUsedAt: string | null;
  createdAt: string;
};

export type SaleSettings = {
  id: number;
  clabe: string | null;
  bank: string | null;
  holder: string | null;
  stripeLinkMonthly: string | null;
  stripeLinkLifetime: string | null;
  stripeLinkEnglish: string | null;
  whatsapp: string | null;
  saleMode: boolean;
  creatorPinHash: string | null;
  updatedAt: string;
};

export type BankNotice = {
  id: number;
  messageId: string;
  amountMxn: number;
  concept: string;
  senderName: string;
  bankReference: string;
  trackingKey: string;
  movementId: string;
  processed: boolean;
  createdAt: string;
};

export interface Store {
  readonly kind: "pg" | "memory";
  init(): Promise<void>;
  // Perfil del alumno
  getProfile(email: string): Promise<Profile | null>;
  saveProfile(email: string, patch: { name?: string | null; goal?: string | null; dailyMinutes?: number }): Promise<Profile>;
  countProfiles(): Promise<number>;
  // Avance
  getProgress(email: string): Promise<ProgressRow[]>;
  setLesson(email: string, lessonId: string, completed: boolean, quizScore: number | null, quizTotal: number | null): Promise<ProgressRow>;
  clearProgress(email: string): Promise<void>;
  // Estudio y racha
  logStudy(email: string, day: string, minutes: number): Promise<number>; // devuelve el total del día
  getStudyMinutes(email: string, day: string): Promise<number>;
  listStudyDays(email: string): Promise<StudyDay[]>;
  // Proyectos
  saveProjectDraft(email: string, projectId: string, draft: string): Promise<ProjectRow>;
  saveProjectReview(email: string, projectId: string, review: { score: number; verdict: string; strengths: string[]; improvements: string[]; nextStep: string }): Promise<ProjectRow>;
  getProjects(email: string): Promise<ProjectRow[]>;
  // Mentor
  addMentorMessage(email: string, role: string, text: string): Promise<MentorMessage>;
  listMentorMessages(email: string): Promise<MentorMessage[]>;
  // Sesiones de preguntas
  addQaBooking(email: string, slot: string, topic: string, question: string, answer: string | null): Promise<QaBooking>;
  listQaBookings(email: string): Promise<QaBooking[]>;
  // Comunidad
  addCommunityPost(email: string, name: string, text: string): Promise<CommunityPost>;
  listCommunityPosts(): Promise<CommunityPost[]>;
  // Empleo
  addApplication(email: string, company: string, role: string): Promise<Application>;
  listApplications(email: string): Promise<Application[]>;
  setJobCheck(email: string, itemId: string, checked: boolean): Promise<JobCheck>;
  listJobChecks(email: string): Promise<JobCheck[]>;
  // Garantía
  addRefundClaim(email: string, details: string): Promise<RefundClaim>;
  listRefundClaims(email: string): Promise<RefundClaim[]>;
  // Diploma
  getCertificate(email: string): Promise<Certificate | null>;
  issueCertificate(email: string): Promise<Certificate>;
  // Conclusión del proyecto final
  saveConclusion(email: string, text: string): Promise<Conclusion>;
  getConclusion(email: string): Promise<Conclusion | null>;
  // Pagos
  createPayment(p: Omit<Payment, "id" | "status" | "accessCode" | "createdAt">): Promise<Payment>;
  getPaymentByFolio(folio: string): Promise<Payment | null>;
  listPaymentsByEmail(email: string): Promise<Payment[]>;
  listPayments(status?: string): Promise<Payment[]>;
  updatePayment(id: number, patch: Partial<Pick<Payment, "status" | "accessCode" | "method">>): Promise<Payment | null>;
  // Códigos de acceso
  createAccessCode(code: string, email: string, kind: string, englishExtra: boolean, expiresAt: string | null): Promise<AccessCode>;
  getAccessCode(code: string): Promise<AccessCode | null>;
  markCodeUsed(code: string, firstUsedAt: string, expiresAt: string | null): Promise<void>;
  setCodeEnglishExtra(code: string, value: boolean): Promise<void>;
  listAccessCodesByEmail(email: string): Promise<AccessCode[]>;
  listAccessCodes(): Promise<AccessCode[]>;
  // Configuración de venta
  getSaleSettings(): Promise<SaleSettings>;
  saveSaleSettings(patch: Partial<Omit<SaleSettings, "id" | "updatedAt">>): Promise<SaleSettings>;
  // Avisos SPEI (para no procesar dos veces el mismo correo)
  getBankNotice(messageId: string): Promise<BankNotice | null>;
  saveBankNotice(n: Omit<BankNotice, "id" | "processed" | "createdAt">): Promise<BankNotice>;
  markBankNoticeProcessed(id: number): Promise<void>;
  listUnprocessedNotices(): Promise<BankNotice[]>;
  // Estadísticas del creador
  countPayments(status?: string): Promise<number>;
  sumConfirmedPayments(): Promise<number>;
}

function nowIso(): string {
  return new Date().toISOString();
}

// ---------------- Implementación en memoria ----------------

class MemoryStore implements Store {
  readonly kind = "memory" as const;
  private profiles: Profile[] = [];
  private progressRows: ProgressRow[] = [];
  private study: StudyDay[] = [];
  private projects: ProjectRow[] = [];
  private mentorMsgs: MentorMessage[] = [];
  private qa: QaBooking[] = [];
  private posts: CommunityPost[] = [];
  private apps: Application[] = [];
  private checks: JobCheck[] = [];
  private claims: RefundClaim[] = [];
  private certs: Certificate[] = [];
  private conclusions: Conclusion[] = [];
  private payments: Payment[] = [];
  private codes: AccessCode[] = [];
  private notices: BankNotice[] = [];
  private settings: SaleSettings = {
    id: 1,
    clabe: null,
    bank: "Spin",
    holder: null,
    stripeLinkMonthly: null,
    stripeLinkLifetime: null,
    stripeLinkEnglish: null,
    whatsapp: "9981838125",
    saleMode: false,
    creatorPinHash: null,
    updatedAt: nowIso(),
  };
  private seq = 1;

  async init(): Promise<void> {}
  private nextId(): number {
    return this.seq++;
  }

  async getProfile(email: string): Promise<Profile | null> {
    return this.profiles.find((x) => x.email === email) ?? null;
  }
  async saveProfile(email: string, patch: { name?: string | null; goal?: string | null; dailyMinutes?: number }): Promise<Profile> {
    let p = this.profiles.find((x) => x.email === email);
    if (!p) {
      p = { email, name: null, goal: null, dailyMinutes: 30, createdAt: nowIso(), updatedAt: nowIso() };
      this.profiles.push(p);
    }
    if (patch.name !== undefined) p.name = patch.name;
    if (patch.goal !== undefined) p.goal = patch.goal;
    if (patch.dailyMinutes !== undefined) p.dailyMinutes = patch.dailyMinutes;
    p.updatedAt = nowIso();
    return { ...p };
  }
  async countProfiles(): Promise<number> {
    return this.profiles.length;
  }

  async getProgress(email: string): Promise<ProgressRow[]> {
    return this.progressRows.filter((x) => x.email === email);
  }
  async setLesson(email: string, lessonId: string, completed: boolean, quizScore: number | null, quizTotal: number | null): Promise<ProgressRow> {
    let r = this.progressRows.find((x) => x.email === email && x.lessonId === lessonId);
    if (!r) {
      r = { email, lessonId, completed, quizScore, quizTotal, updatedAt: nowIso() };
      this.progressRows.push(r);
    } else {
      r.completed = completed;
      if (quizScore !== null) r.quizScore = quizScore;
      if (quizTotal !== null) r.quizTotal = quizTotal;
      r.updatedAt = nowIso();
    }
    return { ...r };
  }
  async clearProgress(email: string): Promise<void> {
    this.progressRows = this.progressRows.filter((x) => x.email !== email);
    this.certs = this.certs.filter((x) => x.email !== email);
    this.conclusions = this.conclusions.filter((x) => x.email !== email);
  }

  async logStudy(email: string, day: string, minutes: number): Promise<number> {
    let d = this.study.find((x) => x.email === email && x.day === day);
    if (!d) {
      d = { email, day, minutes: 0 };
      this.study.push(d);
    }
    d.minutes += minutes;
    return d.minutes;
  }
  async getStudyMinutes(email: string, day: string): Promise<number> {
    return this.study.find((x) => x.email === email && x.day === day)?.minutes ?? 0;
  }
  async listStudyDays(email: string): Promise<StudyDay[]> {
    return this.study.filter((x) => x.email === email).map((x) => ({ ...x }));
  }

  async saveProjectDraft(email: string, projectId: string, draft: string): Promise<ProjectRow> {
    let p = this.projects.find((x) => x.email === email && x.projectId === projectId);
    if (!p) {
      p = { email, projectId, draft, reviewScore: null, reviewVerdict: null, reviewStrengths: [], reviewImprovements: [], reviewNextStep: null, reviewedAt: null, updatedAt: nowIso() };
      this.projects.push(p);
    } else {
      p.draft = draft;
      p.updatedAt = nowIso();
    }
    return { ...p, reviewStrengths: [...p.reviewStrengths], reviewImprovements: [...p.reviewImprovements] };
  }
  async saveProjectReview(email: string, projectId: string, review: { score: number; verdict: string; strengths: string[]; improvements: string[]; nextStep: string }): Promise<ProjectRow> {
    let p = this.projects.find((x) => x.email === email && x.projectId === projectId);
    if (!p) {
      p = { email, projectId, draft: null, reviewScore: null, reviewVerdict: null, reviewStrengths: [], reviewImprovements: [], reviewNextStep: null, reviewedAt: null, updatedAt: nowIso() };
      this.projects.push(p);
    }
    p.reviewScore = review.score;
    p.reviewVerdict = review.verdict;
    p.reviewStrengths = [...review.strengths];
    p.reviewImprovements = [...review.improvements];
    p.reviewNextStep = review.nextStep;
    p.reviewedAt = nowIso();
    p.updatedAt = nowIso();
    return { ...p, reviewStrengths: [...p.reviewStrengths], reviewImprovements: [...p.reviewImprovements] };
  }
  async getProjects(email: string): Promise<ProjectRow[]> {
    return this.projects.filter((x) => x.email === email).map((x) => ({ ...x, reviewStrengths: [...x.reviewStrengths], reviewImprovements: [...x.reviewImprovements] }));
  }

  async addMentorMessage(email: string, role: string, text: string): Promise<MentorMessage> {
    const m: MentorMessage = { id: this.nextId(), email, role, text, createdAt: nowIso() };
    this.mentorMsgs.push(m);
    return m;
  }
  async listMentorMessages(email: string): Promise<MentorMessage[]> {
    return this.mentorMsgs.filter((x) => x.email === email);
  }

  async addQaBooking(email: string, slot: string, topic: string, question: string, answer: string | null): Promise<QaBooking> {
    const q: QaBooking = { id: this.nextId(), email, slot, topic, question, answer, createdAt: nowIso() };
    this.qa.push(q);
    return q;
  }
  async listQaBookings(email: string): Promise<QaBooking[]> {
    return this.qa.filter((x) => x.email === email);
  }

  async addCommunityPost(email: string, name: string, text: string): Promise<CommunityPost> {
    const p: CommunityPost = { id: this.nextId(), email, name, text, createdAt: nowIso() };
    this.posts.push(p);
    return p;
  }
  async listCommunityPosts(): Promise<CommunityPost[]> {
    return [...this.posts].sort((a, b) => b.id - a.id).slice(0, 50);
  }

  async addApplication(email: string, company: string, role: string): Promise<Application> {
    const a: Application = { id: this.nextId(), email, company, role, createdAt: nowIso() };
    this.apps.push(a);
    return a;
  }
  async listApplications(email: string): Promise<Application[]> {
    return this.apps.filter((x) => x.email === email).sort((a, b) => b.id - a.id);
  }

  async setJobCheck(email: string, itemId: string, checked: boolean): Promise<JobCheck> {
    let c = this.checks.find((x) => x.email === email && x.itemId === itemId);
    if (!c) {
      c = { email, itemId, checked };
      this.checks.push(c);
    } else c.checked = checked;
    return { ...c };
  }
  async listJobChecks(email: string): Promise<JobCheck[]> {
    return this.checks.filter((x) => x.email === email).map((x) => ({ ...x }));
  }

  async addRefundClaim(email: string, details: string): Promise<RefundClaim> {
    const c: RefundClaim = { id: this.nextId(), email, details, status: "pending", createdAt: nowIso() };
    this.claims.push(c);
    return c;
  }
  async listRefundClaims(email: string): Promise<RefundClaim[]> {
    return this.claims.filter((x) => x.email === email);
  }

  async getCertificate(email: string): Promise<Certificate | null> {
    return this.certs.find((x) => x.email === email) ?? null;
  }
  async issueCertificate(email: string): Promise<Certificate> {
    let c = this.certs.find((x) => x.email === email);
    if (!c) {
      c = { email, issuedAt: nowIso() };
      this.certs.push(c);
    }
    return { ...c };
  }

  async saveConclusion(email: string, text: string): Promise<Conclusion> {
    let c = this.conclusions.find((x) => x.email === email);
    if (!c) {
      c = { email, text, updatedAt: nowIso() };
      this.conclusions.push(c);
    } else {
      c.text = text;
      c.updatedAt = nowIso();
    }
    return { ...c };
  }
  async getConclusion(email: string): Promise<Conclusion | null> {
    return this.conclusions.find((x) => x.email === email) ?? null;
  }

  async createPayment(p: Omit<Payment, "id" | "status" | "accessCode" | "createdAt">): Promise<Payment> {
    const pay: Payment = { ...p, id: this.nextId(), status: "pending", accessCode: null, createdAt: nowIso() };
    this.payments.push(pay);
    return pay;
  }
  async getPaymentByFolio(folio: string): Promise<Payment | null> {
    return this.payments.find((x) => x.folio === folio) ?? null;
  }
  async listPaymentsByEmail(email: string): Promise<Payment[]> {
    return this.payments.filter((x) => x.email.toLowerCase() === email.toLowerCase());
  }
  async listPayments(status?: string): Promise<Payment[]> {
    return status ? this.payments.filter((x) => x.status === status) : [...this.payments];
  }
  async updatePayment(id: number, patch: Partial<Pick<Payment, "status" | "accessCode" | "method">>): Promise<Payment | null> {
    const p = this.payments.find((x) => x.id === id);
    if (!p) return null;
    Object.assign(p, patch);
    return p;
  }

  async createAccessCode(code: string, email: string, kind: string, englishExtra: boolean, expiresAt: string | null): Promise<AccessCode> {
    const c: AccessCode = { id: this.nextId(), code, email, kind, englishExtra, expiresAt, firstUsedAt: null, createdAt: nowIso() };
    this.codes.push(c);
    return c;
  }
  async getAccessCode(code: string): Promise<AccessCode | null> {
    return this.codes.find((x) => x.code === code) ?? null;
  }
  async markCodeUsed(code: string, firstUsedAt: string, expiresAt: string | null): Promise<void> {
    const c = this.codes.find((x) => x.code === code);
    if (c) {
      c.firstUsedAt = firstUsedAt;
      if (expiresAt) c.expiresAt = expiresAt;
    }
  }
  async setCodeEnglishExtra(code: string, value: boolean): Promise<void> {
    const c = this.codes.find((x) => x.code === code);
    if (c) c.englishExtra = value;
  }
  async listAccessCodesByEmail(email: string): Promise<AccessCode[]> {
    return this.codes.filter((x) => x.email.toLowerCase() === email.toLowerCase());
  }
  async listAccessCodes(): Promise<AccessCode[]> {
    return [...this.codes];
  }

  async getSaleSettings(): Promise<SaleSettings> {
    return { ...this.settings };
  }
  async saveSaleSettings(patch: Partial<Omit<SaleSettings, "id" | "updatedAt">>): Promise<SaleSettings> {
    Object.assign(this.settings, patch, { updatedAt: nowIso() });
    return { ...this.settings };
  }

  async getBankNotice(messageId: string): Promise<BankNotice | null> {
    return this.notices.find((x) => x.messageId === messageId) ?? null;
  }
  async saveBankNotice(n: Omit<BankNotice, "id" | "processed" | "createdAt">): Promise<BankNotice> {
    const row: BankNotice = { ...n, id: this.nextId(), processed: false, createdAt: nowIso() };
    this.notices.push(row);
    return row;
  }
  async markBankNoticeProcessed(id: number): Promise<void> {
    const n = this.notices.find((x) => x.id === id);
    if (n) n.processed = true;
  }
  async listUnprocessedNotices(): Promise<BankNotice[]> {
    return this.notices.filter((x) => !x.processed);
  }

  async countPayments(status?: string): Promise<number> {
    return status ? this.payments.filter((x) => x.status === status).length : this.payments.length;
  }
  async sumConfirmedPayments(): Promise<number> {
    return this.payments.filter((x) => x.status === "confirmed").reduce((a, p) => a + p.amount, 0);
  }
}

// ---------------- Implementación Postgres ----------------

const iso = (v: unknown): string | null => (v instanceof Date ? v.toISOString() : (v as string | null));

class PgStore implements Store {
  readonly kind = "pg" as const;
  private pool: pg.Pool;

  constructor(connectionString: string) {
    this.pool = new pg.Pool({ connectionString, max: 5, ssl: { rejectUnauthorized: false } });
  }

  async init(): Promise<void> {
    await this.pool.query("SELECT 1");
  }

  private async q<T>(sql: string, params: unknown[] = []): Promise<T[]> {
    const { rows } = await this.pool.query(sql, params);
    return rows as T[];
  }

  async getProfile(email: string): Promise<Profile | null> {
    const rows = await this.q<Record<string, unknown>>("SELECT email, name, goal, daily_minutes, created_at, updated_at FROM profiles WHERE email = $1", [email]);
    const r = rows[0];
    if (!r) return null;
    return { email: r.email as string, name: r.name as string | null, goal: r.goal as string | null, dailyMinutes: r.daily_minutes as number, createdAt: iso(r.created_at)!, updatedAt: iso(r.updated_at)! };
  }
  async saveProfile(email: string, patch: { name?: string | null; goal?: string | null; dailyMinutes?: number }): Promise<Profile> {
    const cur = await this.getProfile(email);
    const name = patch.name !== undefined ? patch.name : cur?.name ?? null;
    const goal = patch.goal !== undefined ? patch.goal : cur?.goal ?? null;
    const dailyMinutes = patch.dailyMinutes !== undefined ? patch.dailyMinutes : cur?.dailyMinutes ?? 30;
    await this.q(
      "INSERT INTO profiles (email, name, goal, daily_minutes) VALUES ($1,$2,$3,$4) ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, goal = EXCLUDED.goal, daily_minutes = EXCLUDED.daily_minutes, updated_at = now()",
      [email, name, goal, dailyMinutes],
    );
    return (await this.getProfile(email))!;
  }
  async countProfiles(): Promise<number> {
    const rows = await this.q<{ n: number }>("SELECT COUNT(*)::int AS n FROM profiles");
    return rows[0]?.n ?? 0;
  }

  async getProgress(email: string): Promise<ProgressRow[]> {
    const rows = await this.q<Record<string, unknown>>("SELECT email, lesson_id, completed, quiz_score, quiz_total, updated_at FROM progress WHERE email = $1 ORDER BY lesson_id", [email]);
    return rows.map((r) => ({ email: r.email as string, lessonId: r.lesson_id as string, completed: r.completed as boolean, quizScore: r.quiz_score as number | null, quizTotal: r.quiz_total as number | null, updatedAt: iso(r.updated_at)! }));
  }
  async setLesson(email: string, lessonId: string, completed: boolean, quizScore: number | null, quizTotal: number | null): Promise<ProgressRow> {
    const rows = await this.q<Record<string, unknown>>(
      "INSERT INTO progress (email, lesson_id, completed, quiz_score, quiz_total) VALUES ($1,$2,$3,$4,$5) ON CONFLICT (email, lesson_id) DO UPDATE SET completed = EXCLUDED.completed, quiz_score = COALESCE(EXCLUDED.quiz_score, progress.quiz_score), quiz_total = COALESCE(EXCLUDED.quiz_total, progress.quiz_total), updated_at = now() RETURNING email, lesson_id, completed, quiz_score, quiz_total, updated_at",
      [email, lessonId, completed, quizScore, quizTotal],
    );
    const r = rows[0]!;
    return { email: r.email as string, lessonId: r.lesson_id as string, completed: r.completed as boolean, quizScore: r.quiz_score as number | null, quizTotal: r.quiz_total as number | null, updatedAt: iso(r.updated_at)! };
  }
  async clearProgress(email: string): Promise<void> {
    await this.q("DELETE FROM progress WHERE email = $1", [email]);
    await this.q("DELETE FROM certificates WHERE email = $1", [email]);
    await this.q("DELETE FROM conclusions WHERE email = $1", [email]);
  }

  async logStudy(email: string, day: string, minutes: number): Promise<number> {
    const rows = await this.q<{ minutes: number }>(
      "INSERT INTO study_log (email, day, minutes) VALUES ($1,$2,$3) ON CONFLICT (email, day) DO UPDATE SET minutes = study_log.minutes + EXCLUDED.minutes RETURNING minutes",
      [email, day, minutes],
    );
    return rows[0]?.minutes ?? minutes;
  }
  async getStudyMinutes(email: string, day: string): Promise<number> {
    const rows = await this.q<{ minutes: number }>("SELECT minutes FROM study_log WHERE email = $1 AND day = $2", [email, day]);
    return rows[0]?.minutes ?? 0;
  }
  async listStudyDays(email: string): Promise<StudyDay[]> {
    const rows = await this.q<Record<string, unknown>>("SELECT email, day, minutes FROM study_log WHERE email = $1 ORDER BY day", [email]);
    return rows.map((r) => ({ email: r.email as string, day: (r.day as Date).toISOString().slice(0, 10), minutes: r.minutes as number }));
  }

  async saveProjectDraft(email: string, projectId: string, draft: string): Promise<ProjectRow> {
    await this.q(
      "INSERT INTO projects (email, project_id, draft) VALUES ($1,$2,$3) ON CONFLICT (email, project_id) DO UPDATE SET draft = EXCLUDED.draft, updated_at = now()",
      [email, projectId, draft],
    );
    return (await this.getProjects(email)).find((p) => p.projectId === projectId)!;
  }
  async saveProjectReview(email: string, projectId: string, review: { score: number; verdict: string; strengths: string[]; improvements: string[]; nextStep: string }): Promise<ProjectRow> {
    await this.q(
      "INSERT INTO projects (email, project_id, review_score, review_verdict, review_strengths, review_improvements, review_next_step, reviewed_at) VALUES ($1,$2,$3,$4,$5,$6,$7,now()) ON CONFLICT (email, project_id) DO UPDATE SET review_score = EXCLUDED.review_score, review_verdict = EXCLUDED.review_verdict, review_strengths = EXCLUDED.review_strengths, review_improvements = EXCLUDED.review_improvements, review_next_step = EXCLUDED.review_next_step, reviewed_at = now(), updated_at = now()",
      [email, projectId, review.score, review.verdict, JSON.stringify(review.strengths), JSON.stringify(review.improvements), review.nextStep],
    );
    return (await this.getProjects(email)).find((p) => p.projectId === projectId)!;
  }
  async getProjects(email: string): Promise<ProjectRow[]> {
    const rows = await this.q<Record<string, unknown>>("SELECT email, project_id, draft, review_score, review_verdict, review_strengths, review_improvements, review_next_step, reviewed_at, updated_at FROM projects WHERE email = $1 ORDER BY project_id", [email]);
    return rows.map((r) => ({
      email: r.email as string,
      projectId: r.project_id as string,
      draft: r.draft as string | null,
      reviewScore: r.review_score as number | null,
      reviewVerdict: r.review_verdict as string | null,
      reviewStrengths: r.review_strengths ? (JSON.parse(r.review_strengths as string) as string[]) : [],
      reviewImprovements: r.review_improvements ? (JSON.parse(r.review_improvements as string) as string[]) : [],
      reviewNextStep: r.review_next_step as string | null,
      reviewedAt: iso(r.reviewed_at),
      updatedAt: iso(r.updated_at)!,
    }));
  }

  async addMentorMessage(email: string, role: string, text: string): Promise<MentorMessage> {
    const rows = await this.q<Record<string, unknown>>("INSERT INTO mentor_messages (email, role, text) VALUES ($1,$2,$3) RETURNING id, email, role, text, created_at", [email, role, text]);
    const r = rows[0]!;
    return { id: r.id as number, email: r.email as string, role: r.role as string, text: r.text as string, createdAt: iso(r.created_at)! };
  }
  async listMentorMessages(email: string): Promise<MentorMessage[]> {
    const rows = await this.q<Record<string, unknown>>("SELECT id, email, role, text, created_at FROM mentor_messages WHERE email = $1 ORDER BY id", [email]);
    return rows.map((r) => ({ id: r.id as number, email: r.email as string, role: r.role as string, text: r.text as string, createdAt: iso(r.created_at)! }));
  }

  async addQaBooking(email: string, slot: string, topic: string, question: string, answer: string | null): Promise<QaBooking> {
    const rows = await this.q<Record<string, unknown>>("INSERT INTO qa_bookings (email, slot, topic, question, answer) VALUES ($1,$2,$3,$4,$5) RETURNING id, email, slot, topic, question, answer, created_at", [email, slot, topic, question, answer]);
    const r = rows[0]!;
    return { id: r.id as number, email: r.email as string, slot: r.slot as string, topic: r.topic as string, question: r.question as string, answer: r.answer as string | null, createdAt: iso(r.created_at)! };
  }
  async listQaBookings(email: string): Promise<QaBooking[]> {
    const rows = await this.q<Record<string, unknown>>("SELECT id, email, slot, topic, question, answer, created_at FROM qa_bookings WHERE email = $1 ORDER BY id DESC", [email]);
    return rows.map((r) => ({ id: r.id as number, email: r.email as string, slot: r.slot as string, topic: r.topic as string, question: r.question as string, answer: r.answer as string | null, createdAt: iso(r.created_at)! }));
  }

  async addCommunityPost(email: string, name: string, text: string): Promise<CommunityPost> {
    const rows = await this.q<Record<string, unknown>>("INSERT INTO community_posts (email, name, text) VALUES ($1,$2,$3) RETURNING id, email, name, text, created_at", [email, name, text]);
    const r = rows[0]!;
    return { id: r.id as number, email: r.email as string, name: r.name as string, text: r.text as string, createdAt: iso(r.created_at)! };
  }
  async listCommunityPosts(): Promise<CommunityPost[]> {
    const rows = await this.q<Record<string, unknown>>("SELECT id, email, name, text, created_at FROM community_posts ORDER BY id DESC LIMIT 50", []);
    return rows.map((r) => ({ id: r.id as number, email: r.email as string, name: r.name as string, text: r.text as string, createdAt: iso(r.created_at)! }));
  }

  async addApplication(email: string, company: string, role: string): Promise<Application> {
    const rows = await this.q<Record<string, unknown>>("INSERT INTO applications (email, company, role) VALUES ($1,$2,$3) RETURNING id, email, company, role, created_at", [email, company, role]);
    const r = rows[0]!;
    return { id: r.id as number, email: r.email as string, company: r.company as string, role: r.role as string, createdAt: iso(r.created_at)! };
  }
  async listApplications(email: string): Promise<Application[]> {
    const rows = await this.q<Record<string, unknown>>("SELECT id, email, company, role, created_at FROM applications WHERE email = $1 ORDER BY id DESC", [email]);
    return rows.map((r) => ({ id: r.id as number, email: r.email as string, company: r.company as string, role: r.role as string, createdAt: iso(r.created_at)! }));
  }

  async setJobCheck(email: string, itemId: string, checked: boolean): Promise<JobCheck> {
    await this.q(
      "INSERT INTO job_checks (email, item_id, checked) VALUES ($1,$2,$3) ON CONFLICT (email, item_id) DO UPDATE SET checked = EXCLUDED.checked, updated_at = now()",
      [email, itemId, checked],
    );
    return { email, itemId, checked };
  }
  async listJobChecks(email: string): Promise<JobCheck[]> {
    const rows = await this.q<Record<string, unknown>>("SELECT email, item_id, checked FROM job_checks WHERE email = $1", [email]);
    return rows.map((r) => ({ email: r.email as string, itemId: r.item_id as string, checked: r.checked as boolean }));
  }

  async addRefundClaim(email: string, details: string): Promise<RefundClaim> {
    const rows = await this.q<Record<string, unknown>>("INSERT INTO refund_claims (email, details) VALUES ($1,$2) RETURNING id, email, details, status, created_at", [email, details]);
    const r = rows[0]!;
    return { id: r.id as number, email: r.email as string, details: r.details as string, status: r.status as string, createdAt: iso(r.created_at)! };
  }
  async listRefundClaims(email: string): Promise<RefundClaim[]> {
    const rows = await this.q<Record<string, unknown>>("SELECT id, email, details, status, created_at FROM refund_claims WHERE email = $1 ORDER BY id DESC", [email]);
    return rows.map((r) => ({ id: r.id as number, email: r.email as string, details: r.details as string, status: r.status as string, createdAt: iso(r.created_at)! }));
  }

  async getCertificate(email: string): Promise<Certificate | null> {
    const rows = await this.q<Record<string, unknown>>("SELECT email, issued_at FROM certificates WHERE email = $1", [email]);
    const r = rows[0];
    if (!r) return null;
    return { email: r.email as string, issuedAt: iso(r.issued_at)! };
  }
  async issueCertificate(email: string): Promise<Certificate> {
    await this.q("INSERT INTO certificates (email) VALUES ($1) ON CONFLICT (email) DO NOTHING", [email]);
    return (await this.getCertificate(email))!;
  }

  async saveConclusion(email: string, text: string): Promise<Conclusion> {
    const rows = await this.q<Record<string, unknown>>(
      "INSERT INTO conclusions (email, text) VALUES ($1,$2) ON CONFLICT (email) DO UPDATE SET text = EXCLUDED.text, updated_at = now() RETURNING email, text, updated_at",
      [email, text],
    );
    const r = rows[0]!;
    return { email: r.email as string, text: r.text as string, updatedAt: iso(r.updated_at)! };
  }
  async getConclusion(email: string): Promise<Conclusion | null> {
    const rows = await this.q<Record<string, unknown>>("SELECT email, text, updated_at FROM conclusions WHERE email = $1", [email]);
    const r = rows[0];
    if (!r) return null;
    return { email: r.email as string, text: r.text as string, updatedAt: iso(r.updated_at)! };
  }

  private mapPayment(r: Record<string, unknown>): Payment {
    return { id: r.id as number, folio: r.folio as string, email: r.email as string, studentName: r.student_name as string | null, kind: r.kind as string, amount: r.amount as number, method: r.method as string | null, status: r.status as string, accessCode: r.access_code as string | null, englishExtra: r.english_extra as boolean, createdAt: iso(r.created_at)! };
  }
  async createPayment(p: Omit<Payment, "id" | "status" | "accessCode" | "createdAt">): Promise<Payment> {
    const rows = await this.q<Record<string, unknown>>(
      "INSERT INTO payments (folio, email, student_name, kind, amount, method, status, english_extra) VALUES ($1,$2,$3,$4,$5,$6,'pending',$7) RETURNING id, folio, email, student_name, kind, amount, method, status, access_code, english_extra, created_at",
      [p.folio, p.email, p.studentName, p.kind, p.amount, p.method, p.englishExtra],
    );
    return this.mapPayment(rows[0]!);
  }
  async getPaymentByFolio(folio: string): Promise<Payment | null> {
    const rows = await this.q<Record<string, unknown>>("SELECT id, folio, email, student_name, kind, amount, method, status, access_code, english_extra, created_at FROM payments WHERE folio = $1", [folio]);
    if (!rows[0]) return null;
    return this.mapPayment(rows[0]);
  }
  async listPaymentsByEmail(email: string): Promise<Payment[]> {
    const rows = await this.q<Record<string, unknown>>("SELECT id, folio, email, student_name, kind, amount, method, status, access_code, english_extra, created_at FROM payments WHERE lower(email) = lower($1) ORDER BY id DESC", [email]);
    return rows.map((r) => this.mapPayment(r));
  }
  async listPayments(status?: string): Promise<Payment[]> {
    const rows = status
      ? await this.q<Record<string, unknown>>("SELECT id, folio, email, student_name, kind, amount, method, status, access_code, english_extra, created_at FROM payments WHERE status = $1 ORDER BY id DESC", [status])
      : await this.q<Record<string, unknown>>("SELECT id, folio, email, student_name, kind, amount, method, status, access_code, english_extra, created_at FROM payments ORDER BY id DESC");
    return rows.map((r) => this.mapPayment(r));
  }
  async updatePayment(id: number, patch: Partial<Pick<Payment, "status" | "accessCode" | "method">>): Promise<Payment | null> {
    const sets: string[] = [];
    const vals: unknown[] = [];
    if (patch.status !== undefined) { vals.push(patch.status); sets.push(`status = $${vals.length}`); }
    if (patch.accessCode !== undefined) { vals.push(patch.accessCode); sets.push(`access_code = $${vals.length}`); }
    if (patch.method !== undefined) { vals.push(patch.method); sets.push(`method = $${vals.length}`); }
    if (sets.length === 0) return null;
    vals.push(id);
    const rows = await this.q<Record<string, unknown>>(
      `UPDATE payments SET ${sets.join(", ")} WHERE id = $${vals.length} RETURNING id, folio, email, student_name, kind, amount, method, status, access_code, english_extra, created_at`,
      vals,
    );
    if (!rows[0]) return null;
    return this.mapPayment(rows[0]);
  }

  private mapCode(r: Record<string, unknown>): AccessCode {
    return { id: r.id as number, code: r.code as string, email: r.email as string, kind: r.kind as string, englishExtra: r.english_extra as boolean, expiresAt: iso(r.expires_at), firstUsedAt: iso(r.first_used_at), createdAt: iso(r.created_at)! };
  }
  async createAccessCode(code: string, email: string, kind: string, englishExtra: boolean, expiresAt: string | null): Promise<AccessCode> {
    const rows = await this.q<Record<string, unknown>>(
      "INSERT INTO access_codes (code, email, kind, english_extra, expires_at) VALUES ($1,$2,$3,$4,$5) RETURNING id, code, email, kind, english_extra, expires_at, first_used_at, created_at",
      [code, email, kind, englishExtra, expiresAt],
    );
    return this.mapCode(rows[0]!);
  }
  async getAccessCode(code: string): Promise<AccessCode | null> {
    const rows = await this.q<Record<string, unknown>>("SELECT id, code, email, kind, english_extra, expires_at, first_used_at, created_at FROM access_codes WHERE code = $1", [code]);
    if (!rows[0]) return null;
    return this.mapCode(rows[0]);
  }
  async markCodeUsed(code: string, firstUsedAt: string, expiresAt: string | null): Promise<void> {
    await this.q(
      "UPDATE access_codes SET first_used_at = COALESCE(first_used_at, $2), expires_at = COALESCE($3, expires_at) WHERE code = $1",
      [code, firstUsedAt, expiresAt],
    );
  }
  async setCodeEnglishExtra(code: string, value: boolean): Promise<void> {
    await this.q("UPDATE access_codes SET english_extra = $2 WHERE code = $1", [code, value]);
  }
  async listAccessCodesByEmail(email: string): Promise<AccessCode[]> {
    const rows = await this.q<Record<string, unknown>>("SELECT id, code, email, kind, english_extra, expires_at, first_used_at, created_at FROM access_codes WHERE lower(email) = lower($1) ORDER BY id DESC", [email]);
    return rows.map((r) => this.mapCode(r));
  }
  async listAccessCodes(): Promise<AccessCode[]> {
    const rows = await this.q<Record<string, unknown>>("SELECT id, code, email, kind, english_extra, expires_at, first_used_at, created_at FROM access_codes ORDER BY id DESC");
    return rows.map((r) => this.mapCode(r));
  }

  private mapSettings(r: Record<string, unknown>): SaleSettings {
    return { id: r.id as number, clabe: r.clabe as string | null, bank: r.bank as string | null, holder: r.holder as string | null, stripeLinkMonthly: r.stripe_link_monthly as string | null, stripeLinkLifetime: r.stripe_link_lifetime as string | null, stripeLinkEnglish: r.stripe_link_english as string | null, whatsapp: r.whatsapp as string | null, saleMode: r.sale_mode as boolean, creatorPinHash: r.creator_pin_hash as string | null, updatedAt: iso(r.updated_at)! };
  }
  async getSaleSettings(): Promise<SaleSettings> {
    const rows = await this.q<Record<string, unknown>>("SELECT id, clabe, bank, holder, stripe_link_monthly, stripe_link_lifetime, stripe_link_english, whatsapp, sale_mode, creator_pin_hash, updated_at FROM sale_settings ORDER BY id LIMIT 1");
    if (!rows[0]) {
      const ins = await this.q<Record<string, unknown>>(
        "INSERT INTO sale_settings (bank, whatsapp, sale_mode) VALUES ('Spin', '9981838125', false) RETURNING id, clabe, bank, holder, stripe_link_monthly, stripe_link_lifetime, stripe_link_english, whatsapp, sale_mode, creator_pin_hash, updated_at",
      );
      return this.mapSettings(ins[0]!);
    }
    return this.mapSettings(rows[0]);
  }
  async saveSaleSettings(patch: Partial<Omit<SaleSettings, "id" | "updatedAt">>): Promise<SaleSettings> {
    const cur = await this.getSaleSettings();
    const sets: string[] = [];
    const vals: unknown[] = [];
    const map: Record<string, string> = {
      clabe: "clabe",
      bank: "bank",
      holder: "holder",
      stripeLinkMonthly: "stripe_link_monthly",
      stripeLinkLifetime: "stripe_link_lifetime",
      stripeLinkEnglish: "stripe_link_english",
      whatsapp: "whatsapp",
      saleMode: "sale_mode",
      creatorPinHash: "creator_pin_hash",
    };
    for (const [key, col] of Object.entries(map)) {
      const v = (patch as Record<string, unknown>)[key];
      if (v !== undefined) {
        vals.push(v);
        sets.push(`${col} = $${vals.length}`);
      }
    }
    if (sets.length > 0) {
      vals.push(cur.id);
      await this.q(`UPDATE sale_settings SET ${sets.join(", ")}, updated_at = now() WHERE id = $${vals.length}`, vals);
    }
    return this.getSaleSettings();
  }

  private mapNotice(r: Record<string, unknown>): BankNotice {
    return { id: r.id as number, messageId: r.message_id as string, amountMxn: r.amount_mxn as number, concept: r.concept as string, senderName: r.sender_name as string, bankReference: r.bank_reference as string, trackingKey: r.tracking_key as string, movementId: r.movement_id as string, processed: r.processed as boolean, createdAt: iso(r.created_at)! };
  }
  async getBankNotice(messageId: string): Promise<BankNotice | null> {
    const rows = await this.q<Record<string, unknown>>("SELECT id, message_id, amount_mxn, concept, sender_name, bank_reference, tracking_key, movement_id, processed, created_at FROM bank_notifications WHERE message_id = $1", [messageId]);
    if (!rows[0]) return null;
    return this.mapNotice(rows[0]);
  }
  async saveBankNotice(n: Omit<BankNotice, "id" | "processed" | "createdAt">): Promise<BankNotice> {
    const rows = await this.q<Record<string, unknown>>(
      "INSERT INTO bank_notifications (message_id, amount_mxn, concept, sender_name, bank_reference, tracking_key, movement_id) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id, message_id, amount_mxn, concept, sender_name, bank_reference, tracking_key, movement_id, processed, created_at",
      [n.messageId, n.amountMxn, n.concept, n.senderName, n.bankReference, n.trackingKey, n.movementId],
    );
    return this.mapNotice(rows[0]!);
  }
  async markBankNoticeProcessed(id: number): Promise<void> {
    await this.q("UPDATE bank_notifications SET processed = true WHERE id = $1", [id]);
  }
  async listUnprocessedNotices(): Promise<BankNotice[]> {
    const rows = await this.q<Record<string, unknown>>("SELECT id, message_id, amount_mxn, concept, sender_name, bank_reference, tracking_key, movement_id, processed, created_at FROM bank_notifications WHERE processed = false ORDER BY id");
    return rows.map((r) => this.mapNotice(r));
  }

  async countPayments(status?: string): Promise<number> {
    const rows = status
      ? await this.q<{ n: number }>("SELECT COUNT(*)::int AS n FROM payments WHERE status = $1", [status])
      : await this.q<{ n: number }>("SELECT COUNT(*)::int AS n FROM payments");
    return rows[0]?.n ?? 0;
  }
  async sumConfirmedPayments(): Promise<number> {
    const rows = await this.q<{ n: number }>("SELECT COALESCE(SUM(amount),0)::int AS n FROM payments WHERE status = 'confirmed'");
    return rows[0]?.n ?? 0;
  }
}

export function createStore(): Store {
  const url = process.env.DATABASE_URL;
  if (url) return new PgStore(url);
  console.warn("[store] Sin DATABASE_URL: usando memoria (solo desarrollo/pruebas, los datos no se guardan).");
  return new MemoryStore();
}
