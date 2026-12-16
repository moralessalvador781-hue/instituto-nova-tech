// Instituto Nova Tech — cliente React.
// Pestañas: Programa, Mentor, Empleo, Videos, Práctica, Glosario.
// Página de venta con inscripción (Stripe/SPEI concepto «datos»),
// códigos de acceso, tour de bienvenida, panel del creador.
import { LOGO_DATA_URI } from "./logo-data";
import { useCallback, useEffect, useMemo, useState } from "react";
import { api, type ProgressData, type SaleState } from "./api";
import { ALL_LESSONS, BASE_MINUTES, MODULES, TOTAL_MINUTES, lessonById, lessonsOfModule } from "./course";
import { GLOSSARY } from "./content";
import { JOB_CHECKLIST, PROJECTS, QA_TOPICS, GOALS } from "./projects";
import { TourOverlay, type TourTarget } from "./tour";
import { pauseSpeaking, speakMentor, stopSpeaking, voiceSupported, reviewSpeechText } from "./voice";

const money = (n: number) => n.toLocaleString("es-MX", { maximumFractionDigits: 0 });
const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" });
const fmtShort = (iso: string) => new Date(iso).toLocaleDateString("es-MX", { day: "numeric", month: "short" });

type Tab = "program" | "mentor" | "jobs" | "videos" | "practice" | "glossary";

const MENTOR_GREETING =
  "Soy Salvador, su mentor en este curso. Dígame en qué paso va o qué no le quedó claro, y lo trabajamos. También puedo darle su plan de hoy o practicar una entrevista.";

const QUICK_QUESTIONS = [
  "¿Qué me toca estudiar hoy? Dame el plan con minutos.",
  "Explícame la diferencia entre promedio y mediana con un ejemplo de oficina.",
  "Revisa mi conclusión del proyecto final y dime cómo mejorarla.",
  "Practiquemos una entrevista para analista de datos. Hazme la primera pregunta.",
  "No entiendo el JOIN. Explícamelo paso a paso y hazme una pregunta.",
];

// ---------- Voz del mentor ----------
function MentorVoice(props: { text: string; label: string }): JSX.Element {
  const [status, setStatus] = useState<"idle" | "speaking" | "paused">("idle");
  useEffect(() => () => stopSpeaking(), []);
  if (!voiceSupported()) {
    return <p className="small muted">Este dispositivo no tiene voz disponible para escuchar al mentor.</p>;
  }
  const play = () => {
    setStatus("speaking");
    speakMentor(props.text, props.label, () => setStatus("idle"));
  };
  return (
    <div className="voice-box" aria-label={`Escuchar en voz alta: ${props.label}`}>
      <span className="small muted">Voz del mentor</span>
      <button type="button" disabled={status === "speaking"} onClick={play} aria-label={`Reproducir en voz alta: ${props.label}`}>
        {status === "paused" ? "Continuar" : "Escuchar"}
      </button>
      <button type="button" disabled={status !== "speaking"} onClick={() => { pauseSpeaking(); setStatus("paused"); }} aria-label={`Pausar la voz del mentor: ${props.label}`}>
        Pausar
      </button>
      <button type="button" disabled={status === "idle"} onClick={() => { stopSpeaking(); setStatus("idle"); }} aria-label={`Detener la voz del mentor: ${props.label}`}>
        Detener
      </button>
      {status === "speaking" && <span className="small">Reproduciendo en español…</span>}
      {status === "paused" && <span className="small">En pausa</span>}
    </div>
  );
}

// ---------- Página de venta ----------
function SalesPage(props: {
  sale: SaleState;
  onEntered: (code: string) => void;
  onCreator: (pin: string) => void;
  onTour: () => void;
}): JSX.Element {
  const { sale } = props;
  const [plan, setPlan] = useState<"monthly" | "lifetime" | "english">("monthly");
  const [method, setMethod] = useState<"spei" | "stripe">("spei");
  const [addEnglish, setAddEnglish] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [step, setStep] = useState<1 | 2>(1);
  const [folio, setFolio] = useState("");
  const [amount, setAmount] = useState(0);
  const [stripeLink, setStripeLink] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [code, setCode] = useState("");
  const [pin, setPin] = useState("");
  const [codeMsg, setCodeMsg] = useState("");

  const amountFor = plan === "monthly" ? 399 : plan === "lifetime" ? 1499 : 500;
  const total = amountFor + (addEnglish && plan !== "english" ? 500 : 0);
  const waLink = (text: string) => `https://wa.me/52${sale.whatsapp}?text=${encodeURIComponent(text)}`;

  const register = async () => {
    setError("");
    setBusy(true);
    try {
      const r = await api.reportPayment(email.trim(), name.trim(), plan, method, addEnglish);
      setFolio(r.folio);
      setAmount(r.amount);
      setStripeLink(r.stripeLink);
      setStep(2);
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo registrar.");
    } finally {
      setBusy(false);
    }
  };

  const checkStatus = async () => {
    setStatusMsg("");
    try {
      const r = await api.paymentStatus(folio, email.trim());
      if (r.status === "confirmed") {
        setStatusMsg("Tu pago ya fue confirmado. Tu código va en camino a tu correo: revísalo y escríbelo abajo para entrar.");
      } else if (r.status === "rejected") {
        setStatusMsg("Tu pago no se pudo confirmar. Escríbenos por WhatsApp y lo revisamos.");
      } else {
        setStatusMsg("Todavía no detectamos tu pago. Si ya pagaste, espera alrededor de 1 minuto y vuelve a consultar. En transferencia, confirma que el concepto diga «datos».");
      }
    } catch {
      setStatusMsg("No se pudo consultar. Inténtalo otra vez.");
    }
  };

  const enterWithCode = async () => {
    setCodeMsg("Verificando tu código…");
    try {
      const r = await api.checkAccess(code.trim());
      if (r.access) {
        props.onEntered(code.trim());
      } else {
        setCodeMsg("Tu mensualidad venció. Renueva tu pago y tu acceso sigue con el mismo código.");
      }
    } catch {
      setCodeMsg("Ese código no es válido o todavía no se activa. Revisa tu correo o escríbenos por WhatsApp.");
    }
  };

  const enterAsCreator = async () => {
    setCodeMsg("Verificando tu código…");
    try {
      const r = await api.checkAccess("", pin);
      if (r.access) props.onCreator(pin);
      else setCodeMsg("PIN incorrecto.");
    } catch {
      setCodeMsg("No se pudo verificar el código. Inténtalo otra vez.");
    }
  };

  return (
    <div>
      <section className="hero">
        <div className="kicker">Garantía institucional de reembolso</div>
        <h2>Si terminas el curso, te postulas y no consigues trabajo en 6 meses, te devolvemos el dinero.</h2>
        <p>
          Así de simple: terminas todas las lecciones y los 18 proyectos revisados por tu mentor Salvador, registras tus
          postulaciones en el módulo de empleo y, si en 6 meses desde tu diploma no consigues trabajo de analista o un
          puesto mejor, te devolvemos lo que pagaste. Tú pones el esfuerzo; nosotros ponemos el mentor, las sesiones, la
          comunidad y la garantía.
        </p>
        <button type="button" className="btn-gold" onClick={props.onTour}>Ver recorrido de bienvenida: el curso paso a paso</button>
      </section>

      <section className="card">
        <div className="pill pill-gold">Programa de Análisis de Datos · México</div>
        <h2>De Excel a analista de datos</h2>
        <p>
          Ya trabajas con Excel en administración, ventas, contabilidad o atención al cliente. Este curso te lleva al
          siguiente puesto —o a cambiar a analista de datos— sin dejar tu empleo, en español y a tu ritmo, con un mentor
          que revisa tu trabajo.
        </p>
        <div className="grid-2">
          <div className="stat"><b>+2,000</b>vacantes de analista de datos en México</div>
          <div className="stat"><b>$15,000–$25,000</b>MXN al mes, sueldo junior local</div>
        </div>
        <p className="muted">
          Sin promesas falsas: los puestos remotos en dólares piden inglés fluido. Por eso el curso incluye inglés básico
          para analistas y apunta primero al mercado de México, donde tu experiencia de oficina ya vale.
        </p>
      </section>

      <section className="card">
        <h2>Contenido del programa</h2>
        <ul>
          <li>8 módulos y 34 lecciones: fundamentos, Excel, SQL, Python, Power BI, Tableau, IA, nivel profesional e inglés básico incluido</li>
          <li>34 clases en video en español: una clase por cada lección, sin excepción</li>
          <li>18 proyectos reales revisados por tu mentor, con nota y siguiente paso</li>
          <li>Mentor personal Salvador: resuelve tus dudas, revisa tus proyectos con retroalimentación y te prepara para entrevistas</li>
          <li>Sesiones semanales de preguntas con tu mentor y comunidad de alumnos</li>
          <li>Módulo de empleo completo: CV, LinkedIn, portafolio y entrevistas simuladas</li>
          <li>Garantía de reembolso: termina el curso y los proyectos, postúlate y si en 6 meses no consigues trabajo, te devolvemos tu dinero</li>
          <li>Diploma descargable al terminar, con tu avance real</li>
          <li>Plan de empleo en México: portafolio, CV en un clic y lista de pasos</li>
          <li>Práctica interactiva: ventas, SQL en pantalla y reto de fórmulas</li>
          <li>Prueba gratis de 24 horas al entrar con tu código</li>
        </ul>
        <div className="tip">
          <strong>Extra opcional: inglés intermedio para analistas</strong> —presentar dashboards, reuniones, entrevista
          completa y negociación— por $500 MXN al mes adicionales, por Stripe o transferencia. El básico ya va incluido en tu precio.
        </div>
      </section>

      <section className="card">
        <h2>Opciones de inscripción</h2>
        <div className="plan-grid">
          <div className={`plan ${plan === "monthly" ? "selected" : ""}`} onClick={() => setPlan("monthly")}>
            <h3>Mensualidad</h3>
            <div className="price">$399 MXN/mes</div>
            <p className="small">Suscripción con tarjeta por Stripe, renovable y cancelable cuando quieras, o transferencia mensual. Acceso completo mientras tu pago esté activo.</p>
          </div>
          <div className={`plan ${plan === "lifetime" ? "selected" : ""}`} onClick={() => setPlan("lifetime")}>
            <h3>Pago único · de por vida</h3>
            <div className="price">$1,499 MXN</div>
            <p className="small">Un solo pago y el curso es tuyo de por vida, sin mensualidades. Precio de lanzamiento: un solo pago y sin mensualidades.</p>
          </div>
          <div className={`plan ${plan === "english" ? "selected" : ""}`} onClick={() => setPlan("english")}>
            <h3>Solo inglés intermedio (extra)</h3>
            <div className="price">$500 MXN/mes</div>
            <p className="small">Para alumnos que ya tienen el curso y quieren sumar el módulo de inglés intermedio.</p>
          </div>
        </div>
        {plan !== "english" && (
          <label>
            <input type="checkbox" checked={addEnglish} onChange={(e) => setAddEnglish(e.target.checked)} style={{ width: "auto" }} />{" "}
            Agregar inglés intermedio: +$500 MXN al mes
            <span className="small muted"> — Se suma a tu primer pago y se renueva cada mes mientras lo quieras. El inglés básico ya está incluido sin costo.</span>
          </label>
        )}
      </section>

      <section className="card">
        <h2>Proceso de inscripción</h2>
        <ol>
          <li>Pon tu correo y elige cómo pagar.</li>
          <li>Paga con tarjeta por Stripe o por transferencia a la CLABE Spin poniendo «datos» en el concepto. Sin folios ni referencias.</li>
          <li>El servidor detecta tu pago en alrededor de 1 minuto y te manda tu código a ese correo. Con el código entras y empieza tu prueba gratis de 24 horas; después sigues con tu pago activo.</li>
        </ol>
        {step === 1 ? (
          <div>
            <label htmlFor="s-name">Tu nombre</label>
            <input id="s-name" placeholder="Tu nombre" value={name} onChange={(e) => setName(e.target.value)} />
            <label htmlFor="s-email">Tu correo (ahí llega tu código)</label>
            <input id="s-email" placeholder="tucorreo@ejemplo.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            <label>¿Cómo pagas?</label>
            <div className="sales-bar">
              <button type="button" className={method === "stripe" ? "btn-primary" : "btn-ghost"} onClick={() => setMethod("stripe")}>Tarjeta</button>
              <button type="button" className={method === "spei" ? "btn-primary" : "btn-ghost"} onClick={() => setMethod("spei")}>Transferencia</button>
            </div>
            {error && <p className="error">{error}</p>}
            <div style={{ marginTop: "1rem" }}>
              <button type="button" className="btn-primary" disabled={busy || !email.includes("@")} onClick={register}>
                Continuar a pagar ${money(total)} MXN
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p>Registro listo para {email}. Ahora paga ${money(amount)} MXN y tu código llegará a ese correo en alrededor de 1 minuto tras detectarse el pago.</p>
            {method === "stripe" && (
              stripeLink ? (
                <a className="btn-primary" href={stripeLink} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>Pagar con tarjeta por Stripe</a>
              ) : (
                <p>El enlace de tarjeta se está activando. Pídelo por WhatsApp al {sale.whatsapp} o paga por transferencia.</p>
              )
            )}
            {method === "spei" && (
              sale.clabe ? (
                <div className="card">
                  <p>Transferencia a la CLABE {sale.bank ?? "Spin"} · Titular: {sale.holder ?? "—"}</p>
                  <p style={{ fontSize: "1.3rem", fontWeight: 700, letterSpacing: "0.05em" }}>{sale.clabe}</p>
                  <p>Monto exacto: ${money(amount)} MXN · Concepto: datos</p>
                  <button type="button" className="btn-ghost" onClick={() => { void navigator.clipboard?.writeText(sale.clabe ?? ""); }}>Copiar CLABE</button>
                </div>
              ) : (
                <p>La CLABE se está activando. Pídela por WhatsApp al {sale.whatsapp}.</p>
              )
            )}
            <div style={{ marginTop: "1rem" }}>
              <button type="button" className="btn-primary" onClick={checkStatus}>Ya pagué, consultar mi activación</button>
            </div>
            {statusMsg && <p>{statusMsg}</p>}
            <p className="small">¿Dudas con tu pago? <a href={waLink("Hola Instituto Nova Tech, tengo una duda sobre el curso De Excel a analista de datos.")} target="_blank" rel="noreferrer">WhatsApp {sale.whatsapp}</a></p>
          </div>
        )}
      </section>

      <section className="card">
        <h2>Acceso de alumnos</h2>
        <p>Escríbelo y entras al curso completo. Al entrar empieza tu prueba gratis de 24 horas. El creador entra con su PIN de salvador.</p>
        <label htmlFor="s-code">Código de acceso</label>
        <input id="s-code" placeholder="XXXXXX" value={code} onChange={(e) => setCode(e.target.value)} />
        <div style={{ marginTop: "0.6rem" }}>
          <button type="button" className="btn-primary" onClick={enterWithCode}>Entrar</button>
        </div>
        <label htmlFor="s-pin">PIN del creador</label>
        <input id="s-pin" type="password" placeholder="PIN de salvador" value={pin} onChange={(e) => setPin(e.target.value)} />
        <div style={{ marginTop: "0.6rem" }}>
          <button type="button" className="btn-ghost" onClick={enterAsCreator}>Entrar como creador</button>
        </div>
        {codeMsg && <p>{codeMsg}</p>}
      </section>

      <section className="card">
        <h2>Inscripción mediante código QR</h2>
        <p>Apunta la cámara de tu teléfono al código QR del Instituto Nova Tech y te lleva directo a inscribirte por WhatsApp. También puedes inscribirte en esta misma página, en el paso 1 de arriba.</p>
        <div className="qr-box">
          <p className="font-display" style={{ fontWeight: 700 }}>Código QR para inscribirse al Instituto Nova Tech</p>
          <p>Instituto Nova Tech</p>
          <p className="small">De Excel a analista de datos · WhatsApp {sale.whatsapp}</p>
          <a className="btn-whatsapp" href={waLink("Hola Instituto Nova Tech, quiero inscribirme al curso De Excel a analista de datos.")} target="_blank" rel="noreferrer">
            Inscribirme por WhatsApp
          </a>
        </div>
      </section>

      <section className="card">
        <h2>Plan de estudios</h2>
        {MODULES.map((m) => (
          <div key={m.n} style={{ marginTop: "0.8rem" }}>
            <strong>Módulo {m.n} · {m.title}</strong>
            <ul>
              {lessonsOfModule(m.n).map((l) => (
                <li key={l.id}>{l.title} · con video</li>
              ))}
            </ul>
          </div>
        ))}
        <p className="muted">
          El diploma es interno del curso, no una certificación oficial de Microsoft ni de Tableau. Lo que sí garantizamos
          es el reembolso: mentor, proyectos revisados, portafolio y plan para competir por las vacantes de México, y tu
          dinero de vuelta si terminas todo, te postulas y en 6 meses desde tu diploma no consigues empleo. La mensualidad
          se puede cancelar cuando quieras; el pago único es acceso de por vida.
        </p>
      </section>
    </div>
  );
}

