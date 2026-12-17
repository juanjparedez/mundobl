import type { Prisma } from '@prisma/client';
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/database';
import { requireRole } from '@/lib/auth-helpers';
import { notifyFeatureRequestStatus } from '@/lib/notifications';
import { awardAchievementsAfterResponse } from '@/lib/achievement-store';
import {
  isPublicStatus,
  isTaskPriority,
  stageForStatus,
  TEAM_ONLY_FIELDS,
} from '@/lib/team-tasks/stages';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authResult = await requireRole(['ADMIN']);
    if (!authResult.authorized) return authResult.response;

    const { id } = await params;
    const body = await request.json();
    const { status, priority } = body;

    const previous = await prisma.featureRequest.findUnique({
      where: { id: parseInt(id) },
      select: { status: true, stage: true, userId: true, title: true },
    });
    if (!previous) {
      return NextResponse.json(
        { error: 'Solicitud no encontrada' },
        { status: 404 }
      );
    }

    const updateData: Prisma.FeatureRequestUpdateInput = {};
    if (status) {
      if (!isPublicStatus(status)) {
        return NextResponse.json(
          { error: 'Status no válido' },
          { status: 400 }
        );
      }
      // El status publico se deriva de la columna del tablero del equipo.
      updateData.status = status;
      updateData.stage = stageForStatus(status, previous.stage);
    }
    if (priority) {
      if (!isTaskPriority(priority)) {
        return NextResponse.json(
          { error: 'Prioridad no válida' },
          { status: 400 }
        );
      }
      updateData.priority = priority;
    }

    const updated = await prisma.featureRequest.update({
      where: { id: parseInt(id) },
      data: updateData,
      omit: TEAM_ONLY_FIELDS,
      include: {
        user: { select: { id: true, name: true, nickname: true, image: true } },
        images: true,
        _count: {
          select: { votes: true, comments: { where: { internal: false } } },
        },
        // Solo el voto del admin que edita, para derivar `hasVoted` sin
        // exponer la lista completa de votantes.
        votes: { where: { userId: authResult.userId }, select: { id: true } },
      },
    });

    // Mismo historial que el tablero del equipo.
    const nextStage = updateData.stage;
    if (typeof nextStage === 'string' && nextStage !== previous.stage) {
      await prisma.featureRequestActivity.create({
        data: {
          featureRequestId: updated.id,
          userId: authResult.userId,
          action: 'stage',
          fromValue: previous.stage,
          toValue: nextStage,
        },
      });
    }

    if (
      previous &&
      previous.userId &&
      status &&
      status !== previous.status &&
      previous.userId !== authResult.userId
    ) {
      await notifyFeatureRequestStatus({
        userId: previous.userId,
        requestId: updated.id,
        requestTitle: previous.title,
        status: updated.status,
      }).catch(() => {
        /* never block the main op */
      });
    }

    // Logro "Idea hecha realidad" para quien pidio el caso.
    if (
      previous.userId &&
      previous.status !== 'COMPLETED' &&
      updated.status === 'COMPLETED'
    ) {
      awardAchievementsAfterResponse(previous.userId, ['builtIdeas']);
    }

    const { votes, ...rest } = updated;
    return NextResponse.json({ ...rest, hasVoted: votes.length > 0 });
  } catch (error) {
    console.error('Error updating feature request:', error);
    return NextResponse.json(
      { error: 'Error al actualizar la solicitud' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authResult = await requireRole(['ADMIN']);
    if (!authResult.authorized) return authResult.response;

    const { id } = await params;

    await prisma.featureRequest.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting feature request:', error);
    return NextResponse.json(
      { error: 'Error al eliminar la solicitud' },
      { status: 500 }
    );
  }
}
