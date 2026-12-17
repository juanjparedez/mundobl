/**
 * Trivia del glosario: cada ronda trae 8 preguntas de términos distintos,
 * 4 opciones únicas con la correcta adentro, mezcla los cuatro tipos de
 * pregunta y nunca pregunta el origen de un término "general" ni la
 * escritura de uno que no tiene alfabeto propio.
 */
import assert from 'node:assert/strict';
import { CULTURAL_GLOSSARY } from '../src/data/cultural-glossary';
import { GLOSSARY_QUIZ_LENGTH } from '../src/lib/achievements';
import {
  QUIZ_ORIGIN_COUNTRIES,
  buildGlossaryQuiz,
  displayTerm,
  quizExplanation,
  type GlossaryQuizTerm,
  type GlossaryQuizText,
  type QuizQuestionKind,
} from '../src/app/(app)/glosario/GlosarioQuiz/glossary-quiz-questions';

const terms: GlossaryQuizTerm[] = CULTURAL_GLOSSARY.map((term, index) => ({
  slug: `term-${index}`,
  term: term.term,
  transliteration: term.transliteration ?? null,
  country: term.country,
  category: term.category,
  meaning: term.meaning,
  context: term.context,
}));

const text: GlossaryQuizText = {
  prompt: (kind, values) => `${kind}|${values.term}|${values.meaning}`,
  countryLabel: (country) => `country:${country}`,
};

const bySlug = new Map(terms.map((term) => [term.slug, term]));
const seenKinds = new Set<QuizQuestionKind>();

for (let round = 0; round < 50; round++) {
  const questions = buildGlossaryQuiz(terms, text);
  assert.equal(questions.length, GLOSSARY_QUIZ_LENGTH, 'full round');
  const slugs = questions.map((q) => q.learnMoreHref);
  assert.equal(new Set(slugs).size, slugs.length, 'distinct terms per round');
  assert.ok(
    new Set(questions.map((q) => q.kind)).size >= 3,
    'a round mixes question kinds'
  );

  for (const question of questions) {
    seenKinds.add(question.kind);
    const slug = question.learnMoreHref!.replace('/glosario/', '');
    const term = bySlug.get(slug)!;
    assert.ok(term, 'links to the asked term');
    assert.equal(question.options.length, 4, 'four options');
    assert.equal(new Set(question.options).size, 4, 'unique options');
    const correct = question.options[question.correctIndex];
    assert.ok(correct !== undefined, 'correct answer is an option');

    if (question.kind === 'meaning') assert.equal(correct, term.meaning);
    if (question.kind === 'term') assert.equal(correct, displayTerm(term));
    if (question.kind === 'origin') {
      assert.notEqual(term.country, 'general');
      assert.equal(correct, `country:${term.country}`);
      assert.deepEqual(
        [...question.options].sort(),
        QUIZ_ORIGIN_COUNTRIES.map((c) => `country:${c}`).sort()
      );
    }
    if (question.kind === 'script') {
      assert.equal(correct, term.term);
      assert.ok(term.transliteration, 'script needs a transliteration');
      for (const option of question.options)
        assert.ok(/[^\u0000-\u024F]/u.test(option), 'non-Latin options');
    }
    assert.ok(question.explanation!.length <= 220, 'short explanation');
  }
}

assert.deepEqual(
  [...seenKinds].sort(),
  ['meaning', 'origin', 'script', 'term'],
  'every question kind shows up'
);

const khun = terms.find((term) => term.transliteration === 'Khun')!;
assert.ok(
  quizExplanation('origin', khun).startsWith('Khun: '),
  'explanation names the term when the meaning was not the question'
);
assert.ok(!quizExplanation('meaning', khun).startsWith('Khun: '));

// Pocos terminos: no rompe, arma lo que puede.
const tiny = buildGlossaryQuiz(terms.slice(0, 3), text);
assert.ok(tiny.length <= 3);
for (const question of tiny) assert.equal(question.options.length, 4);

console.log('glossary quiz ok');
