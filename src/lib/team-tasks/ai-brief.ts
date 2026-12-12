/**
 * "Copiar brief para IA": arma un prompt listo para pegar en Claude (o la IA
 * que se use) con todo lo que la tarea sabe: que pasa, que se espera, el
 * contexto tecnico que el equipo fue anotando y las reglas del repo.
 *
 * Va en español, el idioma del repo y de sus docs (CLAUDE.md, context.md).
 * Modulo puro: se arma en el navegador, sin pedir nada al servidor.
 */
import { taskBranchName, taskKey } from './stages';

export interface AiBriefComment {
  author: string;
  body: string;
  internal: boolean;
  createdAt: string;
}

export interface AiBriefTask {
  id: number;
  title: string;
  type: string;
  stage: string;
  priority: string;
  category: string | null;
  discipline: string | null;
  description: string | null;
  acceptanceCriteria: string | null;
  aiContext: string | null;
  githubUrl: string | null;
  imageUrls: string[];
  comments: AiBriefComment[];
}

/** Los ultimos comentarios alcanzan: el brief no tiene que ser un volcado. */
export const AI_BRIEF_MAX_COMMENTS = 10;

function section(title: string, body: string | null | undefined): string[] {
  const text = body?.trim();
  return text ? [`## ${title}`, '', text, ''] : [];
}

export function buildAiBrief(task: AiBriefTask): string {
  const key = taskKey(task.id);
  const recent = task.comments.slice(-AI_BRIEF_MAX_COMMENTS);
  const lines: string[] = [
    `# ${key}: ${task.title}`,
    '',
    `- Tipo: ${task.type}`,
    `- Columna: ${task.stage}`,
    `- Prioridad: ${task.priority}`,
    `- Area: ${task.category ?? 'GENERAL'}`,
    ...(task.discipline ? [`- Rol: ${task.discipline}`] : []),
    ...(task.githubUrl ? [`- GitHub: ${task.githubUrl}`] : []),
    '',
    ...section('Que pasa / que se pide', task.description),
    ...section('Criterios de aceptacion', task.acceptanceCriteria),
    ...section(
      'Contexto tecnico (paginas, archivos, tablas, decisiones)',
      task.aiContext
    ),
  ];

  if (task.imageUrls.length > 0) {
    lines.push(
      '## Capturas',
      '',
      ...task.imageUrls.map((url) => `- ${url}`),
      ''
    );
  }

  if (recent.length > 0) {
    lines.push('## Conversacion del equipo', '');
    for (const comment of recent) {
      const tag = comment.internal ? ' (nota interna)' : '';
      const date = comment.createdAt.slice(0, 10);
      lines.push(`- ${comment.author}${tag}, ${date}: ${comment.body.trim()}`);
    }
    lines.push('');
  }

  lines.push(
    '## Como trabajar',
    '',
    '- Repo: juanjparedez/mundobl. Antes de tocar codigo, lee CLAUDE.md y docs/ai-context/context.md.',
    `- Rama sugerida: ${taskBranchName(task.id, task.title)}`,
    `- Titulo del PR: "${key}: <resumen>", y en el cuerpo "Tarea: ${key}".`,
    '- Si falta informacion para cumplir los criterios, pregunta antes de suponer.',
    '- Al terminar, resume que cambio y como probarlo, para dejarlo como comentario en la tarea.',
    ''
  );

  return lines.join('\n');
}
