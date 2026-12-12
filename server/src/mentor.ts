// Instituto Nova Tech — mentor Salvador, versión determinista.
//
// En la app original el mentor respondía con IA (modelo generativo).
// Esta reconstrucción responde SIN clave de IA, de forma determinista,
// desde el contenido del curso (glosario, lecciones, proyectos) y el
// avance del alumno. Para conectar una clave de IA, poner la variable
// de entorno AI_API_KEY (o la que use el proveedor elegido) y sustituir
// askMentor() por una llamada al modelo con el mismo MENTOR_SYSTEM y
// el mismo contexto de avance; la interfaz (entrada/salida) no cambia.
// Ninguna clave va en el código ni en el repo.
//
// Reglas que se conservan del MENTOR_SYSTEM original: español simple y
// directo (como para alguien de 12 años), formal y preciso, de usted;
// máximo unas 180 palabras salvo revisión o entrevista; ejemplo concreto
// de ventas o de un negocio pequeño; no hace el trabajo por el alumno:
// guía paso a paso y termina casi siempre con UNA pregunta corta o UNA
// tarea pequeña; usa solo el avance que se le da (no inventa lecciones,
// notas ni datos); si practican entrevista, UNA pregunta a la vez;
// nunca promete empleo, ingresos ni certificado oficial.

export type MentorContext = {
  completedCount: number; // lecciones terminadas (de 34)
  nextLessonTitle: string | null;
  nextLessonId: string | null;
  goal: string | null;
  dailyMinutes: number;
  reviewedProjects: { projectId: string; score: number }[];
  conclusion: string | null;
};

export type Review = {
  score: number; // 0-100
  verdict: string;
  strengths: string[];
  improvements: string[];
  nextStep: string;
};

const MAX_WORDS = 180;

function trimWords(text: string): string {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length <= MAX_WORDS) return text;
  return words.slice(0, MAX_WORDS).join(" ") + "…";
}

function hasNumber(text: string): boolean {
  return /\d/.test(text);
}

const INTERVIEW_QUESTIONS = [
  "Cuénteme en una frase: ¿qué análisis hizo en su último proyecto y qué encontró?",
  "¿Cuál es la diferencia entre promedio y mediana, y cuándo usaría cada uno en su trabajo?",
  "Tiene una tabla de ventas con duplicados y nombres mal escritos. ¿Qué hace primero y por qué?",
  "¿Cómo explicaría a su jefe, en 30 segundos, que el sábado es el día que más vende?",
  "¿Qué es un JOIN en SQL y cuándo lo usaría con clientes y ventas?",
  "Su dashboard muestra que un producto vende mucho pero deja poca ganancia. ¿Qué recomienda?",
];

export function interviewQuestion(index: number): string {
  return INTERVIEW_QUESTIONS[index % INTERVIEW_QUESTIONS.length] ?? INTERVIEW_QUESTIONS[0]!;
}

/** Plan de hoy: siguiente lección repartida en los minutos del alumno. */
export function todayPlan(ctx: MentorContext): string {
  if (!ctx.nextLessonTitle) {
    return trimWords(
      "Ruta terminada. Hoy toca portafolio y empleo: repase su proyecto de portafolio completo y practique una entrevista conmigo. ¿Quiere que le haga la primera pregunta de entrevista?",
    );
  }
  const mins = ctx.dailyMinutes;
  const study = Math.max(10, Math.round(mins * 0.6));
  const practice = Math.max(5, mins - study);
  return trimWords(
    `Hoy toca «${ctx.nextLessonTitle}». Con sus ${mins} minutos al día, el plan es: ${study} minutos para leer la lección y ver su video por partes, y ${practice} minutos para practicar en el laboratorio: cambie los números de ventas de la semana y mire cómo se recalculan total, promedio y mediana. Como ejemplo de oficina: si el sábado vende el doble, ¿qué haría usted el lunes? Dígame su respuesta y la revisamos.`,
  );
}

function explainAverageMedian(): string {
  return trimWords(
    "Promedio y mediana resumen muchos números en uno solo, pero no son lo mismo. El promedio es repartir en partes iguales: ventas de 100, 200 y 300 dan promedio 200. La mediana es el número de en medio al ordenar: con 100, 110, 120, 130 y 5000, la mediana es 120, aunque el promedio se dispara por ese 5000. Regla práctica: si hay un valor extremo, como un pedido enorme de un día, mire la mediana; si no, el promedio basta. En su oficina: tome las ventas de 5 días y calcule las dos. ¿Cuál describe mejor un día normal y por qué?",
  );
}

function explainJoin(): string {
  return trimWords(
    "Un JOIN une dos tablas por una columna en común, como una llave. Piense en ventas (con cliente_id) y clientes (con id y nombre): el JOIN pega cada venta con el nombre de su cliente. INNER JOIN trae solo las filas que coinciden en ambas; LEFT JOIN trae todas las de la izquierda, aunque no tengan pareja, y ahí verá nulos, que también es información. En la práctica: ventas con clientes le dice quiénes son sus 5 mejores clientes. Ahora le toca a usted: si quiere encontrar a los clientes que nunca han comprado, ¿usaría INNER JOIN o LEFT JOIN desde clientes?",
  );
}