// ---------- Programa ----------
function ProgramView(props: {
  progress: ProgressData;
  code: string;
  onOpenLesson: (id: string) => void;
  onRefresh: () => void;
  onGoMentor: () => void;
}): JSX.Element {
  const { progress } = props;
  const done = progress.completedLessons.length;
  const pct = Math.round((done / ALL_LESSONS.length) * 100);
  const next = ALL_LESSONS.find((l) => !progress.completedLessons.includes(l.id)) ?? null;
  const [daily, setDaily] = useState(30);
  const [resetAsk, setResetAsk] = useState(false);
  const [msg, setMsg] = useState("");

  const mentorMsg = done >= ALL_LESSONS.length
    ? "Ruta terminada. Ahora toca portafolio y empleo: en Trabajo tiene su diploma y la lista completa."
    : progress.todayMinutes >= (progress.profile?.dailyMinutes ?? 30)
      ? `Meta de hoy cumplida: ${progress.todayMinutes} minutos. Si quiere, un paso más y cerramos el día como se debe.`
      : next
        ? `Hoy toca «${next.title}». Con ${progress.profile?.dailyMinutes ?? 30} minutos avanza sin dejar su trabajo. Yo reviso lo que produzca.`
        : "Empecemos por el paso 1. Yo le acompaño y reviso cada proyecto.";

  const weeks = Math.ceil(TOTAL_MINUTES / (daily * 5));
  const hoursPerMonth = (daily * 5 * 4) / 60;
  const monthsLow = ((TOTAL_MINUTES / 60 + 30) / hoursPerMonth).toFixed(0);
  const monthsHigh = ((TOTAL_MINUTES / 60 + 60) / hoursPerMonth).toFixed(0);
  const baseHours = (BASE_MINUTES / 60).toFixed(1);
  const totalHours = (TOTAL_MINUTES / 60).toFixed(1);

  const logStudy = async (mins: number) => {
    try {
      await api.logStudy(props.code, mins);
      props.onRefresh();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "No se pudo registrar.");
    }
  };

  return (
    <div>
      <p className="pill">Programa de Análisis de Datos</p>
      <h1>De Excel a analista de datos</h1>
      <p>Plan de estudios de 8 módulos y 34 lecciones, cada una con su clase en video en español, mentoría personal con revisión de proyectos e inglés básico incluido. Formación en línea, sin dejar su empleo.</p>
      <div className="sales-bar">
        <button type="button" className="btn-ghost" onClick={() => document.getElementById("tour-btn")?.click()}>Ver recorrido de bienvenida</button>
      </div>

      <section className="card">
        <h2>Avance del programa: {done} de 34 lecciones terminadas</h2>
        <div style={{ fontSize: "2rem", fontFamily: "Georgia, serif", fontWeight: 700 }}>{pct}%</div>
        <div className="progress-bar"><div style={{ width: `${pct}%` }} /></div>
        {done >= ALL_LESSONS.length ? (
          <p>Programa completado. Su diploma y el módulo de empleo están en la sección Empleo.</p>
        ) : (
          <button type="button" className="btn-primary" style={{ marginTop: "0.8rem" }} onClick={() => next && props.onOpenLesson(next.id)}>
            {done === 0 ? "Comenzar la primera lección" : `Seguir: ${next?.title ?? ""}`}
          </button>
        )}
        {done > 0 && (
          <div style={{ marginTop: "0.8rem" }}>
            {!resetAsk ? (
              <button type="button" className="btn-link" onClick={() => setResetAsk(true)}>Empezar la ruta de nuevo</button>
            ) : (
              <span>
                ¿Borrar todo tu avance y tu conclusión?{" "}
                <button type="button" className="btn-ghost" onClick={async () => { await api.resetProgress(props.code); setResetAsk(false); props.onRefresh(); }}>Sí, borrar</button>{" "}
                <button type="button" className="btn-ghost" onClick={() => setResetAsk(false)}>No, conservar</button>
              </span>
            )}
          </div>
        )}
      </section>

      <section className="card">
        <h2>Mentoría académica · Salvador</h2>
        <p>{mentorMsg}</p>
        <MentorVoice text={mentorMsg} label="mensaje de su mentor" />
        <p>Hoy lleva {progress.todayMinutes} de {progress.profile?.dailyMinutes ?? 30} minutos. Registre su estudio:</p>
        <div className="sales-bar">
          {[15, 30, 60].map((m) => (
            <button key={m} type="button" className="btn-ghost" onClick={() => void logStudy(m)}>+{m} min</button>
          ))}
          <button type="button" className="btn-primary" onClick={props.onGoMentor}>Consultar a mi mentor</button>
        </div>
        {progress.streak > 0 && <p>Constancia: {progress.streak} día{progress.streak === 1 ? "" : "s"}</p>}
        {msg && <p className="error">{msg}</p>}
      </section>

      <section className="card">
        <h2>Duración estimada del programa</h2>
        <p>
          El programa completo suma ≈{totalHours} horas de lectura y práctica, más la clase en video en español de cada
          una de las 34 lecciones, que puede verse por partes. Las bases —fundamentos y Excel, módulos 1 y 2— son ≈{baseHours} horas
          de lectura y ya le permiten analizar ventas, gastos o cualquier tabla suya.
        </p>
        <p>¿Cuánto tiempo puede dedicar al día? (5 días por semana)</p>
        <div className="sales-bar">
          {[15, 30, 60].map((m) => (
            <button key={m} type="button" className={daily === m ? "btn-primary" : "btn-ghost"} onClick={() => setDaily(m)}>{m} min</button>
          ))}
        </div>
        <p>
          Con {daily} minutos al día termina el programa en unas {weeks} semanas de lectura y práctica, además de las
          clases en video, que puede ver por partes. Y con honestidad: terminar el programa no es lo mismo que dominarlo.
          Para nivel de trabajo sume 2 o 3 proyectos propios (unas 30 a 60 horas más de práctica); a este ritmo eso da en
          total unos {monthsLow} a {monthsHigh} meses además de las clases en video. Como referencia, las rutas completas
          del área se planean hasta en 12 meses a ritmo tranquilo (ruta de analista de datos de DataCamp).
        </p>
      </section>

      {MODULES.map((m) => {
        const lessons = lessonsOfModule(m.n);
        return (
          <section className="card" key={m.n}>
            <h2>Módulo {m.n} · {m.title}</h2>
            <p className="muted">{lessons.length} lecciones · con video{m.note ? ` · ${m.note}` : ""}</p>
            {lessons.map((l, i) => {
              const idx = ALL_LESSONS.findIndex((x) => x.id === l.id);
              const isDone = progress.completedLessons.includes(l.id);
              const quiz = progress.quiz[l.id];
              const isNext = next?.id === l.id;
              return (
                <div className="lesson-row" key={l.id}>
                  <span className="num">{isDone ? "✓" : idx + 1}</span>
                  <div style={{ flex: 1 }}>
                    <button type="button" className="btn-link" style={{ textAlign: "left" }} onClick={() => props.onOpenLesson(l.id)}>
                      {l.title}
                    </button>{" "}
                    <span className="small muted">{l.minutes} min{quiz ? ` · Cuestionario: ${quiz.score}%` : ""}{l.videoMinutes ? ` · Video ≈${l.videoMinutes} min` : " · Video"}</span>
                    {isNext && <span className="pill pill-gold" style={{ marginLeft: "0.4rem" }}>Siguiente lección</span>}
                  </div>
                  {i === 0 && m.n === 8 && !progress.englishExtra && <span className="pill">Extra $500/mes</span>}
                </div>
              );
            })}
          </section>
        );
      })}
    </div>
  );
}

