import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth-helpers';
import { uploadImage } from '@/lib/supabase';
import { processPosterImage } from '@/lib/image-processing';
import { readImageUpload, uploadBaseName } from '@/lib/image-upload';
import { logCriticalAction } from '@/lib/access-log';

// POST /api/feedback/upload — sube una imagen para adjuntar a un feedback /
// feature request. Cualquier usuario logueado (no requiere ADMIN), a
// diferencia de /api/upload que es para portadas de series y require role.
// Mismo pipeline: readImageUpload (tipo real + size), processPosterImage, R2.
//
// Folder forzado a `feedback/{userId}` para namespace por usuario y poder
// listar/limpiar por owner si despues se necesita (ej. caso eliminado o
// user dado de baja). El client no controla el folder.
export async function POST(request: NextRequest) {
  let requesterUserId: string | null = null;
  try {
    const authResult = await requireAuth();
    if (!authResult.authorized) return authResult.response;
    requesterUserId = authResult.userId;

    const upload = await readImageUpload(await request.formData());
    if (!upload.ok) return upload.response;
    const processed = await processPosterImage(upload.buffer, upload.type);

    const timestamp = Date.now();
    const filename = `${timestamp}_${uploadBaseName(upload.file)}.${processed.ext}`;
    const path = `feedback/${authResult.userId}/${filename}`;

    const imageUrl = await uploadImage(
      processed.buffer,
      path,
      processed.contentType
    );

    return NextResponse.json({
      url: imageUrl,
      filename,
      size: processed.buffer.length,
      type: processed.contentType,
    });
  } catch (error) {
    console.error('Error uploading feedback file:', error);
    const message = error instanceof Error ? error.message : String(error);
    logCriticalAction(
      'ERROR_FEEDBACK_UPLOAD',
      '/api/feedback/upload',
      'POST',
      requesterUserId,
      message.slice(0, 500)
    );
    return NextResponse.json(
      { error: 'Error uploading file' },
      { status: 500 }
    );
  }
}
