// ===== MODELO FIEL DEL FLUJO SPIRIO (manifestación) — ES / Frecuencia Áurea =====
import { BRAND } from "./brand";

export type GoalKey =
  | "amor"
  | "abundancia"
  | "exito"
  | "alegria"
  | "confianza"
  | "suenos";

export interface Goal {
  label: string;
  em: string;
  word: string;
}

export const GOALS: Record<GoalKey, Goal> = {
  amor: { label: "Amor", em: "❤️", word: "amor" },
  abundancia: { label: "Abundancia", em: "💸", word: "abundancia" },
  exito: { label: "Éxito", em: "🌟", word: "éxito" },
  alegria: { label: "Alegría", em: "😊", word: "alegría" },
  confianza: { label: "Confianza", em: "💪", word: "confianza" },
  suenos: { label: "La vida de mis sueños", em: "🤔", word: "la vida de tus sueños" },
};

export const SCALE = ["Siempre", "A menudo", "Rara vez", "Nunca"];
export const SCALE_SUB = "Elige la palabra que mejor te describe";

export interface Opt {
  t: string;
  em?: string;
  d?: string;
  img?: string;
}

export type ScreenType =
  | "hero"
  | "single"
  | "info"
  | "scale"
  | "input"
  | "goal"
  | "consciousness"
  | "diagnosis"
  | "multi"
  | "pillars"
  | "prediction"
  | "loading"
  | "plan"
  | "discount"
  | "offer";

export interface Screen {
  type: ScreenType;
  n?: string;
  q?: string;
  sub?: string;
  title?: string;
  gold?: string;
  cta?: string;
  eyebrow?: string;
  opts?: Opt[];
  max?: number;
  key?: string;
  input?: "text" | "email";
  placeholder?: string;
  skip?: boolean;
  simple?: boolean;
  bg?: string;
  logos?: string[];
}

