/**
 * Tablero interno de tareas (/admin/feedback). Por que existe esta prueba:
 * las tareas viven en la misma tabla que /feedback (publico), asi que un
 * error aca expone notas internas o el contexto tecnico del equipo a
 * cualquier visitante. Cubre: columna <-> status publico, validacion,
 * historial, notas internas y que las consultas publicas no los devuelvan.
 */
import assert from 'node:assert/strict';
import { prisma as db } from '../src/lib/database';
import { createTeamTaskRepository } from '../src/lib/team-tasks/task-repository';
import {
  PUBLIC_REQUEST_WHERE,
  TEAM_ONLY_FIELDS,
  parseTaskKey,
  stageForStatus,
  statusForStage,
  taskBranchName,
} from '../src/lib/team-tasks/stages';
import {
  type TaskCreateInput,
  parseTaskComment,
  parseTaskCreate,
  parseTaskPatch,
} from '../src/lib/team-tasks/task-input';
import { buildAiBrief } from '../src/lib/team-tasks/ai-brief';
import { assertLocalTestDatabase } from './assert-local-test-database';

assertLocalTestDatabase();
const repo = createTeamTaskRepository(db);
const prefix = `team-task-test-${Date.now()}`;
const admin = `${prefix}-admin`;
const admin2 = `${prefix}-admin2`;
const visitor = `${prefix}-visitor`;

function pureChecks() {
  assert.equal(statusForStage('READY'), 'OPEN');
  assert.equal(statusForStage('IN_REVIEW'), 'IN_PROGRESS');
  assert.equal(statusForStage('DISCARDED'), 'REJECTED');
  // Marcar OPEN algo que ya estaba en READY no lo devuelve a BACKLOG.
  assert.equal(stageForStatus('OPEN', 'READY'), 'READY');
  assert.equal(stageForStatus('COMPLETED', 'IN_REVIEW'), 'DONE');
  assert.equal(parseTaskKey('MBL-42'), 42);
  assert.equal(parseTaskKey('#7'), 7);
  assert.equal(parseTaskKey('MBL-'), null);
  assert.equal(
    taskBranchName(12, 'Botón «Pasar al catálogo» no anda'),
    'mbl-12-boton-pasar-al-catalogo-no-anda'
  );

  assert.equal(parseTaskPatch({}), null);
  assert.equal(parseTaskPatch({ stage: 'NOPE' }), null);
  assert.equal(parseTaskPatch({ title: '   ' }), null);
  assert.equal(parseTaskPatch({ githubUrl: 'https://evil.test/x' }), null);
  assert.equal(parseTaskPatch({ discipline: 'CEO' }), null);
  assert.deepEqual(parseTaskPatch({ githubUrl: '' }), { githubUrl: null });
  assert.deepEqual(parseTaskPatch({ category: '' }), { category: 'GENERAL' });
  assert.equal(parseTaskCreate({ title: '' }), null);
  assert.equal(parseTaskCreate({ title: 'Algo' })?.type, 'task');
  assert.equal(parseTaskComment({ body: 'hola' })?.internal, false);
  assert.equal(parseTaskComment({ body: 'x'.repeat(4001) }), null);

  const brief = buildAiBrief({
    id: 5,
    title: 'Arreglar filtro',
    type: 'bug',
    stage: 'READY',
    priority: 'HIGH',
    category: 'FRONTEND',
    discipline: 'DEV',
    description: 'No filtra',
    acceptanceCriteria: '- Filtra por pais',
    aiContext: 'src/app/(app)/catalogo',
    githubUrl: null,
    imageUrls: [],
    comments: [
      {
        author: 'Flor',
        body: 'Pasa en Android',
        internal: true,
        createdAt: '2026-12-12T00:00:00.000Z',
      },
    ],
  });
  for (const part of [
    '# MBL-5: Arreglar filtro',
    '## Criterios de aceptacion',
    'src/app/(app)/catalogo',
    'Flor (nota interna)',
    'CLAUDE.md',
    'mbl-5-arreglar-filtro',
  ])
    assert.ok(brief.includes(part), `brief sin "${part}"`);
}

function baseInput(title: string): TaskCreateInput {
  return {
    title,
    description: null,
    acceptanceCriteria: null,
    aiContext: null,
    type: 'task',
    stage: 'BACKLOG',
    priority: 'MEDIUM',
    category: 'GENERAL',
    discipline: null,
    assignedToId: null,
    parentId: null,
  };
}

