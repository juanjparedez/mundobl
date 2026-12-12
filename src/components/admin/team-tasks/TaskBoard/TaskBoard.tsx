'use client';

import { useMemo, useState } from 'react';
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Tooltip } from 'antd';
import {
  BOARD_STAGES,
  isTaskStage,
  type TaskStage,
} from '@/lib/team-tasks/stages';
import type { TaskCardData } from '@/lib/team-tasks/task-types';
import { useLocale } from '@/lib/providers/LocaleProvider';
import { TaskCard } from '../TaskCard/TaskCard';
import { useTaskLabels } from '../useTaskLabels';
import './TaskBoard.css';

const PRIORITY_RANK: Record<string, number> = {
  CRITICAL: 0,
  HIGH: 1,
  MEDIUM: 2,
  LOW: 3,
};

/** Dentro de cada columna: prioridad primero, despues lo ultimo que se movio. */
function byPriorityThenRecent(a: TaskCardData, b: TaskCardData): number {
  const rank =
    (PRIORITY_RANK[a.priority] ?? 9) - (PRIORITY_RANK[b.priority] ?? 9);
  return rank !== 0 ? rank : b.updatedAt.localeCompare(a.updatedAt);
}

function DraggableTask({ task }: { task: TaskCardData }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id: task.id });
  return (
    <li
      ref={setNodeRef}
      className={`team-board__item${isDragging ? ' team-board__item--ghost' : ''}`}
      style={{ transform: CSS.Translate.toString(transform) }}
      {...listeners}
      {...attributes}
    >
      <TaskCard task={task} />
    </li>
  );
}

function BoardColumn({
  stage,
  title,
  hint,
  tasks,
  emptyText,
}: {
  stage: TaskStage;
  title: string;
  hint: string;
  tasks: TaskCardData[];
  emptyText: string;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: stage });
  return (
    <section
      ref={setNodeRef}
      className={`team-board__column${isOver ? ' team-board__column--over' : ''}`}
      data-stage={stage}
      aria-label={title}
    >
      <header className="team-board__column-head">
        <Tooltip title={hint}>
          <h3 className="team-board__column-title">{title}</h3>
        </Tooltip>
        <span className="team-board__count">{tasks.length}</span>
      </header>
      {tasks.length === 0 ? (
        <p className="team-board__empty">{emptyText}</p>
      ) : (
        <ul className="team-board__list">
          {tasks.map((task) => (
            <DraggableTask key={task.id} task={task} />
          ))}
        </ul>
      )}
    </section>
  );
}

export interface TaskBoardProps {
  tasks: TaskCardData[];
  onMove: (taskId: number, stage: TaskStage) => void;
}

/**
 * Tablero por columnas. Arrastrar una tarjeta a otra columna llama a
 * `onMove`; en el telefono el arrastre arranca con un toque sostenido para
 * no pelear con el scroll horizontal.
 */
export function TaskBoard({ tasks, onMove }: TaskBoardProps) {
  const { t } = useLocale();
  const labels = useTaskLabels();
  const [activeId, setActiveId] = useState<number | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 220, tolerance: 8 },
    }),
    useSensor(KeyboardSensor)
  );

  const columns = useMemo(() => {
    const grouped = new Map<TaskStage, TaskCardData[]>(
      BOARD_STAGES.map((stage) => [stage, []])
    );
    for (const task of tasks) grouped.get(task.stage as TaskStage)?.push(task);
    for (const list of grouped.values()) list.sort(byPriorityThenRecent);
    return grouped;
  }, [tasks]);

  const active = activeId ? tasks.find((task) => task.id === activeId) : null;

  const handleStart = (event: DragStartEvent) => {
    setActiveId(Number(event.active.id));
  };
  const handleEnd = (event: DragEndEvent) => {
    setActiveId(null);
    const stage = event.over?.id;
    const task = tasks.find((item) => item.id === Number(event.active.id));
    if (task && isTaskStage(stage) && stage !== task.stage) {
      onMove(task.id, stage);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleStart}
      onDragEnd={handleEnd}
      onDragCancel={() => setActiveId(null)}
      accessibility={{
        screenReaderInstructions: {
          draggable: t('teamTasks.dragInstructions'),
        },
      }}
    >
      <div className="team-board">
        {BOARD_STAGES.map((stage) => (
          <BoardColumn
            key={stage}
            stage={stage}
            title={labels.stage[stage]}
            hint={labels.stageHint[stage]}
            tasks={columns.get(stage) ?? []}
            emptyText={t('teamTasks.columnEmpty')}
          />
        ))}
      </div>
      <DragOverlay>
        {active ? <TaskCard task={active} dragging /> : null}
      </DragOverlay>
    </DndContext>
  );
}
