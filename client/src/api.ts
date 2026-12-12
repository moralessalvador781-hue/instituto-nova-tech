// Cliente HTTP de Instituto Nova Tech (habla con /api del servidor).
export interface SaleState {
  ok: boolean;
  saleMode: boolean;
  prices: { monthly: number; lifetime: number; english: number };
  whatsapp: string;
  bank: string | null;
  holder: string | null;
  clabe: string | null;
  stripeLinkMonthly: string | null;
  stripeLinkLifetime: string | null;
  stripeLinkEnglish: string | null;
  hasPin: boolean;
  isCreator?: boolean;
  kind?: string | null;
  englishExtra?: boolean;
  error?: string;
}

export interface ProgressData {
  ok: boolean;
  email: string;
  kind: string;
  englishExtra: boolean;
  profile: { name: string | null; goal: string | null; dailyMinutes: number } | null;
  completedLessons: string[];
  quiz: Record<string, { score: number | null; total: number | null }>;
  todayMinutes: number;
  streak: number;
  projects: { projectId: string; draft: string | null; review: { score: number; verdict: string | null; strengths: string[]; improvements: string[]; nextStep: string | null; reviewedAt: string | null } | null }[];
  conclusion: string | null;
  certificateIssuedAt: string | null;
  applications: { company: string; role: string; createdAt: string }[];
  jobChecks: Record<string, boolean>;
  refundClaims: { details: string; status: string; createdAt: string }[];
  mentorMessages: { role: string; text: string; createdAt: string }[];
  qaBookings: { slot: string; topic: string; question: string; answer: string | null; createdAt: string }[];
}

export interface CreatorStats {
  ok: boolean;
  students: number;
  paymentsTotal: number;
  paymentsConfirmed: number;
  paymentsPending: number;
  activations: number;
  inTrial: number;
  englishActive: number;
  collected: number;
  pendingPayments: { folio: string; email: string; studentName: string | null; kind: string; amount: number; method: string | null }[];
  unprocessedNotices: { amountMxn: number; senderName: string; concept: string; bankReference: string; trackingKey: string }[];
  saleMode: boolean;
  hasClabe: boolean;
  hasStripeLinks: boolean;
}

async function req<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, { ...init, headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) } });
  const data = (await res.json()) as T & { ok?: boolean; error?: string };
  if (!res.ok) throw new Error(data.error ?? `Error ${res.status}`);
  return data;
}

