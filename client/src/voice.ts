// Instituto Nova Tech — voz del mentor Salvador en español.
// Lee en voz alta con la síntesis de voz del navegador (speechSynthesis),
// prefiriendo voz masculina en español de México (es-MX; luego es-419 /
// es-US, luego es-ES). Velocidad 0.98, tono 0.95. Solo suena una lectura
// a la vez: al reproducir otra, la anterior se detiene. Botones:
// Escuchar / Pausar / Detener, como en el artefacto original.
let current: SpeechSynthesisUtterance | null = null;
let onEndCallback: (() => void) | null = null;
let speakingLabel = "";

export function voiceSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

const MALE_NAMES = ["jorge", "diego", "carlos", "miguel", "juan", "alejandro", "fernando", "ricardo", "raul", "andrés", "andres", "pedro", "luis", "daniel", "sergio", "david"];
const FEMALE_NAMES = ["paulina", "lucia", "valentina", "mariana", "sofia", "sofía", "carmen", "laura", "andrea", "fernanda", "monica", "mónica", "alejandra", "elena", "rosa"];

function pickVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  const es = voices.filter((v) => v.lang.toLowerCase().startsWith("es"));
  if (es.length === 0) return null;
  const scored = es.map((v) => {
    let score = 0;
    const lang = v.lang.toLowerCase();
    if (lang === "es-mx") score += 10;
    else if (lang === "es-419" || lang === "es-us") score += 6;
    else if (lang === "es-es") score += 2;
    const name = v.name.toLowerCase();
    if (MALE_NAMES.some((n) => name.includes(n))) score += 4;
    if (FEMALE_NAMES.some((n) => name.includes(n))) score -= 4;
    return { v, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored[0]?.v ?? es[0] ?? null;
}

function cleanText(text: string): string {
  return text
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[#*_`>|]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function speakMentor(text: string, label: string, onEnd: () => void): void {
  stopSpeaking();
  const clean = cleanText(text);
  if (!clean) return;
  const u = new SpeechSynthesisUtterance(clean);
  u.lang = "es-MX";
  u.rate = 0.98;
  u.pitch = 0.95;
  const voice = pickVoice();
  if (voice) u.voice = voice;
  speakingLabel = label;
  current = u;
  u.onend = () => {
    current = null;
    onEndCallback?.();
  };
  u.onerror = () => {
    current = null;
    onEndCallback?.();
  };
  onEndCallback = onEnd;
  window.speechSynthesis.speak(u);
}

export function pauseSpeaking(): void {
  if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
    window.speechSynthesis.pause();
  }
}

export function resumeSpeaking(): void {
  if (window.speechSynthesis.paused) window.speechSynthesis.resume();
}

export function stopSpeaking(): void {
  window.speechSynthesis.cancel();
  current = null;
}

export function isSpeaking(): boolean {
  return window.speechSynthesis.speaking;
}

export function isPaused(): boolean {
  return window.speechSynthesis.paused;
}

export function getSpeakingLabel(): string {
  return speakingLabel;
}

export function reviewSpeechText(projectTitle: string, review: { score: number; verdict: string | null; strengths: string[]; improvements: string[]; nextStep: string | null }): string {
  return (
    `Revisión de su mentor del proyecto ${projectTitle}. Nota: ${review.score} de 100. ${review.verdict ?? ""} ` +
    `Fortalezas: ${review.strengths.join(". ")}. A mejorar: ${review.improvements.join(". ")}. Siguiente paso: ${review.nextStep ?? ""}`
  );
}