// ---------- Lección ----------
function renderBody(body: string): JSX.Element[] {
  return body.split("\n\n").map((chunk, i) => {
    if (chunk.startsWith("```")) {
      const code = chunk.replace(/^```\n?/, "").replace(/```$/, "");
      return <pre key={i}>{code}</pre>;
    }
    return <p key={i}>{chunk}</p>;
  });
}

function LessonView(props: {
  lessonId: string;
  progress: ProgressData;
  code: string;
  onBack: () => void;
  onRefresh: () => void;
  onNext: () => void;
}): JSX.Element {
  const lesson = lessonById(props.lessonId);
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null]);
  const [conclusion, setConclusion] = useState(props.progress.conclusion ?? "");
  const [msg, setMsg] = useState("");
  const [saved, setSaved] = useState(false);
  if (!lesson) return <p>Lección no encontrada.</p>;
  const idx = ALL_LESSONS.findIndex((l) => l.id === lesson.id);
  const isDone = props.progress.completedLessons.includes(lesson.id);
  const locked = lesson.module === 8 && !props.progress.englishExtra;
  const allAnswered = answers.every((a) => a !== null);
  const correct = lesson.quiz.filter((q, i) => answers[i] === q.answer).length;
  const scorePct = Math.round((correct / lesson.quiz.length) * 100);

  const markDone = async () => {
    try {
      await api.setLesson(props.code, lesson.id, true, scorePct, 100);
      props.onRefresh();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "No se pudo guardar.");
    }
  };
  const markPending = async () => {
    try {
      await api.setLesson(props.code, lesson.id, false);
      props.onRefresh();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "No se pudo guardar.");
    }
  };
  const saveConclusion = async () => {
    try {
      await api.saveNote(props.code, conclusion);
      setSaved(true);
      props.onRefresh();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "No se pudo guardar.");
    }
  };

  if (locked) {
    return (
      <div>
        <button type="button" className="btn-link" onClick={props.onBack}>← Volver al programa</button>
        <section className="card">
          <h2>{lesson.title}</h2>
          <p>Esta lección es del módulo de inglés intermedio, un extra opcional de $500 MXN al mes. El inglés básico ya está incluido en tu curso.</p>
          <button type="button" className="btn-primary" onClick={props.onBack}>Agregar inglés intermedio por $500/mes</button>
        </section>
      </div>
    );
  }

  return (
    <div>
      <button type="button" className="btn-link" onClick={props.onBack}>← Volver al programa</button>
      <p className="pill">Módulo {lesson.module} · Lección {idx + 1} de 34 · {lesson.minutes} min de lectura{lesson.videoMinutes ? ` + video ≈${lesson.videoMinutes} min` : " + video"}</p>
      <h1>{lesson.title}</h1>
      <p><strong>Objetivo de la lección:</strong> {lesson.objective}</p>

      <section className="card">
        <h2>Clase en video</h2>
        <p className="muted">Clase en español de esta lección, sin salir del aula virtual. Puede verla completa o por partes.</p>
        <iframe
          className="video-frame"
          src={`https://www.youtube-nocookie.com/embed/${lesson.videoId}`}
          title={lesson.videoTitle}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
        <p className="small muted">{lesson.videoTitle}</p>
      </section>

      {lesson.sections.map((s, i) => (
        <section className="card" key={i}>
          <h2>{s.h}</h2>
          {renderBody(s.body)}
          {s.tip && <p className="tip">Consejo: {s.tip}</p>}
        </section>
      ))}

      <section className="card">
        <h2>Evaluación de la lección</h2>
        <p className="muted">Seleccione una respuesta; la corrección es inmediata.</p>
        {lesson.quiz.map((q, qi) => (
          <div key={qi} style={{ marginTop: "1rem" }}>
            <p><strong>{qi + 1}. {q.q}</strong></p>
            {q.options.map((opt, oi) => {
              const picked = answers[qi];
              const cls = picked === null ? "" : oi === q.answer ? "correct" : picked === oi ? "wrong" : "";
              return (
                <button
                  key={oi}
                  type="button"
                  className={`quiz-opt ${cls}`}
                  onClick={() => setAnswers((prev) => prev.map((a, i) => (i === qi ? oi : a)))}
                >
                  {opt}
                </button>
              );
            })}
            {answers[qi] !== null && (
              <p role="status">{answers[qi] === q.answer ? "Correcto. " : "Casi. "}{q.why}</p>
            )}
          </div>
        ))}
        {allAnswered && <p role="status"><strong>Sacaste {correct} de 3 ({scorePct}%)</strong></p>}
        {!isDone && (
          <button type="button" className="btn-primary" disabled={!allAnswered} onClick={() => void markDone()}>
            {allAnswered ? "Marcar lección como terminada" : "Responda las 3 preguntas para terminar"}
          </button>
        )}
        {isDone && (
          <div>
            <p className="ok-msg">Lección terminada</p>
            <div className="sales-bar">
              <button type="button" className="btn-primary" onClick={props.onNext}>Continuar a la siguiente lección</button>
              <button type="button" className="btn-ghost" onClick={() => void markPending()}>Marcar como pendiente</button>
            </div>
          </div>
        )}
        {msg && <p className="error">{msg}</p>}
      </section>

      {lesson.id === "proyecto-final" && (
        <section className="card">
          <h2>Conclusión del proyecto</h2>
          <p>Después de jugar con los números en «Practicar», escribe aquí qué encontraste y qué recomiendas. Se guarda para que la releas cuando quieras.</p>
          <label htmlFor="conclusion">Mi conclusión del proyecto</label>
          <textarea id="conclusion" placeholder="Ejemplo: El sábado es el día que más vende, casi el doble del promedio. Conviene tener más producto listo ese día." value={conclusion} onChange={(e) => setConclusion(e.target.value)} />
          <div style={{ marginTop: "0.6rem" }}>
            <button type="button" className="btn-primary" onClick={() => void saveConclusion()}>Guardar mi conclusión</button>
          </div>
          {saved && <p className="ok-msg">Conclusión guardada.</p>}
        </section>
      )}
    </div>
  );
}

