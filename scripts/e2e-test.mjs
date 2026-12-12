// Pruebas de punta a punta de Instituto Nova Tech (servidor local, MemoryStore).
// Uso: npm run build && PORT=3002 node server/dist/index.js   (sin DATABASE_URL -> MemoryStore)
//      npm run test:e2e
// PINs y datos SOLO DE PRUEBA, nunca reales. El servidor se levanta aparte.
// El script NO arranca el servidor; solo lo prueba. Salida 0 = todo pasó.
const BASE = process.env.E2E_BASE ?? "http://localhost:3002";
let pass = 0;
let fail = 0;
const ok = (name, cond, extra = "") => {
  if (cond) { pass++; console.log(`  ✓ ${name}`); }
  else { fail++; console.log(`  ✗ ${name} ${extra}`); }
};
const j = async (url, init) => {
  const res = await fetch(url, { ...init, headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) } });
  const text = await res.text();
  let data = null;
  try { data = JSON.parse(text); } catch { /* texto plano */ }
  return { res, data, text };
};

const PIN = "1234"; // PIN de creador SOLO DE PRUEBA
const EMAIL = "alumno@prueba.mx";
const LONG_SUBMISSION =
  "Ventas de 7 días: lunes 820, martes 760, miércoles 910, jueves 1040, viernes 1380, sábado 1960, domingo 1240. " +
  "Total 8110, promedio 1158, mediana 1040, mejor día sábado con 1960. " +
  "Conclusión: el sábado vende casi el doble del promedio; recomiendo tener más producto listo ese día y reforzar el personal el fin de semana.";

console.log("== Salud y venta apagada ==");
{
  const { res, data } = await j(`${BASE}/health`);
  ok("GET /health 200 + ok", res.ok && data?.ok === true);
  const home = await j(`${BASE}/`);
  ok("GET / sirve el cliente compilado", home.res.ok && home.text.includes("Instituto Nova Tech"));
  const st = await j(`${BASE}/api/state`);
  ok("Venta apagada por defecto", st.res.ok && st.data?.saleMode === false && st.data?.prices?.monthly === 2300 && st.data?.prices?.lifetime === 14700 && st.data?.prices?.english === 500);
  ok("Sin CLABE ni enlaces por defecto", st.data?.clabe === null && st.data?.stripeLinkMonthly === null && st.data?.stripeLinkLifetime === null);
}

console.log("== PIN del creador y configuración de venta ==");
{
  const bad = await j(`${BASE}/api/creator/stats?pin=0000`);
  ok("Stats con PIN malo -> 403", bad.res.status === 403);
  const first = await j(`${BASE}/api/creator/sale-settings`, { method: "POST", body: JSON.stringify({ pin: PIN }) });
  ok("Crear primer PIN del creador", first.res.ok && first.data?.ok === true, JSON.stringify(first.data));
  const stats = await j(`${BASE}/api/creator/stats?pin=${PIN}`);
  ok("Stats con PIN bueno", stats.res.ok && stats.data?.ok === true);
  const save = await j(`${BASE}/api/creator/sale-settings`, {
    method: "POST",
    body: JSON.stringify({
      pin: PIN,
      clabe: "123456789012345678",
      bank: "Spin",
      holder: "Titular Prueba",
      stripeLinkMonthly: "https://buy.stripe.com/test-mensual",
      stripeLinkLifetime: "https://buy.stripe.com/test-unico",
      stripeLinkEnglish: "https://buy.stripe.com/test-ingles",
      whatsapp: "9981838125",
      saleMode: true,
    }),
  });
  ok("Guardar configuración de venta", save.res.ok && save.data?.saleMode === true && save.data?.hasClabe === true && save.data?.hasStripeLinks === true, JSON.stringify(save.data));
  const st = await j(`${BASE}/api/state`);
  ok("Venta encendida y con CLABE/enlaces", st.res.ok && st.data?.saleMode === true && st.data?.clabe === "123456789012345678" && st.data?.stripeLinkMonthly === "https://buy.stripe.com/test-mensual");
}

