// Instituto Nova Tech — orden del curso (8 módulos, 34 lecciones).
// El orden en pantalla es el del arreglo ORDER. Nota: el «Proyecto
// final» pertenece al Módulo 5, pero en el orden del curso aparece en
// último lugar (lección 34 de 34), como en el artefacto original.
import { LESSONS, type Lesson } from "./content";
import { ENGLISH_LESSONS } from "./english";

export const MODULES: { n: number; title: string; note?: string }[] = [
  { n: 1, title: "Fundamentos" },
  { n: 2, title: "Excel y hojas de cálculo" },
  { n: 3, title: "SQL" },
  { n: 4, title: "Python" },
  { n: 5, title: "Dashboards, IA y proyecto" },
  { n: 6, title: "Nivel profesional" },
  { n: 7, title: "Inglés básico para analistas (incluido)" },
  { n: 8, title: "Inglés intermedio (extra $500/mes)", note: "Extra opcional de $500 MXN al mes." },
];

export const ORDER: string[] = [
  "que-es-un-dato",
  "promedio-y-compania",
  "graficas",
  "estadistica-aplicada",
  "hojas-de-calculo",
  "tablas-dinamicas",
  "limpiar-datos",
  "sql",
  "sql-joins",
  "python-pandas",
  "prediccion-intro",
  "power-bi",
  "tableau",
  "ia-para-analizar",
  "portafolio",
  "inferencia",
  "sql-ventanas",
  "pandas-limpieza",
  "ab-testing",
  "storytelling",
  "automatizar",
  "ingles-excel",
  "ingles-sql",
  "ingles-python",
  "ingles-vacantes",
  "ingles-entrevista",
  "ingles-oficina",
  "ingles2-dashboard",
  "ingles2-reuniones",
  "ingles2-entrevista",
  "ingles2-correos",
  "ingles2-negociar",
  "ingles2-remoto",
  "proyecto-final",
];

const BY_ID = new Map<string, Lesson>([...LESSONS, ...ENGLISH_LESSONS].map((l) => [l.id, l]));

export const ALL_LESSONS: Lesson[] = ORDER.map((id) => {
  const l = BY_ID.get(id);
  if (!l) throw new Error(`Lección sin contenido: ${id}`);
  return l;
});

export function lessonById(id: string): Lesson | undefined {
  return BY_ID.get(id);
}

export function lessonsOfModule(n: number): Lesson[] {
  return ALL_LESSONS.filter((l) => l.module === n);
}

export const TOTAL_MINUTES = ALL_LESSONS.reduce((a, l) => a + l.minutes, 0); // 376
export const BASE_MINUTES = ALL_LESSONS.filter((l) => l.module <= 2).reduce((a, l) => a + l.minutes, 0); // 61
