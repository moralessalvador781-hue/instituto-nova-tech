// Instituto Nova Tech — recorrido de bienvenida (9 pasos).
// Se abre solo la primera vez en cada dispositivo (marca
// `nova-tech-recorrido-visto` en localStorage) y se puede volver a ver
// con el botón «Ver recorrido de bienvenida».
import { useState } from "react";
import { MODULES } from "./course";

export type TourTarget = "sales" | "program" | "videos" | "projects" | "mentor" | "jobs" | "enroll";

export type TourStep = {
  title: string;
  body: string[];
  bullets?: string[];
  numbered?: string[];
  actionLabel?: string;
  actionTarget?: TourTarget;
};

export function buildTourSteps(whatsapp: string): TourStep[] {
  return [
    {
      title: "Bienvenido al Instituto Nova Tech",
      body: [
        "Este es el curso De Excel a analista de datos, pensado para empleados de oficina que ya usan Excel y quieren subir de puesto o cambiar a analista de datos sin dejar su empleo, en español y a su ritmo.",
        "En este recorrido breve le mostramos qué incluye el curso, cómo empezar y cómo inscribirse. Puede saltarlo cuando quiera y volver a verlo después.",
      ],
    },
    {
      title: "Los 8 módulos del programa",
      body: [
        "La ruta va paso a paso, de lo que ya conoce a lo profesional:",
        "El inglés básico para analistas ya está incluido; el intermedio es un extra opcional de $500 MXN al mes.",
      ],
      bullets: MODULES.map((m) => `Módulo ${m.n} · ${m.title} — ${m.n === 1 ? 4 : m.n === 2 ? 3 : m.n === 3 ? 2 : m.n === 4 ? 2 : m.n === 5 ? 5 : 6} lecciones`),
      actionLabel: "Ver el programa",
      actionTarget: "program",
    },
    {
      title: "Lecciones con video en español",
      body: ["Son 34 lecciones y cada una tiene su clase en video en español, que se reproduce aquí mismo, sin salir del aula virtual."],
      bullets: [
        "Cada lección trae su objetivo, la explicación escrita y ejemplos de oficina.",
        "Al final hay una evaluación corta con corrección inmediata.",
        "Su avance se guarda solo: al volver, sigue donde se quedó.",
        "Además tiene laboratorio de práctica, glosario y la sección Videos con todas las clases en orden.",
      ],
      actionLabel: "Ver las clases en video",
      actionTarget: "videos",
    },
    {
      title: "18 proyectos revisados por su mentor",
      body: ["No basta con ver videos: durante el curso entrega 18 proyectos reales —ventas, inventario, clientes, dashboards en Power BI y Tableau— y su mentor Salvador los revisa uno por uno."],
      bullets: [
        "Cada proyecto recibe nota de 0 a 100, fortalezas, mejoras y el siguiente paso concreto.",
        "Los mensajes y las revisiones del mentor se pueden escuchar en voz alta en español, con reproducir, pausar y detener.",
        "El mentor también resuelve sus dudas por chat y conoce su avance.",
        "Esos proyectos forman su portafolio para postularse a empleo.",
      ],
      actionLabel: "Ver los proyectos",
      actionTarget: "projects",
    },
    {
      title: "Sesiones de preguntas y comunidad",
      body: [
        "Cada semana hay sesión grupal de preguntas con el mentor: reserva su lugar, deja su duda y recibe respuesta directa, con ejemplo de oficina y una tarea pequeña.",
        "Y en la comunidad de alumnos comparte su avance, su proyecto o su duda con los demás estudiantes del instituto. Todo está en la sección Mentor.",
      ],
      actionLabel: "Ir a Mentor",
      actionTarget: "mentor",
    },
    {
      title: "Módulo de empleo y diploma",
      body: ["Al terminar, el módulo de empleo lo acompaña a conseguir el puesto: lista de preparación, CV, LinkedIn, portafolio y práctica de entrevistas con el mentor."],
      bullets: [
        "Diploma descargable del Instituto Nova Tech con su avance real, al completar lecciones y proyectos.",
        "Registro de sus postulaciones dentro del curso.",
        "Garantía de reembolso: si termina todo, se postula y en 6 meses desde su diploma no consigue trabajo, se le devuelve su dinero.",
      ],
      actionLabel: "Ver Empleo y diploma",
      actionTarget: "jobs",
    },
    {
      title: "Cómo empezar",
      body: [],
      numbered: [
        "Entre con su código de acceso: al entrar empieza su prueba gratis de 24 horas.",
        "En Programa, toque «Comenzar la primera lección» y avance en orden, módulo por módulo.",
        "En Mentor ponga su nombre, su meta y sus minutos al día: con 30 minutos diarios, 5 días por semana, el programa se termina en unas semanas de lectura y práctica, además de los videos.",
        "Entregue cada proyecto cuando toque y reserve su lugar en la sesión semanal de preguntas.",
      ],
      actionLabel: "Ir al programa",
      actionTarget: "program",
    },
    {
      title: "Cómo inscribirse",
      body: ["$1,840 MXN/mes — Mensualidad, renovable y cancelable cuando quiera.", "$14,700 MXN — Pago único: el curso es suyo de por vida."],
      numbered: [
        "Ponga su correo en la página de inscripción y elija cómo pagar.",
        "Pague con tarjeta por Stripe o por transferencia a la CLABE poniendo «datos» en el concepto. Sin folios ni referencias.",
        "El sistema detecta su pago en alrededor de 1 minuto y le manda su código de acceso a ese correo.",
        `Escriba el código, entre y empiece su prueba gratis de 24 horas. Dudas: WhatsApp ${whatsapp}.`,
      ],
      actionLabel: "Ir a inscribirme",
      actionTarget: "enroll",
    },
    {
      title: "Todo listo para comenzar",
      body: [
        "Ya conoce el instituto: 8 módulos, 34 lecciones con video en español, 18 proyectos con revisión del mentor, sesiones de preguntas, comunidad, módulo de empleo y diploma con garantía de reembolso.",
        "Puede volver a ver este recorrido cuando quiera con el botón «Ver recorrido de bienvenida».",
      ],
    },
  ];
}