console.log("== Pago por transferencia y por tarjeta ==");
let code = "";
let folioSpei = "";
let folioStripe = "";
{
  const rep = await j(`${BASE}/api/payments/report`, { method: "POST", body: JSON.stringify({ email: EMAIL, studentName: "Alumno Prueba", kind: "monthly", method: "spei" }) });
  ok("Reportar pago mensual por SPEI", rep.res.status === 201 && rep.data?.amount === 2300 && rep.data?.concept === "datos", JSON.stringify(rep.data));
  folioSpei = rep.data.folio;
  const rep2 = await j(`${BASE}/api/payments/report`, { method: "POST", body: JSON.stringify({ email: "otro@prueba.mx", studentName: "Otro Alumno", kind: "lifetime", method: "stripe", englishExtra: true }) });
  ok("Reportar pago único + inglés por tarjeta", rep2.res.status === 201 && rep2.data?.amount === 15200 && rep2.data?.stripeLink === "https://buy.stripe.com/test-unico", JSON.stringify(rep2.data));
  folioStripe = rep2.data.folio;
  const st = await j(`${BASE}/api/payments/status?folio=${folioSpei}&email=${EMAIL}`);
  ok("Pago SPEI queda pendiente", st.res.ok && st.data?.status === "pending");
}

console.log("== Consulta de pago y confirmación ==");
{
  const byEmail = await j(`${BASE}/api/payments/by-email?email=${EMAIL}`);
  ok("Consulta de pago por correo", byEmail.res.ok && byEmail.data?.payments?.length === 1 && byEmail.data.payments[0].folio === folioSpei);
  const noToken = await j(`${BASE}/api/payments/confirm`, { method: "POST", body: JSON.stringify({ token: "malo", folio: folioSpei }) });
  ok("Confirmación interna sin token -> 403", noToken.res.status === 403);
  const decBad = await j(`${BASE}/api/payments/decide`, { method: "POST", body: JSON.stringify({ pin: "0000", folio: folioSpei, decision: "confirm" }) });
  ok("Decisión del creador con PIN malo -> 403", decBad.res.status === 403);
  const dec = await j(`${BASE}/api/payments/decide`, { method: "POST", body: JSON.stringify({ pin: PIN, folio: folioSpei, decision: "confirm" }) });
  ok("Creador confirma el pago SPEI y sale código", dec.res.ok && typeof dec.data?.code === "string" && dec.data.code.length === 6, JSON.stringify(dec.data));
  code = dec.data.code;
  const dec2 = await j(`${BASE}/api/payments/decide`, { method: "POST", body: JSON.stringify({ pin: PIN, folio: folioStripe, decision: "reject" }) });
  ok("Creador rechaza el pago con tarjeta", dec2.res.ok && dec2.data?.status === "rejected");
  const st2 = await j(`${BASE}/api/payments/status?folio=${folioStripe}&email=otro@prueba.mx`);
  ok("Pago rechazado queda rechazado", st2.res.ok && st2.data?.status === "rejected");
}

console.log("== Código de acceso ==");
{
  const chk = await j(`${BASE}/api/access/check?code=${code}`);
  ok("Código da acceso mensual (primera entrada)", chk.res.ok && chk.data?.access === true && chk.data?.kind === "monthly" && chk.data?.firstUse === true, JSON.stringify(chk.data));
  ok("Primera entrada arranca la prueba de 24 h", Boolean(chk.data?.trialEndsAt) && new Date(chk.data.trialEndsAt).getTime() - Date.now() > 23 * 3600 * 1000);
  const chk2 = await j(`${BASE}/api/access/check?code=${code}`);
  ok("Segunda entrada con el mismo código sigue activa", chk2.res.ok && chk2.data?.access === true && chk2.data?.firstUse !== true);
  const badCode = await j(`${BASE}/api/access/check?code=999999`);
  ok("Código inventado -> 404", badCode.res.status === 404);
  const creatorChk = await j(`${BASE}/api/access/check?code=&pin=${PIN}`);
  ok("PIN del creador da acceso de creador", creatorChk.res.ok && creatorChk.data?.kind === "creator");
}

