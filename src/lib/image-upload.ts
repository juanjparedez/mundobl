import { NextResponse } from 'next/server';

/**
 * Validacion compartida de las subidas de imagen (/api/upload y
 * /api/feedback/upload). El tipo sale de los primeros bytes del archivo, no
 * del MIME que manda el navegador: los GIF se guardan tal cual (sin sharp),
 * asi que sin este chequeo cualquier archivo declarado `image/gif` quedaba
 * publicado en el host de imagenes.
 */

export const MAX_IMAGE_UPLOAD_BYTES = 5 * 1024 * 1024;

export type UploadImageType =
  | 'image/jpeg'
  | 'image/png'
  | 'image/webp'
  | 'image/gif';

function startsWith(bytes: Uint8Array, signature: number[], offset = 0) {
  return signature.every((value, index) => bytes[offset + index] === value);
}

const ascii = (text: string) => [...text].map((char) => char.charCodeAt(0));

/** Tipo real de la imagen segun su firma, o null si no es una soportada. */
export function detectImageType(bytes: Uint8Array): UploadImageType | null {
  if (startsWith(bytes, [0xff, 0xd8, 0xff])) return 'image/jpeg';
  if (startsWith(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
    return 'image/png';
  if (startsWith(bytes, ascii('RIFF')) && startsWith(bytes, ascii('WEBP'), 8))
    return 'image/webp';
  if (startsWith(bytes, ascii('GIF87a')) || startsWith(bytes, ascii('GIF89a')))
    return 'image/gif';
  return null;
}

export type ImageUploadResult =
  | { ok: true; buffer: Buffer; type: UploadImageType; file: File }
  | { ok: false; response: NextResponse };

const fail = (error: string): ImageUploadResult => ({
  ok: false,
  response: NextResponse.json({ error }, { status: 400 }),
});

/** Lee el campo `file` del form y valida tamaño y tipo real. */
export async function readImageUpload(
  formData: FormData
): Promise<ImageUploadResult> {
  const file = formData.get('file');
  if (!(file instanceof File)) return fail('No file provided');
  if (file.size > MAX_IMAGE_UPLOAD_BYTES)
    return fail('File too large. Maximum size is 5MB');
  const buffer = Buffer.from(await file.arrayBuffer());
  const type = detectImageType(buffer);
  if (!type)
    return fail(
      'Invalid file type. Only images are allowed (JPEG, PNG, WebP, GIF)'
    );
  return { ok: true, buffer, type, file };
}

/** Nombre de archivo seguro (sin extension) a partir del original. */
export function uploadBaseName(file: File): string {
  return (
    file.name
      .replace(/\.[^.]+$/, '')
      .replace(/[^a-zA-Z0-9.-]/g, '_')
      .slice(0, 60) || 'image'
  );
}