async function main() {
  pureChecks();
  await db.user.createMany({
    data: [
      { id: admin, email: `${admin}@example.test`, role: 'ADMIN' },
      { id: admin2, email: `${admin2}@example.test`, role: 'ADMIN' },
      { id: visitor, email: `${visitor}@example.test`, role: 'VISITOR' },
    ],
  });
  try {
    // Reporte de la comunidad que el equipo toma en el tablero.
    const report = await db.featureRequest.create({
      data: { title: `${prefix} bug`, type: 'bug', userId: visitor },
    });
    assert.equal(report.stage, 'BACKLOG');

    const moved = await repo.updateTeamTask(
      report.id,
      {
        stage: 'IN_REVIEW',
        aiContext: 'archivo secreto',
        assignedToId: admin2,
        discipline: 'QA',
      },
      admin
    );
    assert.equal(moved.task.status, 'IN_PROGRESS');
    assert.equal(moved.previous.status, 'OPEN');
    assert.equal(moved.task.assignedTo?.id, admin2);
    assert.deepEqual(moved.task.activity.map((entry) => entry.action).sort(), [
      'assignee',
      'details',
      'discipline',
      'stage',
    ]);

    await assert.rejects(
      repo.updateTeamTask(report.id, { assignedToId: visitor }, admin),
      { status: 400 }
    );
    await assert.rejects(
      repo.updateTeamTask(999_999_999, { stage: 'DONE' }, admin),
      {
        status: 404,
      }
    );

    // El status publico viejo sigue moviendo la columna.
    const viaStatus = await repo.updateTeamTask(
      report.id,
      { status: 'COMPLETED' },
      admin
    );
    assert.equal(viaStatus.task.stage, 'DONE');

    await repo.addTeamTaskComment(
      report.id,
      { body: 'nota del equipo', internal: true },
      admin
    );
    await repo.addTeamTaskComment(
      report.id,
      { body: 'respuesta publica', internal: false },
      admin
    );

    // Lo que leen /feedback y el export de cuenta.
    const publicRow = await db.featureRequest.findFirst({
      where: { id: report.id, ...PUBLIC_REQUEST_WHERE },
      omit: TEAM_ONLY_FIELDS,
      include: {
        comments: { where: { internal: false } },
        _count: {
          select: { comments: { where: { internal: false } } },
        },
      },
    });
    assert.ok(publicRow);
    for (const field of Object.keys(TEAM_ONLY_FIELDS))
      assert.ok(!(field in publicRow), `campo interno expuesto: ${field}`);
    assert.deepEqual(
      publicRow.comments.map((comment) => comment.body),
      ['respuesta publica']
    );
    assert.equal(publicRow._count.comments, 1);

    // Tarea interna: nunca sale por las consultas publicas.
    const task = await repo.createTeamTask(
      {
        title: `${prefix} decision`,
        description: null,
        acceptanceCriteria: null,
        aiContext: null,
        type: 'decision',
        stage: 'READY',
        priority: 'MEDIUM',
        category: 'GENERAL',
        discipline: 'PRODUCT',
        assignedToId: null,
        parentId: null,
      },
      admin
    );
    assert.equal(task.official, true);
    assert.equal(task.status, 'OPEN');
    assert.equal(task.activity[0]?.action, 'created');
    assert.equal(
      await db.featureRequest.count({
        where: { id: task.id, ...PUBLIC_REQUEST_WHERE },
      }),
      0
    );

    // Una tarea del equipo de tipo publico (feature) tampoco sale en /feedback.
    const teamFeature = await repo.createTeamTask(
      { ...baseInput(`${prefix} feature interna`), type: 'feature' },
      admin
    );
    assert.equal(
      await db.featureRequest.count({
        where: { id: teamFeature.id, ...PUBLIC_REQUEST_WHERE },
      }),
      0
    );

    // Epicas: un solo nivel y solo se cuelga de una epica.
    const epic = await repo.createTeamTask(
      { ...baseInput(`${prefix} epica`), type: 'epic' },
      admin
    );
    const sub = await repo.createTeamTask(
      { ...baseInput(`${prefix} subtarea`), parentId: epic.id },
      admin
    );
    assert.equal(sub.parent?.id, epic.id);
    const epicDetail = await repo.getTeamTask(epic.id);
    assert.deepEqual(
      epicDetail?.subtasks.map((row) => row.id),
      [sub.id]
    );
    await assert.rejects(
      repo.createTeamTask(
        { ...baseInput(`${prefix} nieta`), parentId: sub.id },
        admin
      ),
      /invalidParent/
    );
    await assert.rejects(
      repo.createTeamTask(
        { ...baseInput(`${prefix} bajo decision`), parentId: task.id },
        admin
      ),
      /invalidParent/
    );
    await assert.rejects(
      repo.updateTeamTask(epic.id, { parentId: epic.id }, admin),
      /invalidParent/
    );
    const otherEpic = await repo.createTeamTask(
      { ...baseInput(`${prefix} otra epica`), type: 'epic' },
      admin
    );
    await assert.rejects(
      repo.updateTeamTask(epic.id, { parentId: otherEpic.id }, admin),
      /invalidParent/
    );
    const moved2 = await repo.updateTeamTask(
      sub.id,
      { parentId: otherEpic.id },
      admin
    );
    assert.equal(moved2.task.parent?.id, otherEpic.id);
    assert.ok(
      moved2.task.activity.some(
        (entry) =>
          entry.action === 'parent' &&
          entry.fromValue === `MBL-${epic.id}` &&
          entry.toValue === `MBL-${otherEpic.id}`
      )
    );
    assert.deepEqual(
      (await repo.listEpics())
        .filter((row) => row.title.startsWith(prefix))
        .map((row) => row.id)
        .sort((a, b) => a - b),
      [epic.id, otherEpic.id].sort((a, b) => a - b)
    );

    const board = await repo.listBoardTasks({ search: prefix });
    assert.deepEqual(
      board.map((row) => row.id).sort((a, b) => a - b),
      [report.id, task.id, teamFeature.id, epic.id, sub.id, otherEpic.id].sort(
        (a, b) => a - b
      )
    );
    const mine = await repo.listTeamTasksPage(
      { search: prefix, assignee: admin2, stage: 'ALL' },
      1,
      10
    );
    assert.deepEqual(
      mine.tasks.map((row) => row.id),
      [report.id]
    );
    const members = await repo.listTeamMembers();
    assert.ok(members.some((member) => member.id === admin));
    assert.ok(!members.some((member) => member.id === visitor));

    console.log(
      'PASS team tasks: stage/status, validation, history, internal notes, public queries, epics, board'
    );
  } finally {
    await db.featureRequest.updateMany({
      where: { title: { startsWith: prefix } },
      data: { parentId: null },
    });
    await db.featureRequest.deleteMany({
      where: { title: { startsWith: prefix } },
    });
    await db.user.deleteMany({
      where: { id: { in: [admin, admin2, visitor] } },
    });
  }
}

main().finally(async () => {
  await db.$disconnect();
});
