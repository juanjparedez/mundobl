import { NextRequest, NextResponse } from 'next/server';
import { requireRole } from '@/lib/auth-helpers';
import { uploadImage } from '@/lib/supabase';
import {
  processPosterImage,
  processCardThumbnail,
} from '@/lib/image-processing';
import { readImageUpload, uploadBaseName } from '@/lib/image-upload';

const UPLOAD_FOLDER = /^[a-z0-9-]{1,32}$/;

export async function POST(request: NextRequest) {
  try {
    // COLLABORATOR: sube poster/imagenes para su propia ficha en
    // /admin/colaborador (ver CollaboratorSeriesForm) — mismo endpoint que
    // ADMIN/MODERATOR, sin distincion de carpeta (el folder lo decide el
    // caller via formData, limitado a UPLOAD_FOLDER, y el resto de la app ya trata subidas por
    // origen/serie, no por rol).
    const authResult = await requireRole([
      'ADMIN',
      'MODERATOR',
      'COLLABORATOR',
    ]);
    if (!authResult.authorized) return authResult.response;

    const formData = await request.formData();
    const folderField = formData.get('folder');
    const folder =
      typeof folderField === 'string' && folderField ? folderField : 'series';
    // Una sola carpeta de primer nivel: sin `/` ni `..`, el caller no puede
    // escribir en otro prefijo del bucket.
    if (!UPLOAD_FOLDER.test(folder)) {
      return NextResponse.json({ error: 'Invalid folder' }, { status: 400 });
    }

    const upload = await readImageUpload(formData);
    if (!upload.ok) return upload.response;

    const processed = await processPosterImage(upload.buffer, upload.type);

    const timestamp = Date.now();
    const baseName = uploadBaseName(upload.file);
    const filename = `${timestamp}_${baseName}.${processed.ext}`;
    const path = `${folder}/${filename}`;

    const imageUrl = await uploadImage(
      processed.buffer,
      path,
      processed.contentType
    );

    // Miniatura de card (600x900, misma calidad) a partir del poster ya
    // procesado — no del archivo crudo, para no decodificar dos veces. Los 3
    // consumidores de este endpoint (SeriesForm, SeasonForm,
    // CollaboratorSeriesForm) suben posters, asi que siempre vale la pena.
    // `null` en GIFs (se anima; no se procesa con sharp) — el caller cae de
    // vuelta al poster completo, ver `imageThumbUrl ?? imageUrl` en los reads.
    const thumb = await processCardThumbnail(
      processed.buffer,
      processed.contentType
    );
    let thumbUrl: string | null = null;
    if (thumb) {
      const thumbFilename = `${timestamp}_${baseName}_card.${thumb.ext}`;
      thumbUrl = await uploadImage(
        thumb.buffer,
        `${folder}/${thumbFilename}`,
        thumb.contentType
      );
    }

    return NextResponse.json({
      url: imageUrl,
      thumbUrl,
      filename,
      size: processed.buffer.length,
      type: processed.contentType,
    });
  } catch (error) {
    console.error('Error uploading file:', error);
    return NextResponse.json(
      { error: 'Error uploading file' },
      { status: 500 }
    );
  }
}