function explainSql(topic: string): string {
  return trimWords(
    `SQL es pedir datos con frases. SELECT dice qué columnas quiere, FROM dice de qué tabla, WHERE filtra («solo playera») y GROUP BY resume por grupo, como el total vendido por producto. Su tema, ${topic}, se resuelve con esas cuatro palabras. Practique en el laboratorio de SQL: toque la consulta «Ingreso por producto» y fíjese en que la mochila deja más dinero aunque el pan dulce se venda más. ¿Qué consulta escribiría usted para ver solo los productos con precio mayor a $100?`,
  );
}

function explainGeneric(message: string, ctx: MentorContext): string {
  const next = ctx.nextLessonTitle
    ? `Su siguiente lección es «${ctx.nextLessonTitle}».`
    : "Ya terminó la ruta: toca portafolio y empleo.";
  return trimWords(
    `${next} Sobre su duda («${message.slice(0, 120)}»): empiece por la pregunta clara, como en la lección 1: ¿qué quiere saber exactamente? Luego busque los datos, límpielos en una copia y calcule total, promedio y mediana antes de concluir. Un ejemplo de oficina: si las ventas suben, pregunte si fue un día raro o una tendencia, y mire la mediana. Dígame en qué paso se atoró —la pregunta, los datos o el cálculo— y lo trabajamos paso a paso.`,
  );
}

function reviewConclusion(ctx: MentorContext): string {
  if (!ctx.conclusion) {
    return trimWords(
      "Aún no escribe la conclusión de su proyecto final. Vaya a la lección 34, juegue con los números en «Practicar» y escriba qué día vende más, cuánto es el promedio diario y qué recomienda. Una buena conclusión dice el hallazgo y la acción: «El sábado vende el doble; conviene tener más producto ese día». Cuando la tenga, péguela aquí y la revisamos juntos.",
    );
  }
  const numbers = hasNumber(ctx.conclusion);
  return trimWords(
    `Su conclusión dice: «${ctx.conclusion.slice(0, 200)}». ${numbers ? "Bien: trae números, que es lo que hace creíble un análisis." : "Le falta lo principal: números concretos. ¿Cuánto vende el mejor día? ¿Cuál es el promedio?"} Una buena conclusión tiene hallazgo + acción recomendada en lenguaje simple. Revísela con esa regla y dígame: ¿qué acción concreta recomienda usted para el día que más vende?`,
  );
}

/** Respuesta del mentor a un mensaje del alumno (determinista). */
export function askMentor(message: string, ctx: MentorContext): string {
  const m = message.toLowerCase();
  if (m.includes("plan") && (m.includes("hoy") || m.includes("estudiar") || m.includes("toca"))) {
    return todayPlan(ctx);
  }
  if (m.includes("promedio") && m.includes("mediana")) return explainAverageMedian();
  if (m.includes("join")) return explainJoin();
  if (m.includes("entrevista")) {
    const n = ctx.reviewedProjects.length;
    return trimWords(
      `Practiquemos la entrevista, una pregunta a la vez. ${interviewQuestion(n)} Respóndame en una o dos frases, con un ejemplo real de su trabajo, y yo le corrijo con amabilidad y firmeza.`,
    );
  }
  if (m.includes("conclusi") && (m.includes("proyecto") || m.includes("final") || m.includes("revis"))) {
    return reviewConclusion(ctx);
  }
  if (m.includes("sql") || m.includes("consulta") || m.includes("select")) return explainSql("SQL");
  if (m.includes("tabla din") || m.includes("buscarv") || m.includes("excel")) {
    return trimWords(
      "En Excel, la tabla dinámica resume miles de filas arrastrando campos: producto en filas, mes en columnas, monto en valores. Y BUSCARV trae un dato de otra tabla por su código, como el precio por código de producto. Antes de crear la tabla dinámica, convierta sus datos en Tabla oficial (Ctrl+T). Practique en el laboratorio de fórmulas y dígame: ¿qué producto deja más dinero cada mes en su tabla?",
    );
  }
  if (m.includes("dashboard") || m.includes("power bi") || m.includes("tableau")) {
    return trimWords(
      "Un dashboard es una sola pantalla con los números clave y gráficas de un vistazo. Empiece con 4 tarjetas KPI (total, promedio diario, mejor producto, número de ventas) y 2 gráficas. Power BI se lleva mejor con Excel y Microsoft; Tableau es muy fuerte explorando. Domine uno y conozca el otro. ¿Qué 4 KPI pondría usted en el dashboard de su negocio?",
    );
  }
  if (m.includes("ingl")) {
    return trimWords(
      "El inglés de analista se aprende con las palabras de su pantalla: SUM es SUMA, AVERAGE es PROMEDIO, pivot table es tabla dinámica. Practique en voz alta una frase: «Sales grew 8% this month, mainly on Saturdays». Dígame esa frase con sus propios números y la corregimos.",
    );
  }
  return explainGeneric(message, ctx);
}