console.log("== Perfil, lección y estudio ==");
{
  const prof = await j(`${BASE}/api/profile`, { method: "POST", body: JSON.stringify({ code, name: "Alumno Prueba", goal: "Cambiar a analista de datos", dailyMinutes: 30 }) });
  ok("Guardar perfil del alumno", prof.res.ok && prof.data?.profile?.name === "Alumno Prueba", JSON.stringify(prof.data));
  const badProf = await j(`${BASE}/api/profile`, { method: "POST", body: JSON.stringify({ code, name: "x".repeat(81), goal: "", dailyMinutes: 30 }) });
  ok("Nombre de más de 80 caracteres -> 400", badProf.res.status === 400);
  const lesson = await j(`${BASE}/api/progress/lesson`, { method: "POST", body: JSON.stringify({ code, lessonId: "que-es-un-dato", completed: true, quizScore: 100, quizTotal: 100 }) });
  ok("Marcar lección terminada con cuestionario", lesson.res.ok, JSON.stringify(lesson.data));
  const study = await j(`${BASE}/api/study/log`, { method: "POST", body: JSON.stringify({ code, minutes: 30 }) });
  ok("Registrar 30 min de estudio", study.res.ok && study.data?.todayMinutes === 30 && study.data?.streak === 1, JSON.stringify(study.data));
  const badStudy = await j(`${BASE}/api/study/log`, { method: "POST", body: JSON.stringify({ code, minutes: 0 }) });
  ok("0 minutos -> 400", badStudy.res.status === 400);
  const prog = await j(`${BASE}/api/progress?code=${encodeURIComponent(code)}`);
  ok("Progreso trae lección, perfil y racha", prog.res.ok && prog.data?.completedLessons?.includes("que-es-un-dato") && prog.data?.streak === 1 && prog.data?.profile?.goal === "Cambiar a analista de datos");
}

console.log("== Mentor, sesión de preguntas y comunidad ==");
{
  const ask = await j(`${BASE}/api/mentor/ask`, { method: "POST", body: JSON.stringify({ code, message: "Explícame la diferencia entre promedio y mediana con un ejemplo de oficina.", nextLessonTitle: "Promedio, mediana y moda" }) });
  ok("Mentor explica promedio vs mediana", ask.res.ok && typeof ask.data?.answer === "string" && ask.data.answer.toLowerCase().includes("mediana"), JSON.stringify(ask.data?.answer?.slice(0, 120)));
  const plan = await j(`${BASE}/api/mentor/ask`, { method: "POST", body: JSON.stringify({ code, message: "¿Qué me toca estudiar hoy? Dame el plan con minutos.", nextLessonTitle: "Gráficas que se entienden" }) });
  ok("Mentor da el plan de hoy", plan.res.ok && plan.data?.answer?.includes("Gráficas que se entienden"));
  const qa = await j(`${BASE}/api/mentor/qa`, { method: "POST", body: JSON.stringify({ code, topic: "Excel", question: "¿Tabla dinámica o SUMAR.SI para el total por mes?" }) });
  ok("Reservar sesión de preguntas con respuesta", qa.res.ok && qa.data?.booking?.slot?.includes("19:00") && typeof qa.data?.booking?.answer === "string", JSON.stringify(qa.data));
  const badQa = await j(`${BASE}/api/mentor/qa`, { method: "POST", body: JSON.stringify({ code, topic: "Excel", question: "hola" }) });
  ok("Pregunta de menos de 5 caracteres -> 400", badQa.res.status === 400);
  const post = await j(`${BASE}/api/community`, { method: "POST", body: JSON.stringify({ code, name: "Alumno Prueba", message: "Hoy terminé mi tabla dinámica y mi jefe ya la usa cada lunes." }) });
  ok("Publicar en la comunidad", post.res.status === 201, JSON.stringify(post.data));
  const list = await j(`${BASE}/api/community`);
  ok("La comunidad lista la publicación", list.res.ok && list.data?.posts?.length === 1 && list.data.posts[0].name === "Alumno Prueba");
}