export const SCREENS: Screen[] = [
  {
    type: "hero",
    title:
      'Conviértete en una persona de altas vibraciones <span class="hl">y manifiesta tus sueños en la realidad</span> con {sonido}',
    sub: "Elige una opción para empezar",
  },
  {
    type: "single",
    n: "1/21",
    q: "¿Cuál es tu edad?",
    sub: "Solo la usamos para personalizar tu plan",
    opts: [
      { t: "18–34", img: "/spirio/age-1-olivia-18-34.webp" },
      { t: "35–49", img: "/spirio/age-2-isabella-35-49.webp" },
      { t: "50–64", img: "/spirio/age-3-ava-50-64.webp" },
      { t: "65+", img: "/spirio/age-4-charlotte-65plus.webp" },
    ],
  },
  {
    type: "info",
    bg: "/spirio/info-energy-background-2.webp",
    title:
      "Lo que atraes es el reflejo de las señales que emites con tu mente y tu espíritu",
    sub: "Vas a completar unas frases para que entendamos la vibración de tu señal. Después te ayudamos a sintonizarla.",
    gold: "Sé honesto para obtener el resultado más preciso",
    cta: "Continuar",
  },
  { type: "scale", n: "2/21", q: "Yo _ tengo suficiente energía para hacer todo lo que quiero" },
  { type: "scale", n: "3/21", q: "Yo _ espero tener éxito cuando empiezo algo nuevo" },
  { type: "scale", n: "4/21", q: "Yo _ cargo culpa o preocupación por cosas del pasado" },
  { type: "scale", n: "5/21", q: "Yo _ me irrito o me enojo por cosas pequeñas" },
  { type: "scale", n: "6/21", q: "Yo _ repaso una y otra vez situaciones negativas en mi mente" },
  { type: "scale", n: "7/21", q: "Yo _ doy por hecho que los demás tienen malas intenciones conmigo" },
  { type: "scale", n: "8/21", q: "Yo _ espero el peor resultado antes de darle una oportunidad a las cosas" },
  {
    type: "info",
    bg: "/spirio/info-energy-background-2.webp",
    title: "Esperar lo peor es un mecanismo de defensa",
    sub: "Tu mente imagina el fracaso para protegerte del golpe. El problema es que, cuanto más te enfocas en lo que temes, más probable es que lo atraigas ⚡",
    cta: "Continuar",
  },
  { type: "scale", n: "9/21", q: "Yo _ me critico más de lo que me animo" },
  { type: "scale", n: "10/21", q: "Yo _ siento que las emociones me sobrepasan sin saber por qué" },
  { type: "scale", n: "11/21", q: "Yo _ dudo de mis capacidades aun cuando tengo talento de sobra" },
  { type: "scale", n: "12/21", q: "Yo _ prefiero no ser el centro de atención" },
  { type: "scale", n: "13/21", q: "Yo _ evito cosas nuevas por miedo al fracaso o al juicio de los demás" },
  {
    type: "info",
    bg: "/spirio/info-energy-background-2.webp",
    title: "Las personas más conscientes tienden a pensar de más",
    sub: "Cuanto más te analizas, más dudas aparecen y más te frenas. Vamos a ayudarte a soltar esas dudas y avanzar hacia la vida que deseas.",
    cta: "Continuar",
  },
  {
    type: "input",
    key: "name",
    q: "¿Cuál es tu nombre?",
    placeholder: "Tu nombre",
    input: "text",
    sub: "Para personalizar tu plan",
    skip: true,
  },
  { type: "info", bg: "/spirio/info-desire-forest-meditation.webp", title: "{name}, ¿qué es lo que más deseas en este momento?", sub: "", cta: "Continuar" },
  { type: "goal" },
  { type: "consciousness" },
  { type: "loading", simple: true, title: "Analizando tus respuestas…" },
  { type: "diagnosis" },
  {
    type: "single",
    q: "¿Estás familiarizado con las técnicas de manifestación?",
    sub: "Elige la más relevante",
    opts: [
      { t: "No, no realmente", em: "❌" },
      { t: "Sí, un poco", em: "✅" },
    ],
  },
  {
    type: "info",
    title: "La manifestación no es magia",
    sub: "Un estudio de la Universidad de California sugiere que la visualización mejora la conectividad neuronal y reduce la ansiedad. Y una investigación de la Escuela de Medicina de Harvard muestra que los hábitos espirituales aumentan la felicidad y la salud.",
    logos: ["/spirio/offer-science-ucla-logo.webp", "/spirio/offer-science-harvard-logo.webp"],
    cta: "Continuar",
  },
  {
    type: "multi",
    n: "15/21",
    q: "¿Qué te gustaría dejar atrás?",
    sub: "Elige hasta 2",
    max: 2,
    opts: [
      { t: "La escasez y las deudas", em: "💳" },
      { t: "El exceso de pensamiento", em: "🤯" },
      { t: "La tristeza y el desánimo", em: "😢" },
      { t: "La confusión y la falta de rumbo", em: "😵‍💫" },
      { t: "Otro", em: "✍️" },
    ],
  },
  {
    type: "single",
    q: "¿Cuál de estos métodos te llama más?",
    sub: "Elige la opción más relevante",
    opts: [
      { t: "Sonidos binaurales", d: "Sonidos para sintonizarte con la frecuencia que deseas", img: "/spirio/techniques-1-binaural-beats.webp" },
      { t: "Prácticas de liberación", d: "Deja ir los bloqueos que retienen tus deseos", img: "/spirio/techniques-2-release-practises.webp" },
      { t: "Meditaciones guiadas", d: "Visualiza tu deseo como si ya estuviera cumplido", img: "/spirio/techniques-3-guided-meditations.webp" },
      { t: "Afirmaciones", d: "Reconecta tu mente con palabras de poder", img: "/spirio/techniques-4-affirmations.webp" },
      { t: "Reinicios somáticos", d: "Calma tu cuerpo para alinearte con tu meta", img: "/spirio/techniques-5-somatic-resets.webp" },
      { t: "Sanación sonora", d: "Restaura tu energía con tonos sanadores", img: "/spirio/techniques-6-sound-healing.webp" },
    ],
  },
  { type: "pillars" },
  {
    type: "single",
    n: "17/21",
    q: "¿Cuánto tiempo puedes dedicarle al día?",
    sub: "Tu plan se ajusta a tu ritmo",
    opts: [{ t: "5–10 min" }, { t: "10–15 min" }, { t: "15–20 min" }, { t: "20+ min" }],
  },
  {
    type: "info",
    bg: "/spirio/worldmap-users-map.webp",
    title: "No estás en soledad en este camino",
    sub: "Más de 284.000 personas ya están reprogramando su frecuencia con este método. Hoy te unes a ellas.",
    cta: "Continuar",
  },
  {
    type: "multi",
    n: "18/21",
    q: "¿Cómo te gustaría sentirte?",
    sub: "Elige hasta 2",
    max: 2,
    opts: [
      { t: "Imparable y con energía", em: "🤩" },
      { t: "En paz por dentro", em: "🥹" },
      { t: "Con seguridad y claridad", em: "😌" },
      { t: "Otro", em: "✍️" },
    ],
  },
  { type: "prediction" },
  { type: "loading", title: "Creando tu plan para atraer {goal}…" },
  {
    type: "single",
    key: "optin",
    q: `¿Quieres recibir tu plan personalizado de ${BRAND}?`,
    opts: [
      { t: "¡Sí, lo quiero!", em: "🙌" },
      { t: "No, ahora no", em: "🙅" },
    ],
  },
  { type: "plan" },
  { type: "discount" },
  { type: "offer" },
];