/** Respuesta del mentor en la sesión semanal de preguntas. */
export function answerQa(topic: string, question: string, ctx: MentorContext): string {
  const m = question.toLowerCase();
  let body: string;
  if (topic.toLowerCase().includes("sql") || m.includes("join") || m.includes("sql")) {
    body = explainJoin();
  } else if (m.includes("promedio") || m.includes("mediana")) {
    body = explainAverageMedian();
  } else if (m.includes("tabla din") || m.includes("excel")) {
    body =
      "Para el total por mes, use una tabla dinámica: fecha en filas agrupada por mes y monto en valores. SUMAR.SI sirve para un solo total con condición, pero la tabla dinámica le da todos los meses de una vez y se actualiza sola. Como ejemplo de oficina: con 5,000 ventas, la tabla dinámica tarda segundos y a mano sería eterno.";
  } else {
    body = explainGeneric(question, ctx);
  }
  return trimWords(
    `${body} Su tarea pequeña para antes de la siguiente sesión: aplique esto a un ejemplo real de su trabajo y traiga los números.`,
  );
}

// ---------------- Revisión de proyectos (rúbrica de 4 puntos) ----------------
// La rúbrica NO se muestra al alumno. Es la instrucción del servidor:
// 1) pregunta clara, 2) datos y método correctos para la herramienta
// pedida, 3) hallazgo con números concretos, 4) conclusión con acción
// recomendada. Si la entrega es vaga, sin números o no responde el
// encargo, la nota debe ser baja y hay que decir exactamente qué falta.
// No se inventan datos que no estén en la entrega. Nota de 0 a 100.

const RECOMMEND_WORDS = ["recomiend", "conviene", "propongo", "propongo", "conclusi", "hallazgo", "acción", "accion", "deber"];
const METHOD_WORDS = ["fórmula", "formula", "consulta", "sql", "tabla", "gráfica", "grafica", "promedio", "mediana", "total", "suma", "group", "join", "kpi", "dashboard", "correlaci"];

export function reviewProject(projectId: string, projectTitle: string, submission: string): Review {
  const text = submission.trim();
  const lower = text.toLowerCase();
  const words = text.split(/\s+/).filter(Boolean).length;
  const numbers = hasNumber(text);
  const hasQuestion = lower.includes("?") || lower.length > 80;
  const hasMethod = METHOD_WORDS.some((w) => lower.includes(w));
  const hasRecommendation = RECOMMEND_WORDS.some((w) => lower.includes(w));
  const longEnough = words >= 60;

  // Nota: 4 puntos de rúbrica, 25 cada uno (base 0; mínimo 30 si entregó algo).
  let score = 0;
  if (hasQuestion) score += 25;
  if (hasMethod) score += 25;
  if (numbers) score += 25;
  if (hasRecommendation) score += 25;
  if (!longEnough && score > 40) score -= 10;
  score = Math.max(30, Math.min(100, score));

  const strengths: string[] = [];
  const improvements: string[] = [];
  if (numbers) strengths.push("Trae números concretos, que es lo que hace creíble un análisis.");
  else improvements.push("Faltan números concretos: ponga totales, promedios o porcentajes de su entrega.");
  if (hasMethod) strengths.push("Usa el método y la herramienta del proyecto.");
  else improvements.push("No se ve el método: diga qué fórmula, consulta o pasos usó.");
  if (hasRecommendation) strengths.push("Cierra con una recomendación clara.");
  else improvements.push("Falta la conclusión con acción recomendada: ¿qué hay que hacer con este hallazgo?");
  if (!hasQuestion) improvements.push("No queda clara la pregunta que responde: escríbala en una frase.");
  if (!longEnough) improvements.push("La entrega es muy corta: desarrolle el hallazgo con sus números.");
  if (strengths.length === 0) strengths.push("Entregó el proyecto y se animó a intentarlo: ese es el primer paso.");
  if (strengths.length > 3) strengths.length = 3;
  if (improvements.length > 3) improvements.length = 3;

  const verdict =
    score >= 80
      ? `Buen trabajo en «${projectTitle}»: responde la pregunta con método y números, y cierra con recomendación.`
      : score >= 60
        ? `Buen avance en «${projectTitle}»: se entiende el trabajo, pero le falta pulir el hallazgo con números o la recomendación.`
        : `En «${projectTitle}» la entrega está incompleta: es vaga o no responde el encargo con números y conclusión.`;

  const nextStep =
    improvements.length > 0
      ? `Corrija lo primero de «A mejorar» y vuelva a enviar: ${improvements[0]}`
      : "Pase al siguiente proyecto y aplique lo mismo: pregunta, números y recomendación.";

  return { score, verdict, strengths, improvements, nextStep };
}

/** Texto que se lee en voz alta para una revisión de proyecto. */
export function reviewSpeechText(projectTitle: string, review: Review): string {
  return (
    `Revisión de su mentor del proyecto ${projectTitle}. Nota: ${review.score} de 100. ${review.verdict} ` +
    `Fortalezas: ${review.strengths.join(". ")}. A mejorar: ${review.improvements.join(". ")}. Siguiente paso: ${review.nextStep}`
  );
}