export function TourOverlay(props: {
  whatsapp: string;
  finalLabel: string;
  onGo: (target: TourTarget) => void;
  onClose: () => void;
}): JSX.Element {
  const steps = buildTourSteps(props.whatsapp);
  const [idx, setIdx] = useState(0);
  const step = steps[idx] ?? steps[0]!;
  const last = idx === steps.length - 1;
  return (
    <div className="tour-backdrop" role="dialog" aria-label="Recorrido de bienvenida">
      <div className="tour-card">
        <div className="tour-head">
          <div>
            <div className="tour-kicker">Recorrido de bienvenida</div>
            <div className="tour-step">Paso {idx + 1} de {steps.length}</div>
          </div>
          <button type="button" className="btn-ghost" onClick={props.onClose}>Saltar</button>
        </div>
        <h2 className="tour-title">{step.title}</h2>
        {step.body.map((p, i) => (
          <p key={i} className="tour-body">{p}</p>
        ))}
        {step.bullets && (
          <ul className="tour-list">
            {step.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        )}
        {step.numbered && (
          <ol className="tour-list">
            {step.numbered.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ol>
        )}
        <div className="tour-actions">
          <button type="button" className="btn-ghost" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>
            Atrás
          </button>
          {!last && (
            <button type="button" className="btn-primary" onClick={() => setIdx(idx + 1)}>
              Siguiente
            </button>
          )}
          {last && (
            <button type="button" className="btn-primary" onClick={() => { props.onClose(); props.onGo("program"); }}>
              {props.finalLabel}
            </button>
          )}
        </div>
        {step.actionLabel && step.actionTarget && (
          <button type="button" className="btn-link" onClick={() => { props.onClose(); props.onGo(step.actionTarget!); }}>
            {step.actionLabel}
          </button>
        )}
      </div>
    </div>
  );
}
