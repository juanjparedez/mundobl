'use client';

import { useMemo } from 'react';
import { useLocale } from '@/lib/providers/LocaleProvider';
import type { ChipTone } from '@/components/design-system';
import type {
  TaskCategory,
  TaskDiscipline,
  TaskPriority,
  TaskStage,
  TaskType,
} from '@/lib/team-tasks/stages';

export const PRIORITY_TONE: Record<TaskPriority, ChipTone> = {
  LOW: 'neutral',
  MEDIUM: 'info',
  HIGH: 'warning',
  CRITICAL: 'error',
};

export const STAGE_TONE: Record<TaskStage, ChipTone> = {
  BACKLOG: 'neutral',
  READY: 'info',
  IN_PROGRESS: 'accent',
  IN_REVIEW: 'warning',
  DONE: 'success',
  DISCARDED: 'error',
};

/** Etiquetas traducidas de los valores del tablero, en un solo lugar. */
export function useTaskLabels() {
  const { t } = useLocale();
  return useMemo(
    () => ({
      stage: {
        BACKLOG: t('teamTasks.stageBacklog'),
        READY: t('teamTasks.stageReady'),
        IN_PROGRESS: t('teamTasks.stageInProgress'),
        IN_REVIEW: t('teamTasks.stageInReview'),
        DONE: t('teamTasks.stageDone'),
        DISCARDED: t('teamTasks.stageDiscarded'),
      } satisfies Record<TaskStage, string>,
      stageHint: {
        BACKLOG: t('teamTasks.stageBacklogHint'),
        READY: t('teamTasks.stageReadyHint'),
        IN_PROGRESS: t('teamTasks.stageInProgressHint'),
        IN_REVIEW: t('teamTasks.stageInReviewHint'),
        DONE: t('teamTasks.stageDoneHint'),
        DISCARDED: t('teamTasks.stageDiscardedHint'),
      } satisfies Record<TaskStage, string>,
      priority: {
        LOW: t('teamTasks.priorityLow'),
        MEDIUM: t('teamTasks.priorityMedium'),
        HIGH: t('teamTasks.priorityHigh'),
        CRITICAL: t('teamTasks.priorityCritical'),
      } satisfies Record<TaskPriority, string>,
      type: {
        bug: t('teamTasks.typeBug'),
        feature: t('teamTasks.typeFeature'),
        idea: t('teamTasks.typeIdea'),
        task: t('teamTasks.typeTask'),
        decision: t('teamTasks.typeDecision'),
        epic: t('teamTasks.typeEpic'),
      } satisfies Record<TaskType, string>,
      discipline: {
        QA: t('teamTasks.disciplineQa'),
        DESIGN: t('teamTasks.disciplineDesign'),
        PRODUCT: t('teamTasks.disciplineProduct'),
        DEV: t('teamTasks.disciplineDev'),
      } satisfies Record<TaskDiscipline, string>,
      category: {
        GENERAL: t('teamTasks.categoryGeneral'),
        FRONTEND: t('teamTasks.categoryFrontend'),
        BACKEND: t('teamTasks.categoryBackend'),
        CATALOG: t('teamTasks.categoryCatalog'),
        UI: t('teamTasks.categoryUi'),
        INFRA: t('teamTasks.categoryInfra'),
      } satisfies Record<TaskCategory, string>,
    }),
    [t]
  );
}

export type TaskLabels = ReturnType<typeof useTaskLabels>;

/** Busca la etiqueta de un valor que viene como string de la base. */
export function labelOf(
  map: Record<string, string>,
  value: string | null | undefined
): string {
  if (!value) return '';
  return map[value] ?? value;
}