export const api = {
  state: (code?: string, pin?: string) => {
    const q = new URLSearchParams();
    if (code) q.set("code", code);
    if (pin) q.set("pin", pin);
    return req<SaleState>(`/api/state?${q.toString()}`);
  },
  checkAccess: (code: string, pin?: string) => {
    const q = new URLSearchParams({ code });
    if (pin) q.set("pin", pin);
    return req<{ ok: true; kind: string; access: boolean; expiresAt?: string | null; trialEndsAt?: string; englishExtra?: boolean; expired?: boolean; firstUse?: boolean }>(
      `/api/access/check?${q.toString()}`,
    );
  },
  getProgress: (code: string) => req<ProgressData>(`/api/progress?code=${encodeURIComponent(code)}`),
  setLesson: (code: string, lessonId: string, completed: boolean, quizScore?: number | null, quizTotal?: number | null) =>
    req<{ ok: true }>(`/api/progress/lesson`, { method: "POST", body: JSON.stringify({ code, lessonId, completed, quizScore: quizScore ?? null, quizTotal: quizTotal ?? null }) }),
  resetProgress: (code: string) => req<{ ok: true }>(`/api/progress/reset`, { method: "POST", body: JSON.stringify({ code }) }),
  saveProfile: (code: string, name: string, goal: string, dailyMinutes: number) =>
    req<{ ok: true }>(`/api/profile`, { method: "POST", body: JSON.stringify({ code, name, goal, dailyMinutes }) }),
  logStudy: (code: string, minutes: number) =>
    req<{ ok: true; todayMinutes: number; streak: number }>(`/api/study/log`, { method: "POST", body: JSON.stringify({ code, minutes }) }),
  askMentor: (code: string, message: string, nextLessonTitle?: string) =>
    req<{ ok: true; answer: string }>(`/api/mentor/ask`, { method: "POST", body: JSON.stringify({ code, message, nextLessonTitle }) }),
  bookQa: (code: string, topic: string, question: string) =>
    req<{ ok: true; booking: { slot: string; topic: string; question: string; answer: string | null } }>(`/api/mentor/qa`, { method: "POST", body: JSON.stringify({ code, topic, question }) }),
  listCommunity: () => req<{ ok: true; posts: { name: string; text: string; createdAt: string }[] }>(`/api/community`),
  postCommunity: (code: string, name: string, message: string) =>
    req<{ ok: true }>(`/api/community`, { method: "POST", body: JSON.stringify({ code, name, message }) }),
  saveSubmission: (code: string, projectId: string, draft: string) =>
    req<{ ok: true }>(`/api/projects/submission`, { method: "POST", body: JSON.stringify({ code, projectId, draft }) }),
  reviewProject: (code: string, projectId: string, title: string, submission: string) =>
    req<{ ok: true; review: { score: number; verdict: string | null; strengths: string[]; improvements: string[]; nextStep: string | null } }>(
      `/api/projects/review`,
      { method: "POST", body: JSON.stringify({ code, projectId, title, submission }) },
    ),
  saveNote: (code: string, text: string) => req<{ ok: true }>(`/api/notes`, { method: "POST", body: JSON.stringify({ code, text }) }),
  setCheck: (code: string, itemId: string, checked: boolean) =>
    req<{ ok: true }>(`/api/employment/check`, { method: "POST", body: JSON.stringify({ code, itemId, checked }) }),
  addApplication: (code: string, company: string, role: string) =>
    req<{ ok: true }>(`/api/employment/applications`, { method: "POST", body: JSON.stringify({ code, company, role }) }),
  issueCertificate: (code: string) => req<{ ok: true; issuedAt: string }>(`/api/certificate/issue`, { method: "POST", body: JSON.stringify({ code }) }),
  claimRefund: (code: string, email: string, details: string) =>
    req<{ ok: true; status: string; message: string }>(`/api/refund/claim`, { method: "POST", body: JSON.stringify({ code, email, details }) }),
  reportPayment: (email: string, studentName: string, kind: "monthly" | "lifetime" | "english", method: "spei" | "stripe", englishExtra = false) =>
    req<{ ok: true; folio: string; amount: number; concept: string; clabe: string | null; bank: string | null; holder: string | null; stripeLink: string | null; message: string }>(
      "/api/payments/report",
      { method: "POST", body: JSON.stringify({ email, studentName, kind, method, englishExtra }) },
    ),
  paymentStatus: (folio: string, email: string) =>
    req<{ ok: true; status: string; kind: string; amount: number; accessCode: string | null }>(
      `/api/payments/status?folio=${encodeURIComponent(folio)}&email=${encodeURIComponent(email)}`,
    ),
  paymentsByEmail: (email: string) =>
    req<{
      ok: true;
      payments: { folio: string; kind: string; amount: number; status: string; accessCode: string | null }[];
      codes: { code: string; kind: string; englishExtra: boolean; expiresAt: string | null; firstUsedAt: string | null }[];
    }>(`/api/payments/by-email?email=${encodeURIComponent(email)}`),
  creatorStats: (pin: string) => req<CreatorStats>(`/api/creator/stats?pin=${encodeURIComponent(pin)}`),
  creatorPayments: (pin: string) =>
    req<{ ok: true; payments: { folio: string; email: string; studentName: string | null; kind: string; amount: number; method: string | null; status: string; accessCode: string | null; englishExtra: boolean; createdAt: string }[] }>(
      `/api/creator/payments?pin=${encodeURIComponent(pin)}`,
    ),
  decidePayment: (pin: string, folio: string, decision: "confirm" | "reject") =>
    req<{ ok: true; code?: string; status?: string }>(`/api/payments/decide`, { method: "POST", body: JSON.stringify({ pin, folio, decision }) }),
  saveSaleSettings: (body: Record<string, unknown>) =>
    req<{ ok: true; saleMode: boolean; hasClabe: boolean; hasStripeLinks: boolean }>(`/api/creator/sale-settings`, {
      method: "POST",
      body: JSON.stringify(body),
    }),
};
