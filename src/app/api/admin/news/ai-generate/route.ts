import { NextRequest, NextResponse } from 'next/server';
import { requireRole } from '@/lib/auth-helpers';
import { translateNewsToSpanish, reviewNews } from '@/lib/news-translation';
import { GeminiError } from '@/lib/gemini';
import { logCriticalAction } from '@/lib/access-log';

const MAX_URL_LENGTH = 2048;

interface AiGenerateInput {
  url?: string;
  sourceName?: string;
  articleText?: string; // texto del artículo ya extraído por el cliente (opcional)
}

// POST /api/admin/news/ai-generate
// Body: { url, sourceName, articleText? }
// Genera un resumen ético a partir de la URL/texto del artículo.
// La ficha muestra fuente y atribución por separado. Nunca auto-publica.
export async function POST(request: NextRequest) {
  let requesterUserId: string | null = null;
  try {
    const authResult = await requireRole(['ADMIN']);
    if (!authResult.authorized) return authResult.response;
    requesterUserId = authResult.userId;

    const input = (await request.json()) as AiGenerateInput;

    if (!input.url?.trim()) {
      return NextResponse.json({ error: 'url es requerida' }, { status: 400 });
    }
    if (input.url.length > MAX_URL_LENGTH) {
      return NextResponse.json(
        { error: 'url supera la longitud máxima' },
        { status: 400 }
      );
    }
    if (!input.sourceName?.trim()) {
      return NextResponse.json(
        { error: 'sourceName es requerido' },
        { status: 400 }
      );
    }

    // Validar que sea una URL razonablemente formada
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(input.url.trim());
    } catch {
      return NextResponse.json({ error: 'url no es válida' }, { status: 400 });
    }
    if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
      return NextResponse.json(
        { error: 'url debe usar http o https' },
        { status: 400 }
      );
    }

    const articleText = (input.articleText ?? '').trim();
    if (!articleText) {
      return NextResponse.json(
        { error: 'articleText es requerido (pegá el texto del artículo)' },
        { status: 400 }
      );
    }
    if (articleText.length > 8000) {
      return NextResponse.json(
        { error: 'articleText supera 8000 caracteres' },
        { status: 400 }
      );
    }

    const inputs = [{ title: input.sourceName.trim(), summary: articleText }];
    const drafts = await translateNewsToSpanish(inputs);
    const [approved] = await reviewNews(inputs, drafts);
    if (!approved)
      return NextResponse.json(
        { error: 'INSUFFICIENT_EDITORIAL_EVIDENCE' },
        { status: 422 }
      );
    const [{ title: suggestedTitle, summary }] = drafts;
    return NextResponse.json({ summary, suggestedTitle });
  } catch (error) {
    if (error instanceof GeminiError) {
      console.error('[news ai-generate] Gemini error:', error.message);
      logCriticalAction(
        'ERROR_AI_NEWS_GENERATE',
        '/api/admin/news/ai-generate',
        'POST',
        requesterUserId,
        error.message.slice(0, 500)
      );
      return NextResponse.json(
        { error: error.message },
        { status: error.status }
      );
    }
    console.error('[news ai-generate] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Error inesperado del asistente de IA' },
      { status: 500 }
    );
  }
}
