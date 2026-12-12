// Instituto Nova Tech — voz del mentor Salvador en español.
// La voz más amigable y humana que tenga el aparato: se prefieren las
// voces naturales/neurales en español de México (Google, Microsoft
// Dalia/Jorge, Paulina en iPhone) y se lee frase por frase con pausas
// naturales, como una persona, no de corrido como robot. Velocidad y
// tono naturales (1.0). Solo suena una lectura a la vez.
let current: SpeechSynthesisUtterance | null = null;
let onEndCallback: (() => void) | null = null;
let speakingLabel = "";
let queueToken = 0;

export function voiceSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

// Voces conocidas por sonar humanas y cálidas en español.
const WARM_VOICES = [
  "dalia", // Microsoft Dalia (es-MX, natural)
  "jorge", // Microsoft Jorge (es-MX, natural)
  "paulina", // iPhone/iPad (es-MX)
  "mónica", "monica",
  "google español",
  "luciana",
  "valentina",
  "camila",
  "sofía", "sofia",
  "elena",
  "diego",
  "carlos",
];

function pickVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  const es = voices.filter((v) => v.lang.toLowerCase().startsWith("es"));
  if (es.length === 0) return null;
  const scored = es.map((v) => {
    let score = 0;
    const lang = v.lang.toLowerCase();
    const name = v.name.toLowerCase();
    if (lang === "es-mx") score += 12;
    else if (lang === "es-419" || lang === "es-us") score += 7;
    else if (lang === "es-es") score += 2;
    // Voces naturales/neurales: suenan a persona, no a robot.
    if (name.includes("natural") || name.includes("neural")) score += 14;
    if (name.includes("google")) score += 8;
    if (name.includes("microsoft")) score += 6;
    if (name.includes("premium") || name.includes("enhanced") || name.includes("mejorada")) score += 6;
    const warmIdx = WARM_VOICES.findIndex((n) => name.includes(n));
    if (warmIdx >= 0) score += 10 - Math.min(warmIdx, 9);
    // Las voces compactas de Apple suenan metálicas: al final.
    if (name.includes("compact")) score -= 10;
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

// Frase por frase, con su pausa: así respira como una persona.
function splitSentences(text: string): string[] {
  const parts = text.match(/[^.!?…]+[.!?…]+["»)]?\s*/g);
  if (!parts) return [text];
  const rest = text.slice(parts.join("").length).trim();
  const out = parts.map((p) => p.trim()).filter(Boolean);
  if (rest) out.push(rest);
  return out.length ? out : [text];
}

export function speakMentor(text: string, label: string, onEnd: () => void): void {
  stopSpeaking();
  const clean = cleanText(text);
  if (!clean) return;
  const token = ++queueToken;
  const voice = pickVoice();
  const sentences = splitSentences(clean);
  onEndCallback = onEnd;
  speakingLabel = label;
  sentences.forEach((sentence, i) => {
    const u = new SpeechSynthesisUtterance(sentence);
    u.lang = voice?.lang ?? "es-MX";
    u.rate = 1.0;
    u.pitch = 1.0;
    if (voice) u.voice = voice;
    if (i === sentences.length - 1) {
      u.onend = () => {
        if (token !== queueToken) return;
        current = null;
        onEndCallback?.();
      };
      u.onerror = () => {
        if (token !== queueToken) return;
        current = null;
        onEndCallback?.();
      };
    }
    current = u;
    window.speechSynthesis.speak(u);
  });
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
  queueToken++;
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
