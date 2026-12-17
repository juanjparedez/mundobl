'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { QuizEngine } from '@/components/quiz/QuizEngine/QuizEngine';
import { useBestScore } from '@/components/quiz/useBestScore';
import type { TranslationKey } from '@/i18n/messages';
import {
  buildGlossaryQuiz,
  type GlossaryQuizTerm,
  type GlossaryQuizText,
  type QuizOriginCountry,
  type QuizQuestionKind,
} from './glossary-quiz-questions';

type Translate = (
  key: TranslationKey,
  params?: Record<string, string | number>
) => string;

const PROMPT_KEYS: Record<QuizQuestionKind, TranslationKey> = {
  meaning: 'glosarioQuiz.promptTemplate',
  term: 'glosarioQuiz.promptTermTemplate',
  origin: 'glosarioQuiz.promptOriginTemplate',
  script: 'glosarioQuiz.promptScriptTemplate',
};

const COUNTRY_KEYS: Record<QuizOriginCountry, TranslationKey> = {
  thailand: 'glosario.countryThailand',
  korea: 'glosario.countryKorea',
  japan: 'glosario.countryJapan',
  china: 'glosario.countryChina',
};

function quizText(t: Translate): GlossaryQuizText {
  return {
    prompt: (kind, values) => t(PROMPT_KEYS[kind], values),
    countryLabel: (country) => t(COUNTRY_KEYS[country]),
  };
}

/** Trivia del Glosario: reusa el motor genérico QuizEngine con preguntas
 *  armadas al vuelo desde los términos publicados (ver
 *  glossary-quiz-questions.ts: significado, término, origen y escritura).
 *  Cada ronda terminada con sesión suma al contador de rondas del usuario
 *  (logros de "Aprender"). */
interface GlosarioQuizProps {
  terms: GlossaryQuizTerm[];
}

export function GlosarioQuiz({ terms }: GlosarioQuizProps) {
  const { t } = useLocale();
  const { status: sessionStatus } = useSession();
  const [roundKey, setRoundKey] = useState(0);
  const [questions, setQuestions] = useState(() =>
    buildGlossaryQuiz(terms, quizText(t))
  );
  const { bestScore, reportScore } = useBestScore('glosario-quiz-best-score');
  // Mejor puntaje persistido en el server (por usuario, no por dispositivo)
  // — ver /api/user/glossary-quiz-score. Si no hay sesión, queda en null y
  // el mejor puntaje mostrado/usado es el de localStorage de siempre.
  const [serverBest, setServerBest] = useState<number | null>(null);

  useEffect(() => {
    if (sessionStatus !== 'authenticated') return;
    let cancelled = false;
    fetch('/api/user/glossary-quiz-score')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { glossaryQuizBestScore: number | null } | null) => {
        if (!cancelled && data) setServerBest(data.glossaryQuizBestScore);
      })
      .catch(() => {
        // sin conexión / error puntual — sigue funcionando con localStorage
      });
    return () => {
      cancelled = true;
    };
  }, [sessionStatus]);

  const effectiveBest =
    bestScore === null && serverBest === null
      ? null
      : Math.max(bestScore ?? 0, serverBest ?? 0);

  return (
    <QuizEngine
      key={roundKey}
      questions={questions}
      bestScore={effectiveBest}
      onFinish={(score, total) => {
        reportScore(score);
        if (sessionStatus !== 'authenticated') return;
        fetch('/api/user/glossary-quiz-score', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ score, total }),
        })
          .then((res) => (res.ok ? res.json() : null))
          .then((data: { glossaryQuizBestScore: number } | null) => {
            if (data) setServerBest(data.glossaryQuizBestScore);
          })
          .catch(() => {
            // sin conexión / error puntual — el score local ya quedó guardado
          });
      }}
      onRestart={() => {
        setQuestions(buildGlossaryQuiz(terms, quizText(t)));
        setRoundKey((key) => key + 1);
      }}
      labels={{
        questionCounter: (current, total) =>
          t('glosarioQuiz.questionCounter', { current, total }),
        scoreLabel: (score, total) =>
          t('glosarioQuiz.scoreLabel', { score, total }),
        correctFeedback: t('glosarioQuiz.correctFeedback'),
        incorrectFeedbackPrefix: t('glosarioQuiz.incorrectFeedbackPrefix'),
        nextButton: t('glosarioQuiz.nextButton'),
        finishButton: t('glosarioQuiz.finishButton'),
        finishTitle: t('glosarioQuiz.finishTitle'),
        playAgainButton: t('glosarioQuiz.playAgainButton'),
        bestScoreLabel: (score, total) =>
          t('glosarioQuiz.bestScoreLabel', { score, total }),
        learnMore: t('glosarioQuiz.learnMore'),
      }}
    />
  );
}
