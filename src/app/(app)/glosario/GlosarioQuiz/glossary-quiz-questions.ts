import { shuffle } from '@/components/quiz/quiz-helpers';
import type { QuizQuestion } from '@/components/quiz/QuizEngine/QuizEngine';
import { GLOSSARY_QUIZ_LENGTH } from '@/lib/achievements';

/** Preguntas por ronda: la misma constante que usan los logros (una ronda
 *  perfecta solo cuenta si tiene todas las preguntas). */
const QUIZ_LENGTH = GLOSSARY_QUIZ_LENGTH;

const OPTION_COUNT = 4;
const EXPLANATION_MAX = 220;

/** Paises con pregunta de origen. 'general' (fandom, pan-asiatico) queda
 *  afuera: no tiene un origen unico que preguntar. */
export const QUIZ_ORIGIN_COUNTRIES = [
  'thailand',
  'korea',
  'japan',
  'china',
] as const;

export type QuizOriginCountry = (typeof QUIZ_ORIGIN_COUNTRIES)[number];

/** Tipos de pregunta: que significa el termino, que termino tiene este
 *  significado, de que pais viene y como se escribe en su alfabeto. */
export type QuizQuestionKind = 'meaning' | 'term' | 'origin' | 'script';

export const QUIZ_QUESTION_KINDS: readonly QuizQuestionKind[] = [
  'meaning',
  'term',
  'origin',
  'script',
];

export interface GlossaryQuizTerm {
  slug: string;
  term: string;
  transliteration: string | null;
  country: string;
  category: string;
  meaning: string;
  context: string;
}

/** Textos que dependen del idioma de la UI (el contenido de los terminos
 *  esta en español, como el resto del glosario). */
export interface GlossaryQuizText {
  prompt: (
    kind: QuizQuestionKind,
    values: { term: string; meaning: string }
  ) => string;
  countryLabel: (country: QuizOriginCountry) => string;
}

export interface GlossaryQuizQuestion extends QuizQuestion {
  kind: QuizQuestionKind;
}

/** Como se muestra el termino: la transliteracion si la hay (Faen), si no
 *  el termino tal cual (Shipper). */
export function displayTerm(term: GlossaryQuizTerm): string {
  return term.transliteration ?? term.term;
}

// Fuera de latin basico/extendido: tailandes, hangul, kana, kanji, hanzi.
const NON_LATIN = /[^\u0000-\u024F\u1E00-\u1EFF\u2000-\u206F]/u;

function hasNativeScript(term: GlossaryQuizTerm): boolean {
  return (
    term.transliteration !== null &&
    term.term !== term.transliteration &&
    NON_LATIN.test(term.term)
  );
}

function isOriginCountry(country: string): country is QuizOriginCountry {
  return (QUIZ_ORIGIN_COUNTRIES as readonly string[]).includes(country);
}

/** Valor que se pregunta en cada tipo (la respuesta correcta). */
function answerFor(
  kind: Exclude<QuizQuestionKind, 'origin'>,
  term: GlossaryQuizTerm
): string {
  if (kind === 'meaning') return term.meaning;
  if (kind === 'term') return displayTerm(term);
  return term.term;
}

/** Tres distractores distintos entre si y de la respuesta. Primero de la
 *  misma categoria y pais (mas dificil), despues de la misma categoria o
 *  pais, despues cualquiera. */
function pickDistractors(
  kind: Exclude<QuizQuestionKind, 'origin'>,
  term: GlossaryQuizTerm,
  pool: GlossaryQuizTerm[]
): string[] | null {
  const correct = answerFor(kind, term);
  const candidates = pool.filter(
    (other) => other !== term && (kind !== 'script' || hasNativeScript(other))
  );
  const closeness = (other: GlossaryQuizTerm) =>
    Number(other.category === term.category) +
    Number(other.country === term.country);
  const ranked = shuffle(candidates).sort(
    (a, b) => closeness(b) - closeness(a)
  );
  const picked: string[] = [];
  for (const other of ranked) {
    const value = answerFor(kind, other);
    if (value === correct || picked.includes(value)) continue;
    picked.push(value);
    if (picked.length === OPTION_COUNT - 1) return picked;
  }
  return null;
}

function truncate(text: string): string {
  return text.length <= EXPLANATION_MAX
    ? text
    : `${text.slice(0, EXPLANATION_MAX - 1).trimEnd()}…`;
}

function firstSentence(text: string): string {
  const end = text.search(/[.!?](\s|$)/);
  return end >= 0 ? text.slice(0, end + 1) : text;
}

/** Lo que se muestra despues de responder, para aprender algo aunque se
 *  haya acertado: el significado (si no era la pregunta) y la primera
 *  oracion del contexto. */
export function quizExplanation(
  kind: QuizQuestionKind,
  term: GlossaryQuizTerm
): string {
  const context = firstSentence(term.context);
  return truncate(
    kind === 'meaning'
      ? context
      : `${displayTerm(term)}: ${term.meaning.replace(/[.\s]+$/, '')}. ${context}`
  );
}

function buildQuestion(
  kind: QuizQuestionKind,
  term: GlossaryQuizTerm,
  pool: GlossaryQuizTerm[],
  text: GlossaryQuizText,
  index: number
): GlossaryQuizQuestion | null {
  let correct: string;
  let distractors: string[] | null;
  if (kind === 'origin') {
    if (!isOriginCountry(term.country)) return null;
    correct = text.countryLabel(term.country);
    distractors = QUIZ_ORIGIN_COUNTRIES.filter(
      (country) => country !== term.country
    ).map((country) => text.countryLabel(country));
  } else {
    if (kind === 'script' && !hasNativeScript(term)) return null;
    correct = answerFor(kind, term);
    distractors = pickDistractors(kind, term, pool);
  }
  if (!distractors) return null;
  const options = shuffle([correct, ...distractors]);
  return {
    id: `${term.slug}-${kind}-${index}`,
    kind,
    prompt: text.prompt(kind, {
      term: displayTerm(term),
      meaning: term.meaning,
    }),
    options,
    correctIndex: options.indexOf(correct),
    explanation: quizExplanation(kind, term),
    learnMoreHref: `/glosario/${term.slug}`,
  };
}

/** Arma una ronda: terminos distintos y tipos de pregunta rotando, para que
 *  cada ronda mezcle significado, termino, origen y escritura. Si un termino
 *  no sirve para el tipo que le toca (ej. "Shipper" no tiene alfabeto
 *  propio), prueba el siguiente tipo. */
export function buildGlossaryQuiz(
  terms: GlossaryQuizTerm[],
  text: GlossaryQuizText
): GlossaryQuizQuestion[] {
  const kinds = shuffle([...QUIZ_QUESTION_KINDS]);
  const questions: GlossaryQuizQuestion[] = [];
  for (const term of shuffle(terms)) {
    if (questions.length === QUIZ_LENGTH) break;
    const start = questions.length % kinds.length;
    for (let offset = 0; offset < kinds.length; offset++) {
      const kind = kinds[(start + offset) % kinds.length];
      const question = buildQuestion(kind, term, terms, text, questions.length);
      if (question) {
        questions.push(question);
        break;
      }
    }
  }
  return questions;
}