console.log("== Proyectos, nota y diploma ==");
{
  const draft = await j(`${BASE}/api/projects/submission`, { method: "POST", body: JSON.stringify({ code, projectId: "p1-ventas-semana", draft: LONG_SUBMISSION }) });
  ok("Guardar borrador de proyecto", draft.res.ok, JSON.stringify(draft.data));
  const short = await j(`${BASE}/api/projects/review`, { method: "POST", body: JSON.stringify({ code, projectId: "p1-ventas-semana", title: "1. Las ventas de una semana", submission: "corto" }) });
  ok("Entrega de menos de 40 caracteres -> 400", short.res.status === 400);
  const review = await j(`${BASE}/api/projects/review`, { method: "POST", body: JSON.stringify({ code, projectId: "p1-ventas-semana", title: "1. Las ventas de una semana", submission: LONG_SUBMISSION }) });
  ok("Revisión del mentor con nota 0-100", review.res.ok && typeof review.data?.review?.score === "number" && review.data.review.score >= 0 && review.data.review.score <= 100 && Array.isArray(review.data?.review?.strengths) && typeof review.data?.review?.nextStep === "string", JSON.stringify(review.data));
  const note = await j(`${BASE}/api/notes`, { method: "POST", body: JSON.stringify({ code, text: "El sábado es el día que más vende, casi el doble del promedio. Conviene tener más producto listo ese día." }) });
  ok("Guardar conclusión del proyecto final", note.res.ok, JSON.stringify(note.data));
  const certEarly = await j(`${BASE}/api/certificate/issue`, { method: "POST", body: JSON.stringify({ code }) });
  ok("Diploma antes de terminar -> 400", certEarly.res.status === 400);
}

console.log("== Empleo, garantía y reinicio ==");
{
  const check = await j(`${BASE}/api/employment/check`, { method: "POST", body: JSON.stringify({ code, itemId: "portafolio", checked: true }) });
  ok("Marcar paso del plan de empleo", check.res.ok && check.data?.checked === true);
  const app = await j(`${BASE}/api/employment/applications`, { method: "POST", body: JSON.stringify({ code, company: "Banco Prueba", role: "Analista de datos junior" }) });
  ok("Registrar postulación", app.res.status === 201 && app.data?.application?.company === "Banco Prueba", JSON.stringify(app.data));
  const claimShort = await j(`${BASE}/api/refund/claim`, { method: "POST", body: JSON.stringify({ code, email: EMAIL, details: "corto" }) });
  ok("Reclamo de garantía corto -> 400", claimShort.res.status === 400);
  const claim = await j(`${BASE}/api/refund/claim`, { method: "POST", body: JSON.stringify({ code, email: EMAIL, details: "Terminé el curso y los 18 proyectos, me postulé 20 veces en 6 meses desde mi diploma y no conseguí empleo de analista." }) });
  ok("Solicitud de garantía registrada", claim.res.status === 201 && claim.data?.status === "pending", JSON.stringify(claim.data));
  const stats = await j(`${BASE}/api/creator/stats?pin=${PIN}`);
  ok("Estadísticas del creador", stats.res.ok && stats.data?.paymentsConfirmed === 1 && stats.data?.paymentsPending === 0 && stats.data?.collected === 2300 && stats.data?.activations === 1, JSON.stringify(stats.data));
  const pays = await j(`${BASE}/api/creator/payments?pin=${PIN}`);
  ok("Lista de pagos del creador", pays.res.ok && pays.data?.payments?.length === 2);
  const reset = await j(`${BASE}/api/progress/reset`, { method: "POST", body: JSON.stringify({ code }) });
  ok("Reiniciar la ruta", reset.res.ok);
  const prog = await j(`${BASE}/api/progress?code=${encodeURIComponent(code)}`);
  ok("Tras el reinicio no hay lecciones ni conclusión, pero sí el proyecto revisado", prog.res.ok && prog.data?.completedLessons?.length === 0 && prog.data?.conclusion === null && prog.data?.projects?.some((p) => p.review !== null));
}

console.log(`\nResultado: ${pass} pasaron, ${fail} fallaron.`);
process.exit(fail === 0 ? 0 : 1);