// ---------- Videos ----------
function VideosView(props: { onOpenLesson: (id: string) => void }): JSX.Element {
  const [playing, setPlaying] = useState<string | null>(null);
  const current = playing ? lessonById(playing) : null;
  return (
    <div>
      <h1>Clases en video</h1>
      <p>34 clases en video en español: una por cada lección del programa, en el orden del plan de estudios. Todas se reproducen dentro de la plataforma, sin salir a ninguna página externa.</p>
      {current && (
        <section className="card">
          <h2>{current.title}</h2>
          <iframe
            className="video-frame"
            src={`https://www.youtube-nocookie.com/embed/${current.videoId}`}
            title={current.videoTitle}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
          <p className="small muted">{current.videoTitle}</p>
        </section>
      )}
      {MODULES.map((m) => (
        <section className="card" key={m.n}>
          <h2>Módulo {m.n} · {m.title}</h2>
          {lessonsOfModule(m.n).map((l) => (
            <div className="lesson-row" key={l.id}>
              <span className="num">▶</span>
              <button type="button" className="btn-link" style={{ textAlign: "left" }} onClick={() => setPlaying(l.id)}>
                {l.title}
              </button>
              <button type="button" className="btn-ghost" onClick={() => props.onOpenLesson(l.id)}>Ir a la lección</button>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}

// ---------- Práctica ----------
const DAYS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const EXAMPLE_SALES = [820, 760, 910, 1040, 1380, 1960, 1240];
const PRODUCTS = [
  { producto: "mochila", precio: 549, vendidos: 42 },
  { producto: "gorra", precio: 299, vendidos: 65 },
  { producto: "pan dulce", precio: 45, vendidos: 180 },
  { producto: "taza", precio: 150, vendidos: 12 },
  { producto: "azúcar 1 kg", precio: 38, vendidos: 90 },
];
const QUERIES = [
  { label: "Ver todo", sql: "SELECT * FROM productos;", run: () => PRODUCTS, explain: "SELECT * trae todas las columnas y todas las filas." },
  { label: "Solo precios mayores a $100", sql: "SELECT * FROM productos\nWHERE precio > 100;", run: () => PRODUCTS.filter((p) => p.precio > 100), explain: "WHERE filtra: solo pasan las filas que cumplen la condición." },
  { label: "Ordenar por vendidos", sql: "SELECT * FROM productos\nORDER BY vendidos DESC;", run: () => [...PRODUCTS].sort((a, b) => b.vendidos - a.vendidos), explain: "ORDER BY … DESC ordena de mayor a menor. El pan dulce es lo más vendido." },
  {
    label: "Ingreso por producto",
    sql: "SELECT producto,\n  precio * vendidos AS ingreso\nFROM productos\nORDER BY ingreso DESC;",
    run: () => [...PRODUCTS].map((p) => ({ ...p, ingreso: p.precio * p.vendidos })).sort((a, b) => b.ingreso - a.ingreso),
    explain: "Aquí calculas una columna nueva. Ojo: la mochila deja más dinero aunque el pan se venda más.",
  },
];
const FORMULA_TASKS = [
  { task: "Sumar las ventas de B2 a B8", options: ["=PROMEDIO(B2:B8)", "=SUMA(B2:B8)", "=MAX(B2:B8)"], answer: 1, why: "SUMA suma todo el rango de una vez." },
  { task: "Saber cuál fue el mejor día (el mayor) en B2:B8", options: ["=MAX(B2:B8)", "=MIN(B2:B8)", "=CONTAR(B2:B8)"], answer: 0, why: "MAX devuelve el valor más grande del rango." },
  { task: "Contar cuántos días tienen ventas registradas en B2:B8", options: ["=SUMA(B2:B8)", "=PROMEDIO(B2:B8)", "=CONTAR(B2:B8)"], answer: 2, why: "CONTAR cuenta celdas con números, sin sumarlas." },
];

function PracticeView(): JSX.Element {
  const [sales, setSales] = useState<number[]>([...EXAMPLE_SALES]);
  const [qi, setQi] = useState(0);
  const [formulaAnswers, setFormulaAnswers] = useState<(number | null)[]>(FORMULA_TASKS.map(() => null));
  const stats = useMemo(() => {
    const total = sales.reduce((a, b) => a + b, 0);
    const avg = total / sales.length;
    const sorted = [...sales].sort((a, b) => a - b);
    const median = sorted[3] ?? 0;
    const max = Math.max(...sales);
    const min = Math.min(...sales);
    return { total, avg, median, max, min, bestDay: DAYS[sales.indexOf(max)] ?? "", worstDay: DAYS[sales.indexOf(min)] ?? "" };
  }, [sales]);
  const query = QUERIES[qi] ?? QUERIES[0]!;
  const rows = query.run() as (typeof PRODUCTS[number] & { ingreso?: number })[];
  const formulaCorrect = FORMULA_TASKS.filter((t, i) => formulaAnswers[i] === t.answer).length;
  const formulaAll = formulaAnswers.every((a) => a !== null);

  return (
    <div>
      <h1>Laboratorio de práctica</h1>
      <p>Estas son las ventas de ejemplo de una tiendita en una semana. Cambia cualquier número — o pon los tuyos — y todo se recalcula al instante, igual que en una hoja de cálculo.</p>

      <section className="card">
        <h2>Ventas de la semana ($)</h2>
        <div className="grid-2" style={{ gridTemplateColumns: "repeat(7, 1fr)" }}>
          {DAYS.map((day, i) => (
            <div key={day} style={{ textAlign: "center" }}>
              <label htmlFor={`sale-${day}`}>{day}</label>
              <input
                id={`sale-${day}`}
                aria-label={`Ventas del ${day} en pesos`}
                type="number"
                inputMode="numeric"
                min={0}
                value={sales[i] ?? 0}
                onChange={(e) => {
                  const v = Math.max(0, Number(e.target.value) || 0);
                  setSales((prev) => prev.map((s, j) => (j === i ? v : s)));
                }}
              />
            </div>
          ))}
        </div>
        <div style={{ display: "flex", height: "160px", alignItems: "flex-end", gap: "6px", marginTop: "1rem" }}>
          {sales.map((v, i) => (
            <div key={DAYS[i]} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", gap: "4px" }}>
              <span className="small" style={{ fontWeight: 700 }}>${money(v)}</span>
              <div style={{ width: "100%", borderRadius: "6px 6px 0 0", background: v === stats.max ? "var(--gold)" : "var(--navy)", height: `${stats.max > 0 ? Math.max(4, (v / stats.max) * 110) : 4}px` }} />
              <span className="small muted">{DAYS[i]}</span>
            </div>
          ))}
        </div>
        <p className="small muted" style={{ textAlign: "center" }}>La barra ámbar es el día que más vende.</p>
        <div className="grid-2" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))" }}>
          {[["Total de la semana", `$${money(stats.total)}`], ["Promedio por día", `$${money(stats.avg)}`], ["Mediana (día típico)", `$${money(stats.median)}`], ["Rango (mayor − menor)", `$${money(stats.max - stats.min)}`]].map(([label, value]) => (
            <div key={label} className="stat"><span className="small muted">{label}</span><b>{value}</b></div>
          ))}
        </div>
        <p className="tip">
          <strong>Lo que dicen los datos: </strong>
          el mejor día es el {stats.bestDay} con ${money(stats.max)} y el más flojo el {stats.worstDay} con ${money(stats.min)}. Un día típico vende cerca de ${money(stats.median)} (la mediana), aunque el promedio es ${money(stats.avg)}.
        </p>
        <button type="button" className="btn-link" onClick={() => setSales([...EXAMPLE_SALES])}>Volver a los números de ejemplo</button>
      </section>

      <section className="card">
        <h2>Práctica de SQL en el aula virtual</h2>
        <p>Tabla de ejemplo <code>productos</code>. Toca una consulta y mira qué devuelve.</p>
        <div className="sales-bar">
          {QUERIES.map((q, i) => (
            <button key={q.label} type="button" className={qi === i ? "btn-primary" : "btn-ghost"} onClick={() => setQi(i)}>{q.label}</button>
          ))}
        </div>
        <pre>{query.sql}</pre>
        <table style={{ width: "100%", textAlign: "left", fontSize: "0.95rem" }}>
          <thead><tr><th>producto</th><th>precio</th><th>vendidos</th>{qi === 3 && <th>ingreso</th>}</tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.producto}><td>{r.producto}</td><td>${money(r.precio)}</td><td>{r.vendidos}</td>{qi === 3 && <td><strong>${money(r.ingreso ?? 0)}</strong></td>}</tr>
            ))}
          </tbody>
        </table>
        <p role="status">{query.explain} <span className="muted">({rows.length} {rows.length === 1 ? "fila" : "filas"})</span></p>
      </section>

      <section className="card">
        <h2>Ejercicio de fórmulas</h2>
        <p>Como en Excel o Google Sheets en español. Elige la fórmula correcta.</p>
        {FORMULA_TASKS.map((t, ti) => {
          const picked = formulaAnswers[ti];
          return (
            <div key={t.task} style={{ marginTop: "1rem" }}>
              <p><strong>{ti + 1}. {t.task}</strong></p>
              <div className="sales-bar">
                {t.options.map((opt, oi) => {
                  const show = picked !== null;
                  const cls = show && oi === t.answer ? "correct" : show && picked === oi ? "wrong" : "";
                  return (
                    <button key={opt} type="button" className={`quiz-opt ${cls}`} style={{ width: "auto" }} onClick={() => setFormulaAnswers((prev) => prev.map((a, i) => (i === ti ? oi : a)))}>
                      {opt}
                    </button>
                  );
                })}
              </div>
              {picked !== null && <p role="status">{picked === t.answer ? "Correcto. " : "Casi. "}{t.why}</p>}
            </div>
          );
        })}
        {formulaAll && (
          <p role="status" style={{ textAlign: "center", fontWeight: 700 }}>
            {formulaCorrect === FORMULA_TASKS.length ? "Perfecto: ya hablas el idioma de las hojas de cálculo." : `Llevas ${formulaCorrect} de ${FORMULA_TASKS.length}. Toca otra opción para corregir.`}
          </p>
        )}
      </section>
    </div>
  );
}

// ---------- Glosario ----------
function GlossaryView(): JSX.Element {
  const [q, setQ] = useState("");
  const terms = GLOSSARY.filter(
    (t) => t.term.toLowerCase().includes(q.trim().toLowerCase()) || t.def.toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <div>
      <h1>Glosario del programa</h1>
      <p>Cada término técnico del programa, definido en una frase clara.</p>
      <label htmlFor="glosario-q">Buscar una palabra</label>
      <input id="glosario-q" type="search" placeholder="Buscar: mediana, SQL, filtrar…" value={q} onChange={(e) => setQ(e.target.value)} />
      {terms.length === 0 ? (
        <p>No hay ninguna palabra con «{q}». Prueba con «promedio» o «tabla».</p>
      ) : (
        terms.map((t) => (
          <div className="card" key={t.term}>
            <h3>{t.term}</h3>
            <p>{t.def}</p>
          </div>
        ))
      )}
    </div>
  );
}

// ---------- Mentor ----------
function MentorView(props: {
  progress: ProgressData;
  code: string;
  onRefresh: () => void;
}): JSX.Element {
  const { progress } = props;
  const [name, setName] = useState(progress.profile?.name ?? "");
  const [goal, setGoal] = useState(progress.profile?.goal ?? "");
  const [dailyMinutes, setDailyMinutes] = useState(progress.profile?.dailyMinutes ?? 30);
  const [msg, setMsg] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [topic, setTopic] = useState(QA_TOPICS[0] ?? "Excel");
  const [question, setQuestion] = useState("");
  const [bookingMsg, setBookingMsg] = useState("");
  const [postName, setPostName] = useState(progress.profile?.name ?? "");
  const [postText, setPostText] = useState("");
  const [posts, setPosts] = useState<{ name: string; text: string; createdAt: string }[]>([]);
  const [postMsg, setPostMsg] = useState("");

  useEffect(() => {
    void api.listCommunity().then((r) => setPosts(r.posts)).catch(() => undefined);
  }, []);

  const nextLesson = ALL_LESSONS.find((l) => !progress.completedLessons.includes(l.id)) ?? null;

  const saveProfile = async () => {
    try {
      await api.saveProfile(props.code, name.trim(), goal, dailyMinutes);
      setMsg("Ficha guardada. Tu mentor ya trabaja con tu meta y tu ritmo.");
      props.onRefresh();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "No se pudo guardar.");
    }
  };

  const sendChat = async (text: string) => {
    if (!text.trim()) return;
    setThinking(true);
    setChatInput("");
    try {
      await api.askMentor(props.code, text.trim(), nextLesson?.title);
      props.onRefresh();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "No se pudo enviar.");
    } finally {
      setThinking(false);
    }
  };

  const bookQa = async () => {
    try {
      const r = await api.bookQa(props.code, topic, question.trim());
      setBookingMsg(`Tu lugar quedó reservado: ${r.booking.slot}.`);
      setQuestion("");
      props.onRefresh();
    } catch (e) {
      setBookingMsg(e instanceof Error ? e.message : "No se pudo reservar.");
    }
  };

  const post = async () => {
    try {
      await api.postCommunity(props.code, postName.trim(), postText.trim());
      setPostText("");
      setPostMsg("Publicado en la comunidad.");
      const r = await api.listCommunity();
      setPosts(r.posts);
    } catch (e) {
      setPostMsg(e instanceof Error ? e.message : "No se pudo publicar.");
    }
  };

  return (
    <div>
      <h1>Mentoría académica</h1>
      <p>
        Su mentor personal, Salvador, del Instituto Nova Tech, resuelve sus dudas, revisa sus proyectos con
        retroalimentación formal y lo prepara para entrevistas. Conoce su avance y le exige como corresponde: no hace el
        trabajo por usted, lo guía y le pregunta. Cada mensaje y revisión de su mentor se puede escuchar en voz alta en
        español, con reproducir, pausar y detener.
      </p>

      <section className="card">
        <h2>Expediente del alumno</h2>
        <label htmlFor="pf-name">Tu nombre (para tu diploma)</label>
        <input id="pf-name" placeholder="Ejemplo: Salvador Morales" value={name} onChange={(e) => setName(e.target.value)} />
        <label htmlFor="pf-goal">Tu meta</label>
        <select id="pf-goal" value={goal} onChange={(e) => setGoal(e.target.value)}>
          <option value="">Elige tu meta…</option>
          {GOALS.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        <label>Minutos de estudio al día</label>
        <div className="sales-bar">
          {[15, 30, 45, 60].map((m) => (
            <button key={m} type="button" className={dailyMinutes === m ? "btn-primary" : "btn-ghost"} onClick={() => setDailyMinutes(m)}>{m} min</button>
          ))}
        </div>
        <div style={{ marginTop: "0.8rem" }}>
          <button type="button" className="btn-primary" onClick={() => void saveProfile()}>Guardar mi ficha</button>
        </div>
        {msg && <p className="ok-msg">{msg}</p>}
      </section>

      <section className="card">
        <h2>Consulta con el mentor</h2>
        <div className="sales-bar">
          {QUICK_QUESTIONS.map((q) => (
            <button key={q} type="button" className="btn-ghost" onClick={() => void sendChat(q)}>{q}</button>
          ))}
          <button type="button" className="btn-primary" onClick={() => void sendChat("Practiquemos una entrevista para analista de datos en México. Hazme la primera pregunta y corrígeme como mentor exigente.")}>
            Practicar entrevista con mi mentor
          </button>
        </div>
        <div style={{ marginTop: "1rem" }}>
          {progress.mentorMessages.length === 0 && (
            <div>
              <p><strong>Tu mentor:</strong> {MENTOR_GREETING}</p>
              <MentorVoice text={MENTOR_GREETING} label="saludo de su mentor" />
            </div>
          )}
          {progress.mentorMessages.map((m, i) => (
            <div key={i}>
              <div className={`chat-bubble ${m.role === "user" ? "chat-user" : "chat-mentor"}`}>
                {m.role === "mentor" && <div className="small" style={{ fontWeight: 700 }}>Tu mentor</div>}
                {m.text}
              </div>
              {m.role === "mentor" && <MentorVoice text={m.text} label="mensaje de su mentor" />}
            </div>
          ))}
          {thinking && <p>Tu mentor está pensando…</p>}
        </div>
        <label htmlFor="chat-input">Escribe a tu mentor</label>
        <input id="chat-input" placeholder="Ejemplo: no entiendo las tablas dinámicas…" value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") void sendChat(chatInput); }} />
        <div style={{ marginTop: "0.6rem" }}>
          <button type="button" className="btn-primary" aria-label="Enviar mensaje al mentor" disabled={thinking} onClick={() => void sendChat(chatInput)}>Enviar</button>
        </div>
      </section>

      <section className="card">
        <h2>Sesiones de preguntas con tu mentor Salvador</h2>
        <p>Cada semana hay sesión grupal de preguntas. Reserva tu lugar, deja tu duda y el mentor Salvador la responde con ejemplo y tarea. La respuesta queda guardada aquí para que la releas.</p>
        <p className="tip">Próxima sesión: Sesión grupal · próximo jueves · 19:00 (hora CDMX)</p>
        <label htmlFor="qa-topic">Tema</label>
        <select id="qa-topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
          {QA_TOPICS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <label htmlFor="qa-q">Tu pregunta para la sesión</label>
        <textarea id="qa-q" placeholder="Ejemplo: en mi trabajo me piden el total por mes y no sé si usar tabla dinámica o SUMAR.SI…" value={question} onChange={(e) => setQuestion(e.target.value)} />
        <div style={{ marginTop: "0.6rem" }}>
          <button type="button" className="btn-primary" disabled={question.trim().length < 5} onClick={() => void bookQa()}>
            Reservar mi lugar y enviar mi pregunta
          </button>
        </div>
        {bookingMsg && <p>{bookingMsg}</p>}
        {progress.qaBookings.map((b, i) => (
          <div key={i} className="card" style={{ background: "var(--surface2)" }}>
            <p className="small muted">{b.slot} · {b.topic}</p>
            <p><strong>{b.question}</strong></p>
            {b.answer && (
              <div>
                <p>Mentor Salvador: {b.answer}</p>
                <MentorVoice text={b.answer} label="respuesta de su mentor en la sesión de preguntas" />
              </div>
            )}
          </div>
        ))}
      </section>

      <section className="card">
        <h2>Comunidad académica de alumnos</h2>
        <p>Empleados de oficina como tú, subiendo de puesto con datos. Comparte tu avance, tu proyecto o tu duda: la comunidad y tu mentor Salvador leen aquí.</p>
        <label htmlFor="cm-name">Tu nombre</label>
        <input id="cm-name" placeholder="Tu nombre" value={postName} onChange={(e) => setPostName(e.target.value)} />
        <label htmlFor="cm-msg">Tu mensaje para la comunidad</label>
        <textarea id="cm-msg" placeholder="Ejemplo: hoy terminé mi tabla dinámica y mi jefe ya la usa cada lunes…" value={postText} onChange={(e) => setPostText(e.target.value)} />
        <div style={{ marginTop: "0.6rem" }}>
          <button type="button" className="btn-primary" disabled={postName.trim().length < 2 || postText.trim().length < 2} onClick={() => void post()}>Publicar en la comunidad</button>
        </div>
        {postMsg && <p>{postMsg}</p>}
        {posts.length === 0 ? (
          <div>
            <p><strong>Mentor Salvador:</strong> Bienvenidos. Aquí compartimos avances, proyectos y dudas. Preséntate: en qué trabajas hoy y a qué puesto quieres llegar.</p>
            <MentorVoice text="Bienvenidos. Aquí compartimos avances, proyectos y dudas. Preséntate: en qué trabajas hoy y a qué puesto quieres llegar." label="bienvenida de su mentor a la comunidad" />
          </div>
        ) : (
          posts.map((p, i) => (
            <div key={i} className="card" style={{ background: "var(--surface2)" }}>
              <p><strong>{p.name}</strong> <span className="small muted">{fmtShort(p.createdAt)}</span></p>
              <p>{p.text}</p>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

// ---------- Empleo ----------
function buildCv(progress: ProgressData): string {
  const name = (progress.profile?.name ?? "ESTUDIANTE").toUpperCase();
  const done = progress.completedLessons.length;
  const reviewed = progress.projects.filter((p) => p.review !== null);
  const goal = (progress.profile?.goal ?? "crecer hacia un puesto de analista de datos").toLowerCase();
  const lines = [
    name,
    "Analista de datos en formación | Excel · SQL · Python (pandas) · Power BI · Tableau",
    "",
    "PERFIL",
    `Empleado de oficina en México con experiencia en Excel, formado en análisis de datos: ${done} de 34 lecciones del curso del Instituto Nova Tech: De Excel a analista de datos${reviewed.length > 0 ? ` y ${reviewed.length} proyectos revisados por mentor` : ""}. Busco ${goal}.`,
    "",
    "HERRAMIENTAS",
    "Excel (tablas dinámicas, BUSCARV, Power Query) · SQL (JOIN, GROUP BY, funciones ventana) · Python con pandas · Power BI · Tableau · IA como apoyo de análisis",
    "",
    "PROYECTOS",
  ];
  if (reviewed.length === 0) {
    lines.push("- Completa y envía a revisión tus proyectos del curso para llenar esta sección.");
  } else {
    for (const p of reviewed) {
      const def = PROJECTS.find((x) => x.id === p.projectId);
      lines.push(`- ${def?.title ?? p.projectId}: ${def?.question ?? ""} (nota del mentor ${p.review?.score ?? 0}/100)`);
    }
  }
  lines.push("", "FORMACIÓN", `Instituto Nova Tech — De Excel a analista de datos (${done}/34 lecciones)${progress.certificateIssuedAt ? " · Constancia de terminación" : ""}`);
  return lines.join("\n");
}

function drawDiploma(name: string, reviewedCount: number, issuedAt: string): void {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 850;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 1200, 850);
  ctx.strokeStyle = "#0b1f3a";
  ctx.lineWidth = 6;
  ctx.strokeRect(20, 20, 1160, 810);
  ctx.strokeStyle = "#c9a86a";
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, 1128, 778);
  ctx.fillStyle = "#0b1f3a";
  ctx.textAlign = "center";
  ctx.font = "bold 44px Georgia, serif";
  ctx.fillText("INSTITUTO NOVA TECH", 600, 130);
  ctx.fillStyle = "#a8842c";
  ctx.font = "bold 34px Georgia, serif";
  ctx.fillText("DIPLOMA DE TERMINACIÓN", 600, 200);
  ctx.fillStyle = "#1c2733";
  ctx.font = "26px Georgia, serif";
  ctx.fillText("Se otorga a", 600, 280);
  ctx.font = "bold 52px Georgia, serif";
  ctx.fillStyle = "#0b1f3a";
  ctx.fillText(name || "Estudiante", 600, 350);
  ctx.font = "26px Georgia, serif";
  ctx.fillStyle = "#1c2733";
  ctx.fillText("por completar satisfactoriamente el programa", 600, 410);
  ctx.font = "bold 34px Georgia, serif";
  ctx.fillStyle = "#0b1f3a";
  ctx.fillText("De Excel a Analista de Datos", 600, 470);
  ctx.font = "24px Georgia, serif";
  ctx.fillStyle = "#1c2733";
  ctx.fillText("34 lecciones con clase en video · Excel, SQL, Python, Power BI, Tableau e IA", 600, 520);
  ctx.fillText(
    reviewedCount > 0 ? `${reviewedCount} proyectos revisados por su mentor` : "Fundamentos, práctica interactiva y proyecto final",
    600, 560,
  );
  ctx.font = "italic 30px Georgia, serif";
  ctx.fillText("Salvador", 400, 680);
  ctx.font = "20px Georgia, serif";
  ctx.fillText("Mentor del programa", 400, 710);
  ctx.strokeStyle = "#c9a86a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(820, 670, 55, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#a8842c";
  ctx.font = "bold 34px Georgia, serif";
  ctx.fillText("NT", 820, 682);
  ctx.font = "22px Georgia, serif";
  ctx.fillStyle = "#1c2733";
  ctx.fillText(fmtDate(issuedAt), 600, 770);
  ctx.font = "18px Georgia, serif";
  ctx.fillStyle = "#5b6b7c";
  ctx.fillText("Diploma interno del programa. No es certificación oficial de Microsoft ni de Tableau.", 600, 800);
  const a = document.createElement("a");
  a.href = canvas.toDataURL("image/png");
  a.download = "diploma-instituto-nova-tech.png";
  a.click();
}

function JobsView(props: {
  progress: ProgressData;
  code: string;
  onRefresh: () => void;
  onGoMentorInterview: () => void;
}): JSX.Element {
  const { progress } = props;
  const [openProject, setOpenProject] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<Record<string, string>>(() => Object.fromEntries(progress.projects.map((p) => [p.projectId, p.draft ?? ""])));
  const [reviewing, setReviewing] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const [cv, setCv] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [claimEmail, setClaimEmail] = useState(progress.email);
  const [claimDetails, setClaimDetails] = useState("");
  const [claimMsg, setClaimMsg] = useState("");

  const done = progress.completedLessons.length;
  const reviewed = progress.projects.filter((p) => p.review !== null);
  const diplomaReady = done >= 34 && progress.conclusion !== null && reviewed.length >= 3;
  const reviewed18 = reviewed.length;

  const saveDraft = async (projectId: string) => {
    try {
      await api.saveSubmission(props.code, projectId, drafts[projectId] ?? "");
      setMsg("Borrador guardado.");
      props.onRefresh();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "No se pudo guardar.");
    }
  };

  const sendReview = async (projectId: string, title: string) => {
    const text = drafts[projectId] ?? "";
    if (text.trim().length < 40) {
      setMsg("Tu entrega necesita al menos 40 caracteres con números y conclusión para que el mentor la revise.");
      return;
    }
    setReviewing(projectId);
    try {
      await api.reviewProject(props.code, projectId, title, text.trim());
      props.onRefresh();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "El mentor no pudo revisar en este momento. Su entrega no se perdió: inténtelo otra vez en unos minutos.");
    } finally {
      setReviewing(null);
    }
  };

  const downloadDiploma = async () => {
    try {
      const r = await api.issueCertificate(props.code);
      drawDiploma(progress.profile?.name ?? "Estudiante", reviewed.length, r.issuedAt);
      props.onRefresh();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "No se pudo emitir el diploma.");
    }
  };

  const downloadCv = () => {
    if (!cv) return;
    const blob = new Blob([cv], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "mi-cv-analista-de-datos.txt";
    a.click();
  };

  const addApplication = async () => {
    try {
      await api.addApplication(props.code, company.trim(), role.trim());
      setCompany("");
      setRole("");
      props.onRefresh();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "No se pudo registrar.");
    }
  };

  const claim = async () => {
    try {
      const r = await api.claimRefund(props.code, claimEmail.trim(), claimDetails.trim());
      setClaimMsg(r.message);
      setClaimDetails("");
      props.onRefresh();
    } catch (e) {
      setClaimMsg(e instanceof Error ? e.message : "No se pudo enviar.");
    }
  };

  return (
    <div>
      <h1>Proyectos, diploma y vinculación laboral</h1>
      <p>18 proyectos reales revisados por tu mentor, tu diploma descargable y el plan para subir de puesto o cambiar a analista de datos sin dejar tu empleo.</p>

      <section className="card">
        <h2>Tu diploma</h2>
        <ul>
          <li>{done >= 34 ? "✓" : "·"} Terminar las 34 lecciones ({done}/34)</li>
          <li>{progress.conclusion ? "✓" : "·"} Escribir la conclusión de tu proyecto final</li>
          <li>{reviewed.length >= 3 ? "✓" : "·"} 3 proyectos revisados por tu mentor ({reviewed.length}/3)</li>
        </ul>
        {!progress.profile?.name && <p>Pon tu nombre en la pestaña Mentor para que salga en el diploma.</p>}
        <button type="button" className="btn-primary" disabled={!diplomaReady} onClick={() => void downloadDiploma()}>
          {diplomaReady ? "Descargar mi diploma" : "Completa los requisitos para descargarla"}
        </button>
        {progress.certificateIssuedAt && <p className="small muted">Diploma emitido el {fmtDate(progress.certificateIssuedAt)}.</p>}
        <p className="muted">Es el diploma de este curso, con tu avance real. No es una certificación oficial de Microsoft ni de Tableau; tu evidencia fuerte son tus proyectos.</p>
        {diplomaReady && (
          <div className="diploma-preview">
            <div className="seal">NT</div>
            <h2>INSTITUTO NOVA TECH</h2>
            <p><strong>DIPLOMA DE TERMINACIÓN</strong></p>
            <p>Se otorga a</p>
            <p style={{ fontSize: "1.4rem", fontFamily: "Georgia, serif", fontWeight: 700 }}>{progress.profile?.name ?? "Estudiante"}</p>
            <p>por completar satisfactoriamente el programa</p>
            <p><strong>De Excel a Analista de Datos</strong></p>
            <p className="small">34 lecciones con clase en video · Excel, SQL, Python, Power BI, Tableau e IA</p>
            <p className="small">{reviewed.length > 0 ? `${reviewed.length} proyectos revisados por su mentor` : "Fundamentos, práctica interactiva y proyecto final"}</p>
            <p className="small">Firma: Salvador — Mentor del programa</p>
            <p className="small muted">Diploma interno del programa. No es certificación oficial de Microsoft ni de Tableau.</p>
          </div>
        )}
      </section>

      <section className="card">
        <h2>Plan de empleo en México</h2>
        <p>
          Hay más de 2,000 vacantes de analista de datos en México y el sueldo junior local va de $15,000 a $25,000 MXN
          al mes. Este plan apunta a ese mercado, en español y sin dejar tu empleo. Los puestos remotos en dólares piden
          inglés y este curso no lo enseña: no te lo prometemos.
        </p>
        {JOB_CHECKLIST.map((item) => {
          const checked = progress.jobChecks[item.id] === true;
          return (
            <label key={item.id} style={{ display: "flex", gap: "0.6rem", alignItems: "flex-start", fontWeight: 400 }}>
              <input
                type="checkbox"
                style={{ width: "auto", marginTop: "0.3rem" }}
                checked={checked}
                onChange={(e) => { void api.setCheck(props.code, item.id, e.target.checked).then(() => props.onRefresh()); }}
              />
              <span style={checked ? { textDecoration: "line-through" } : undefined}>
                <strong>{item.label}</strong> — {item.hint}
              </span>
            </label>
          );
        })}
        <div style={{ marginTop: "0.8rem" }}>
          <button type="button" className="btn-primary" onClick={props.onGoMentorInterview}>Practicar entrevista con mi mentor</button>
        </div>
        <p>Y con garantía de reembolso: si terminas todo el curso y los proyectos, te postulas registrándolo abajo y en 6 meses desde tu diploma no consigues trabajo, te devolvemos tu dinero.</p>
      </section>

      <section className="card">
        <h2>Currículum del alumno</h2>
        <p>Se arma con tu avance y tus proyectos revisados. Ajústalo con tus datos de contacto y tu experiencia de oficina.</p>
        <button type="button" className="btn-primary" onClick={() => setCv(buildCv(progress))}>Generar mi CV</button>
        {cv !== null && (
          <div style={{ marginTop: "0.8rem" }}>
            <textarea value={cv} onChange={(e) => setCv(e.target.value)} rows={18} />
            <div className="sales-bar">
              <button type="button" className="btn-ghost" onClick={() => { void navigator.clipboard?.writeText(cv); setCopied(true); }}>{copied ? "Copiado" : "Copiar CV"}</button>
              <button type="button" className="btn-ghost" onClick={downloadCv}>Descargar</button>
            </div>
          </div>
        )}
      </section>

      <section className="card">
        <h2>18 proyectos con revisión de mentor</h2>
        <p>Hazlos en orden, a tu ritmo. Envía tu entrega y tu mentor te pone nota, fortalezas, mejoras y el siguiente paso.</p>
        {PROJECTS.map((p) => {
          const saved = progress.projects.find((x) => x.projectId === p.id);
          const open = openProject === p.id;
          return (
            <div key={p.id} className="card" style={{ background: "var(--surface2)" }}>
              <button type="button" className="btn-link" style={{ textAlign: "left", fontSize: "1.05rem" }} onClick={() => setOpenProject(open ? null : p.id)}>
                {p.title} — {p.tool} · {p.hours} · {p.after}
                {saved?.review ? ` · Nota del mentor: ${saved.review.score}/100` : ""}
              </button>
              {open && (
                <div>
                  <p><strong>Pregunta:</strong> {p.question}</p>
                  <p><strong>Datos:</strong> {p.data}</p>
                  <ol>
                    {p.steps.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>
                  <p><strong>Tu entrega para el mentor</strong></p>
                  <p className="muted">{p.deliverable}</p>
                  <textarea
                    placeholder="Escribe aquí tus números, tu método y tu conclusión…"
                    value={drafts[p.id] ?? ""}
                    onChange={(e) => setDrafts((prev) => ({ ...prev, [p.id]: e.target.value }))}
                  />
                  {(drafts[p.id] ?? "").trim().length > 0 && (drafts[p.id] ?? "").trim().length < 40 && (
                    <p className="error">Tu entrega necesita al menos 40 caracteres con números y conclusión para que el mentor la revise.</p>
                  )}
                  <div className="sales-bar">
                    <button type="button" className="btn-primary" disabled={(drafts[p.id] ?? "").trim().length < 40 || reviewing === p.id} onClick={() => void sendReview(p.id, p.title)}>
                      {reviewing === p.id ? "El mentor está revisando…" : saved?.review ? "Enviar otra vez a revisión" : "Enviar a mi mentor para revisión"}
                    </button>
                    <button type="button" className="btn-ghost" onClick={() => void saveDraft(p.id)}>Guardar borrador</button>
                  </div>
                  {saved?.review && (
                    <div className="review-box">
                      <p><strong>Nota del mentor: {saved.review.score}/100</strong></p>
                      <p>{saved.review.verdict}</p>
                      <p><strong>Fortalezas</strong></p>
                      <ul>{saved.review.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>
                      <p><strong>A mejorar</strong></p>
                      <ul>{saved.review.improvements.map((s, i) => <li key={i}>{s}</li>)}</ul>
                      <p><strong>Siguiente paso:</strong> {saved.review.nextStep}</p>
                      <MentorVoice text={reviewSpeechText(p.title, saved.review)} label={`revisión del mentor: ${p.title}`} />
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
        {msg && <p>{msg}</p>}
      </section>

      <section className="card">
        <h2>Garantía institucional de reembolso</h2>
        <p>
          Si terminas todo el curso y los 18 proyectos, te postulas a empleos registrándolos aquí y en 6 meses desde tu
          diploma no consigues trabajo de analista o un puesto mejor, te devolvemos tu dinero. Así de claro: tu parte es
          terminar y postularte; la nuestra es enseñarte y acompañarte con mentor, sesiones, comunidad y módulo de empleo.
        </p>
        <ul>
          <li>{done >= 34 ? "✓" : "·"} Curso completo: {done}/34 lecciones</li>
          <li>{reviewed18 >= 18 ? "✓" : "·"} Proyectos revisados: {reviewed18}/18</li>
          <li>{progress.applications.length > 0 ? "✓" : "·"} Postulaciones registradas: {progress.applications.length}</li>
          <li>{progress.certificateIssuedAt ? "✓" : "·"} Diploma emitido (desde ahí corren los 6 meses)</li>
        </ul>
        <h3>Registro de postulaciones</h3>
        <label htmlFor="app-company">Empresa</label>
        <input id="app-company" placeholder="Ejemplo: Banco / empresa de logística" value={company} onChange={(e) => setCompany(e.target.value)} />
        <label htmlFor="app-role">Puesto</label>
        <input id="app-role" placeholder="Ejemplo: Analista de datos junior" value={role} onChange={(e) => setRole(e.target.value)} />
        <div style={{ marginTop: "0.6rem" }}>
          <button type="button" className="btn-primary" disabled={company.trim().length < 2 || role.trim().length < 2} onClick={() => void addApplication()}>Registrar postulación</button>
        </div>
        <ul>
          {progress.applications.slice(0, 8).map((a, i) => (
            <li key={i}>{fmtShort(a.createdAt)} · {a.role} en {a.company}</li>
          ))}
        </ul>
        <h3>Solicitud de la garantía</h3>
        <p>Cuando se cumplan los 6 meses desde tu diploma sin conseguir empleo, solicita aquí tu reembolso con el correo con el que pagaste.</p>
        <label htmlFor="claim-email">Correo con el que pagaste</label>
        <input id="claim-email" placeholder="tucorreo@ejemplo.com" value={claimEmail} onChange={(e) => setClaimEmail(e.target.value)} />
        <label htmlFor="claim-details">Cuéntanos tu caso</label>
        <textarea id="claim-details" placeholder="Fecha de tu diploma, cuántas postulaciones hiciste y qué respuestas recibiste…" value={claimDetails} onChange={(e) => setClaimDetails(e.target.value)} />
        <div style={{ marginTop: "0.6rem" }}>
          <button type="button" className="btn-primary" disabled={claimDetails.trim().length < 20 || !claimEmail.includes("@")} onClick={() => void claim()}>Solicitar mi reembolso por garantía</button>
        </div>
        {claimMsg && <p>{claimMsg}</p>}
        {progress.refundClaims.length > 0 && <p className="small muted">Solicitudes: {progress.refundClaims.map((c) => c.status).join(", ")}</p>}
      </section>
    </div>
  );
}

// ---------- Panel del creador ----------
function CreatorView(props: { pin: string; sale: SaleState; onBack: () => void; onSaleChange: () => void }): JSX.Element {
  const [clabe, setClabe] = useState("");
  const [bank, setBank] = useState("Spin");
  const [holder, setHolder] = useState("");
  const [stripeMonthly, setStripeMonthly] = useState("");
  const [stripeLifetime, setStripeLifetime] = useState("");
  const [stripeEnglish, setStripeEnglish] = useState("");
  const [whatsapp, setWhatsapp] = useState(props.sale.whatsapp);
  const [saleMode, setSaleMode] = useState(props.sale.saleMode);
  const [newPin, setNewPin] = useState("");
  const [msg, setMsg] = useState("");
  const [stats, setStats] = useState<Awaited<ReturnType<typeof api.creatorStats>> | null>(null);
  const [payments, setPayments] = useState<Awaited<ReturnType<typeof api.creatorPayments>>["payments"]>([]);
  const [showPayments, setShowPayments] = useState(false);

  const loadStats = useCallback(async () => {
    try {
      setStats(await api.creatorStats(props.pin));
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "No se pudo cargar.");
    }
  }, [props.pin]);

  useEffect(() => {
    void loadStats();
  }, [loadStats]);

  const save = async () => {
    try {
      const body: Record<string, unknown> = { pin: props.pin, clabe, bank, holder, stripeLinkMonthly: stripeMonthly, stripeLinkLifetime: stripeLifetime, stripeLinkEnglish: stripeEnglish, whatsapp, saleMode };
      if (newPin.length >= 4) body.newPin = newPin;
      await api.saveSaleSettings(body);
      setMsg("Configuración de venta guardada, señor.");
      props.onSaleChange();
      void loadStats();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "No se pudo guardar.");
    }
  };

  const loadPayments = async () => {
    try {
      const r = await api.creatorPayments(props.pin);
      setPayments(r.payments);
      setShowPayments(true);
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "No se pudo cargar.");
    }
  };

  const decide = async (folio: string, decision: "confirm" | "reject") => {
    try {
      await api.decidePayment(props.pin, folio, decision);
      void loadPayments();
      void loadStats();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "No se pudo decidir.");
    }
  };

  return (
    <div>
      <button type="button" className="btn-link" onClick={props.onBack}>← Volver a mi curso</button>
      <h1>Administración del instituto</h1>
      <p>
        Usuario salvador, gratis de por vida: usted entra siempre con su PIN. Precios: mensualidad $399 MXN
        (suscripción Stripe renovable y cancelable), pago único $1,499 MXN (acceso de por vida) e inglés intermedio
        extra $500 MXN al mes. El inglés básico va incluido.
      </p>
      <p>
        Flujo automático: el comprador pone su correo, paga con tarjeta o por transferencia a su CLABE Spin poniendo
        «datos» en el concepto, el servidor detecta el pago en su Gmail en alrededor de 1 minuto y le manda su código a
        ese correo, sin pedir folios ni referencias. Con el código entra y empieza su prueba gratis de 24 horas; después
        sigue con su pago activo.
      </p>

      <section className="card">
        <label htmlFor="cr-clabe">CLABE Spin (la misma de Ejercicio y Nutrición)</label>
        <input id="cr-clabe" placeholder="18 dígitos" value={clabe} onChange={(e) => setClabe(e.target.value)} />
        <label htmlFor="cr-bank">Banco</label>
        <input id="cr-bank" placeholder="Spin" value={bank} onChange={(e) => setBank(e.target.value)} />
        <label htmlFor="cr-holder">Titular de la cuenta</label>
        <input id="cr-holder" placeholder="Nombre del titular" value={holder} onChange={(e) => setHolder(e.target.value)} />
        <label htmlFor="cr-sm">Stripe: enlace suscripción mensual $399</label>
        <input id="cr-sm" placeholder="https://buy.stripe.com/…" value={stripeMonthly} onChange={(e) => setStripeMonthly(e.target.value)} />
        <label htmlFor="cr-sl">Stripe: enlace pago único $1,499</label>
        <input id="cr-sl" placeholder="https://buy.stripe.com/…" value={stripeLifetime} onChange={(e) => setStripeLifetime(e.target.value)} />
        <label htmlFor="cr-se">Stripe: enlace inglés intermedio $500/mes</label>
        <input id="cr-se" placeholder="https://buy.stripe.com/…" value={stripeEnglish} onChange={(e) => setStripeEnglish(e.target.value)} />
        <label htmlFor="cr-wa">WhatsApp para aclaraciones</label>
        <input id="cr-wa" placeholder="9981838125" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} />
        <label htmlFor="cr-pin">Tu PIN de creador (nuevo, para cambiarlo)</label>
        <input id="cr-pin" type="password" placeholder="Mínimo 4 caracteres" value={newPin} onChange={(e) => setNewPin(e.target.value)} />
        <label>
          <input type="checkbox" style={{ width: "auto" }} checked={saleMode} onChange={(e) => setSaleMode(e.target.checked)} />{" "}
          Activar modo venta: Al activarlo, quien entre sin código verá solo la página de venta. Usted entra con su PIN.
          Actívelo cuando su CLABE y enlaces de Stripe estén puestos.
        </label>
        <div className="sales-bar" style={{ marginTop: "0.8rem" }}>
          <button type="button" className="btn-primary" onClick={() => void save()}>Guardar configuración</button>
          <button type="button" className="btn-ghost" onClick={props.onBack}>Ver página de venta</button>
          <button type="button" className="btn-ghost" onClick={() => void loadPayments()}>Ver alumnos y pagos</button>
        </div>
        {msg && <p>{msg}</p>}
      </section>

      {stats && (
        <section className="card">
          <h2>Estadísticas</h2>
          <div className="grid-2">
            <div className="stat"><b>{stats.students}</b>Alumnos</div>
            <div className="stat"><b>{stats.paymentsConfirmed}</b>Pagos aprobados</div>
            <div className="stat"><b>{stats.activations}</b>Activaciones</div>
            <div className="stat"><b>{stats.inTrial}</b>En prueba 24 h</div>
            <div className="stat"><b>{stats.paymentsPending}</b>Pendientes</div>
            <div className="stat"><b>{stats.englishActive}</b>Inglés intermedio activo</div>
            <div className="stat"><b>${money(stats.collected)}</b>Cobrado</div>
          </div>
        </section>
      )}

      {showPayments && (
        <section className="card">
          <h2>Pagos y activaciones</h2>
          {payments.length === 0 ? (
            <p>Todavía no hay pagos registrados.</p>
          ) : (
            payments.map((p) => (
              <div key={p.folio} className="card" style={{ background: "var(--surface2)" }}>
                <p><strong>{p.studentName ?? "—"} · {p.email}</strong></p>
                <p>
                  {p.kind === "monthly" ? "Mensualidad" : p.kind === "lifetime" ? "Pago único de por vida" : "Inglés intermedio"}
                  {p.englishExtra ? " + inglés intermedio" : ""} · ${money(p.amount)} MXN · {p.method === "stripe" ? "Tarjeta" : "Transferencia"} ·{" "}
                  {p.status === "confirmed" ? "Aprobado" : p.status === "rejected" ? "Rechazado" : "Esperando detección"}
                  {p.accessCode ? ` · Código ${p.accessCode}` : ""}
                </p>
                {p.status === "pending" && (
                  <div className="sales-bar">
                    <button type="button" className="btn-primary" onClick={() => void decide(p.folio, "confirm")}>Confirmar pago y activar</button>
                    <button type="button" className="btn-ghost" onClick={() => void decide(p.folio, "reject")}>Rechazar</button>
                  </div>
                )}
              </div>
            ))
          )}
        </section>
      )}
    </div>
  );
}

// ---------- Puerta de acceso (venta apagada: solo código o PIN) ----------
function AccessGate(props: {
  whatsapp: string;
  onEntered: (code: string) => void;
  onCreator: (pin: string) => void;
}): JSX.Element {
  const [code, setCode] = useState("");
  const [pin, setPin] = useState("");
  const [msg, setMsg] = useState("");
  const enterWithCode = async () => {
    setMsg("Verificando tu código…");
    try {
      const r = await api.checkAccess(code.trim());
      if (r.access) props.onEntered(code.trim());
      else setMsg("Tu mensualidad venció. Renueva tu pago y tu acceso sigue con el mismo código.");
    } catch {
      setMsg("Ese código no es válido o todavía no se activa. Revisa tu correo o escríbenos por WhatsApp.");
    }
  };
  const enterAsCreator = async () => {
    setMsg("Verificando tu código…");
    try {
      const r = await api.checkAccess("", pin);
      if (r.access) props.onCreator(pin);
      else setMsg("PIN incorrecto.");
    } catch {
      setMsg("No se pudo verificar el código. Inténtalo otra vez.");
    }
  };
  return (
    <div>
      <label htmlFor="g-code">Código de acceso</label>
      <input id="g-code" placeholder="XXXXXX" value={code} onChange={(e) => setCode(e.target.value)} />
      <div style={{ marginTop: "0.6rem" }}>
        <button type="button" className="btn-primary" onClick={() => void enterWithCode()}>Entrar</button>
      </div>
      <label htmlFor="g-pin">PIN del creador</label>
      <input id="g-pin" type="password" placeholder="PIN de salvador" value={pin} onChange={(e) => setPin(e.target.value)} />
      <div style={{ marginTop: "0.6rem" }}>
        <button type="button" className="btn-ghost" onClick={() => void enterAsCreator()}>Entrar como creador</button>
      </div>
      {msg && <p>{msg}</p>}
      <p className="small">¿Dudas con tu acceso? WhatsApp {props.whatsapp}</p>
    </div>
  );
}

// ---------- App ----------
export default function App(): JSX.Element {
  const [sale, setSale] = useState<SaleState | null>(null);
  const [loadError, setLoadError] = useState("");
  const [code, setCode] = useState<string | null>(() => localStorage.getItem("nova-tech-codigo"));
  const [pin, setPin] = useState<string | null>(null);
  const [isCreator, setIsCreator] = useState(false);
  const [progress, setProgress] = useState<ProgressData | null>(null);
  const [tab, setTab] = useState<Tab>("program");
  const [lessonId, setLessonId] = useState<string | null>(null);
  const [showCreator, setShowCreator] = useState(false);
  const [showTour, setShowTour] = useState(false);

  const loadSale = useCallback(async () => {
    try {
      const s = await api.state(code ?? undefined, pin ?? undefined);
      setSale(s);
    } catch {
      setLoadError("No se pudo cargar tu avance guardado.");
    }
  }, [code, pin]);

  const loadProgress = useCallback(async () => {
    if (!code) return;
    try {
      const p = await api.getProgress(code);
      setProgress(p);
    } catch {
      setProgress(null);
    }
  }, [code]);

  useEffect(() => {
    void loadSale();
  }, [loadSale]);

  useEffect(() => {
    if (code) void loadProgress();
  }, [code, loadProgress]);

  // Al fundador no se le pide clave en su teléfono: si ya entró con
  // su PIN, queda guardado en este aparato y entra directo.
  useEffect(() => {
    const savedPin = localStorage.getItem("nova-tech-creator-pin");
    if (!savedPin) return;
    api.checkAccess("", savedPin).then((r) => {
      if (r.access) { setPin(savedPin); setIsCreator(true); }
      else localStorage.removeItem("nova-tech-creator-pin");
    }).catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!localStorage.getItem("nova-tech-recorrido-visto")) {
      setShowTour(true);
      localStorage.setItem("nova-tech-recorrido-visto", "1");
    }
  }, []);

  const entered = code !== null && progress !== null;
  const hasAccess = entered || isCreator;

  const openLesson = (id: string) => {
    setLessonId(id);
    setTab("program");
    window.scrollTo(0, 0);
  };
  const nextLesson = () => {
    if (!lessonId) return;
    const idx = ALL_LESSONS.findIndex((l) => l.id === lessonId);
    const n = ALL_LESSONS[idx + 1];
    if (n) setLessonId(n.id);
    window.scrollTo(0, 0);
  };

  const goTourTarget = (target: TourTarget) => {
    if (target === "enroll" || target === "sales") {
      setTab("program");
      window.scrollTo(0, 0);
      return;
    }
    if (target === "program") setTab("program");
    if (target === "videos") setTab("videos");
    if (target === "projects" || target === "jobs") setTab("jobs");
    if (target === "mentor") setTab("mentor");
    window.scrollTo(0, 0);
  };

  const finalTourLabel = !hasAccess ? "Ir a inscribirme" : progress && progress.completedLessons.length >= 34 ? "Ir a Empleo y diploma" : progress && progress.completedLessons.length > 0 ? "Seguir con mi curso" : "Empezar mi primera lección";

  if (!sale) {
    return (
      <div className="wrap">
        <p>{loadError || "Cargando tu avance…"}</p>
        {loadError && <button type="button" className="btn-primary" onClick={() => void loadSale()}>Intentar otra vez</button>}
      </div>
    );
  }

  // Sin acceso y modo venta encendido: solo la página de venta.
  if (!hasAccess && sale.saleMode) {
    return (
      <div>
        <header className="masthead">
          <img className="logo" src={LOGO_DATA_URI} alt="Logotipo Instituto Nova Tech" />
          <h1>INSTITUTO <span className="gold">NOVA TECH</span> ®</h1>
          <p>Formación profesional en análisis de datos</p>
        </header>
        <main className="wrap">
          <SalesPage
            sale={sale}
            onTour={() => setShowTour(true)}
            onEntered={(c) => { localStorage.setItem("nova-tech-codigo", c); setCode(c); }}
            onCreator={(p) => { localStorage.setItem("nova-tech-creator-pin", p); setPin(p); setIsCreator(true); }}
          />
          <footer className="site">
            <p><strong>Instituto Nova Tech</strong></p>
            <p>Programa de Análisis de Datos · De Excel a analista de datos</p>
            <p>Mentoría personal, proyectos revisados, sesiones de preguntas, comunidad de alumnos y módulo de empleo. El diploma es interno del programa y acredita la terminación del curso; no es una certificación oficial de Microsoft ni de Tableau.</p>
            <p>® MARCA REGISTRADA</p>
          </footer>
        </main>
        {showTour && (
          <TourOverlay whatsapp={sale.whatsapp} finalLabel="Ir a inscribirme" onGo={goTourTarget} onClose={() => setShowTour(false)} />
        )}
      </div>
    );
  }

  // Sin acceso y modo venta apagado: solo entrada con código o PIN.
  if (!hasAccess) {
    return (
      <div>
        <header className="masthead">
          <img className="logo" src={LOGO_DATA_URI} alt="Logotipo Instituto Nova Tech" />
          <h1>INSTITUTO <span className="gold">NOVA TECH</span> ®</h1>
          <p>Formación profesional en análisis de datos</p>
        </header>
        <main className="wrap">
          <section className="card">
            <h2>Acceso de alumnos</h2>
            <p>Escríbelo y entras al curso completo. Al entrar empieza tu prueba gratis de 24 horas. El creador entra con su PIN de salvador.</p>
            <p className="muted">Las inscripciones se abren pronto. Si ya tienes tu código, escríbelo aquí.</p>
            <AccessGate
              whatsapp={sale.whatsapp}
              onEntered={(c) => { localStorage.setItem("nova-tech-codigo", c); setCode(c); }}
              onCreator={(p) => { localStorage.setItem("nova-tech-creator-pin", p); setPin(p); setIsCreator(true); }}
            />
          </section>
        </main>
        {showTour && (
          <TourOverlay whatsapp={sale.whatsapp} finalLabel="Ir a inscribirme" onGo={goTourTarget} onClose={() => setShowTour(false)} />
        )}
      </div>
    );
  }

  return (
    <div>
      <header className="masthead">
        <img className="logo" src={LOGO_DATA_URI} alt="Logotipo Instituto Nova Tech" />
        <h1>INSTITUTO <span className="gold">NOVA TECH</span> ®</h1>
        <p>Formación profesional en análisis de datos</p>
        <div className="sales-bar" style={{ justifyContent: "center" }}>
          <button id="tour-btn" type="button" className="btn-gold" onClick={() => setShowTour(true)}>Ver recorrido de bienvenida</button>
          {isCreator && <button type="button" className="btn-ghost" style={{ color: "#fff", borderColor: "#fff" }} onClick={() => setShowCreator(!showCreator)}>{showCreator ? "← Volver a mi curso (vista previa de venta)" : "Administración del instituto"}</button>}
          <button type="button" className="btn-ghost" style={{ color: "#fff", borderColor: "#fff" }} onClick={() => { localStorage.removeItem("nova-tech-codigo"); localStorage.removeItem("nova-tech-creator-pin"); setCode(null); setProgress(null); setIsCreator(false); setPin(null); setShowCreator(false); }}>Salir</button>
        </div>
      </header>

      <main className="wrap">
        {showCreator && isCreator && pin ? (
          <CreatorView pin={pin} sale={sale} onBack={() => setShowCreator(false)} onSaleChange={() => void loadSale()} />
        ) : lessonId && tab === "program" && progress ? (
          <LessonView lessonId={lessonId} progress={progress} code={code ?? ""} onBack={() => setLessonId(null)} onRefresh={() => void loadProgress()} onNext={nextLesson} />
        ) : !progress && !isCreator ? (
          <p>Cargando tu avance…</p>
        ) : tab === "program" && progress ? (
          <ProgramView progress={progress} code={code ?? ""} onOpenLesson={openLesson} onRefresh={() => void loadProgress()} onGoMentor={() => setTab("mentor")} />
        ) : tab === "mentor" && progress ? (
          <MentorView progress={progress} code={code ?? ""} onRefresh={() => void loadProgress()} />
        ) : tab === "jobs" && progress ? (
          <JobsView progress={progress} code={code ?? ""} onRefresh={() => void loadProgress()} onGoMentorInterview={() => setTab("mentor")} />
        ) : tab === "videos" ? (
          <VideosView onOpenLesson={openLesson} />
        ) : tab === "practice" ? (
          <PracticeView />
        ) : tab === "glossary" ? (
          <GlossaryView />
        ) : isCreator ? (
          <div>
            <p>Usted entra siempre con su PIN, gratis de por vida.</p>
            <button type="button" className="btn-primary" onClick={() => setShowCreator(true)}>Ir a la administración del instituto</button>
          </div>
        ) : (
          <p>Cargando tu avance…</p>
        )}
      </main>

      <nav className="tabs" aria-label="Secciones del curso">
        {(["program", "mentor", "jobs", "videos", "practice", "glossary"] as Tab[]).map((t) => (
          <button key={t} type="button" className={tab === t ? "active" : ""} onClick={() => { setTab(t); setLessonId(null); window.scrollTo(0, 0); }}>
            {t === "program" ? "Programa" : t === "mentor" ? "Mentor" : t === "jobs" ? "Empleo" : t === "videos" ? "Videos" : t === "practice" ? "Práctica" : "Glosario"}
          </button>
        ))}
      </nav>

      <footer className="site">
        <p><strong>Instituto Nova Tech</strong> ® MARCA REGISTRADA</p>
        <p>Programa de Análisis de Datos · De Excel a analista de datos</p>
        <p>Mentoría personal, proyectos revisados, sesiones de preguntas, comunidad de alumnos y módulo de empleo. El diploma es interno del programa y acredita la terminación del curso; no es una certificación oficial de Microsoft ni de Tableau.</p>
      </footer>

      {showTour && (
        <TourOverlay whatsapp={sale.whatsapp} finalLabel={finalTourLabel} onGo={goTourTarget} onClose={() => setShowTour(false)} />
      )}
    </div>
  );
}
