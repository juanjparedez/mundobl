import { isRuntimeFreezeActive } from '@/lib/runtime-freeze';

// Cliente liviano para Google Gemini API (free tier).
// Sin SDK extra: fetch directo para mantener bundle chico.
// Cadena de modelos: probamos en orden y si uno devuelve 429/5xx
// caemos al siguiente. Override via env GEMINI_MODELS (csv).
// gemini-2.0-flash quedo deprecado para cuentas nuevas (Q2 2026).
// Empezamos con 2.5-flash que sigue siendo free y robusto, y caemos a
// flash-latest (alias) y flash-lite si hay 429/5xx.
const DEFAULT_MODELS = [
  'gemini-2.5-flash',
  'gemini-flash-latest',
  'gemini-2.5-flash-lite',
];

function getModels(): string[] {
  const raw = process.env.GEMINI_MODELS?.trim();
  if (!raw) return DEFAULT_MODELS;
  const parsed = raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return parsed.length > 0 ? parsed : DEFAULT_MODELS;
}

function endpointFor(model: string): string {
  return `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
}

interface GeminiPart {
  text?: string;
}

interface GeminiCandidate {
  content?: { parts?: GeminiPart[] };
  finishReason?: string;
}

interface GeminiResponse {
  usageMetadata?: {
    promptTokenCount?: number;
    candidatesTokenCount?: number;
    thoughtsTokenCount?: number;
  };
  candidates?: GeminiCandidate[];
  promptFeedback?: { blockReason?: string };
}

interface GeminiErrorBody {
  error?: {
    code?: number;
    message?: string;
    status?: string;
    details?: unknown;
  };
}

// Gemini rechaza combinar `tools` (ej. googleSearch) con
// generationConfig.responseMimeType: 'application/json' — 400
// "Tool use with a response mime type: 'application/json' is unsupported".
// Cualquier caller que necesite grounding + salida estructurada debe dejar
// responseMimeType en el default (text/plain), pedir JSON por prompt, y
// pasar la respuesta por este helper antes de JSON.parse (Gemini a veces
// igual envuelve el JSON en ```json ... ``` por habito).
export function stripJsonFences(raw: string): string {
  return raw
    .replace(/^\s*```(?:json)?\s*/i, '')
    .replace(/\s*```\s*$/i, '')
    .trim();
}

export class GeminiError extends Error {
  constructor(
    message: string,
    public readonly status: number = 500,
    // Codigo simbolico de Google (RESOURCE_EXHAUSTED, PERMISSION_DENIED, etc).
    public readonly googleStatus?: string
  ) {
    super(message);
    this.name = 'GeminiError';
  }
}

/** Imagen para input multimodal. Gemini la consume como inlineData (base64).
 *  El caller puede pasar bytes ya descargados (Buffer/Uint8Array) o un URL
 *  y nosotros descargamos. */
export interface GeminiImageInput {
  /** Bytes ya en memoria (preferido para performance — caller hizo el fetch). */
  data?: Uint8Array | Buffer | ArrayBuffer;
  /** URL externa (https://...) — fetcheada por gemini.ts si no hay data. */
  url?: string;
  /** mime type. Default 'image/jpeg'. */
  mimeType?: 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif';
}

interface GenerateOptions {
  models?: readonly string[];
  signal?: AbortSignal;
  prompt: string;
  systemInstruction?: string;
  // 0 = deterministico, 1 = creativo. Default bajo para asistencia de texto.
  temperature?: number;
  maxOutputTokens?: number;
  // Solo gemini-2.5+: presupuesto de "thinking tokens" antes de generar
  // la salida visible. 0 desactiva thinking (recomendado para tareas
  // cortas como "sugerir titulo").
  thinkingBudget?: number;
  // 'application/json' fuerza JSON mode (Gemini garantiza JSON sintacticamente
  // valido — evita stripJsonFences). Default 'text/plain'.
  onUsage?: (model: string, input: number, output: number) => void;
  responseJsonSchema?: Record<string, unknown>;
  responseMimeType?: 'text/plain' | 'application/json';
  // Tools de Gemini 2.5. El uso mas comun: grounding via Google Search,
  // permite al modelo consultar web para responder con info actualizada
  // y reducir alucinaciones. Pasar `[{ googleSearch: {} }]`.
  // Nota: NO todos los modelos soportan tools (lite no). Si el fallback
  // cae a uno sin soporte, la llamada igual va; Google ignora el tool.
  tools?: Array<Record<string, unknown>>;
  // Multimodal: imagenes que el modelo "ve" junto al prompt. Util para
  // identificar series a partir del thumbnail del video (cover/poster).
  images?: GeminiImageInput[];
}

// Cuando uno de estos errores ocurre, vale la pena probar el siguiente modelo.
function shouldFallback(status: number, googleStatus?: string): boolean {
  if (status === 429) return true; // RESOURCE_EXHAUSTED en este modelo
  if (status === 404) return true; // modelo no encontrado / renombrado
  if (status >= 500 && status < 600) return true; // error transitorio
  if (googleStatus === 'RESOURCE_EXHAUSTED') return true;
  if (googleStatus === 'NOT_FOUND') return true;
  if (googleStatus === 'UNAVAILABLE') return true;
  return false;
}

async function callOnce(
  model: string,
  apiKey: string,
  payload: Record<string, unknown>,
  signal?: AbortSignal,
  onUsage?: GenerateOptions['onUsage']
): Promise<{ text?: string; error?: GeminiError }> {
  const res = await fetch(`${endpointFor(model)}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal,
  });

  if (!res.ok) {
    const raw = await res.text().catch(() => '');
    let parsed: GeminiErrorBody | null = null;
    try {
      parsed = JSON.parse(raw) as GeminiErrorBody;
    } catch {
      parsed = null;
    }
    const googleStatus = parsed?.error?.status;
    const googleMessage = parsed?.error?.message;
    // Loggeo crudo para que se pueda diagnosticar en Vercel logs.
    console.error('[gemini] error', {
      model,
      httpStatus: res.status,
      googleStatus,
      googleMessage: googleMessage?.slice(0, 500),
    });

    let userMessage: string;
    if (res.status === 429 || googleStatus === 'RESOURCE_EXHAUSTED') {
      userMessage =
        'Cuota de Gemini agotada en este modelo (free tier 15 RPM / 1500 RPD compartido por API key).';
    } else if (
      res.status === 403 ||
      googleStatus === 'PERMISSION_DENIED' ||
      googleStatus === 'UNAUTHENTICATED'
    ) {
      userMessage =
        'API key invalida o sin permisos. Reviewa que la "Generative Language API" este habilitada y que la key sea reciente.';
    } else if (res.status === 400 && googleMessage) {
      userMessage = `Solicitud rechazada por Gemini: ${googleMessage.slice(0, 200)}`;
    } else if (googleMessage) {
      userMessage = `Error del asistente IA (${res.status}): ${googleMessage.slice(0, 200)}`;
    } else {
      userMessage = `Error del asistente IA (${res.status}).`;
    }

    return {
      error: new GeminiError(
        userMessage,
        res.status >= 500 ? 502 : res.status,
        googleStatus
      ),
    };
  }

  const data = (await res.json()) as GeminiResponse;
  const usage = data.usageMetadata;
  if (usage)
    onUsage?.(
      model,
      usage.promptTokenCount ?? 0,
      (usage.candidatesTokenCount ?? 0) + (usage.thoughtsTokenCount ?? 0)
    );
  if (data.promptFeedback?.blockReason) {
    return {
      error: new GeminiError(
        `El asistente bloqueó la solicitud (${data.promptFeedback.blockReason}).`,
        400,
        'SAFETY_BLOCKED'
      ),
    };
  }

  const text = data.candidates?.[0]?.content?.parts
    ?.map((p) => p.text ?? '')
    .join('')
    .trim();

  if (!text) {
    return {
      error: new GeminiError('El asistente IA no devolvió contenido.', 502),
    };
  }
  return { text };
}

async function imageToInlinePart(
  img: GeminiImageInput
): Promise<{ inlineData: { mimeType: string; data: string } } | null> {
  const mimeType = img.mimeType ?? 'image/jpeg';
  let bytes: ArrayBuffer | Uint8Array | Buffer | null = img.data ?? null;
  if (!bytes && img.url) {
    try {
      const res = await fetch(img.url, { cache: 'no-store' });
      if (!res.ok) return null;
      bytes = await res.arrayBuffer();
    } catch {
      return null;
    }
  }
  if (!bytes) return null;
  // Convertir a base64 (Node.js Buffer es la forma standard server-side).
  const buf = Buffer.from(
    bytes instanceof ArrayBuffer
      ? new Uint8Array(bytes)
      : (bytes as Uint8Array | Buffer)
  );
  return {
    inlineData: { mimeType, data: buf.toString('base64') },
  };
}

export async function generateText({
  models = getModels(),
  signal,
  prompt,
  systemInstruction,
  temperature = 0.4,
  maxOutputTokens = 2048,
  thinkingBudget,
  onUsage,
  responseJsonSchema,
  responseMimeType = 'text/plain',
  tools,
  images,
}: GenerateOptions): Promise<string> {
  if (isRuntimeFreezeActive('ai')) {
    throw new GeminiError(
      'Asistente IA temporalmente pausado por modo ahorro automatico. Reintentá en unos minutos.',
      503,
      'RUNTIME_FREEZE'
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new GeminiError(
      'GEMINI_API_KEY no esta configurado en el servidor',
      503
    );
  }

  // Construir parts: texto + imagenes (si las hay). Cualquier imagen que
  // falle de fetchear se omite silenciosamente (mejor degradar a text-only
  // que romper toda la llamada).
  const parts: Array<Record<string, unknown>> = [{ text: prompt }];
  if (images && images.length > 0) {
    for (const img of images) {
      const part = await imageToInlinePart(img);
      if (part) parts.push(part);
    }
  }

  const payload = {
    contents: [{ role: 'user', parts }],
    ...(systemInstruction && {
      systemInstruction: { parts: [{ text: systemInstruction }] },
    }),
    ...(tools && tools.length > 0 && { tools }),
    generationConfig: {
      temperature,
      maxOutputTokens,
      responseMimeType,
      ...(responseJsonSchema && { responseJsonSchema }),
      ...(thinkingBudget !== undefined && {
        thinkingConfig: { thinkingBudget },
      }),
    },
    safetySettings: [
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_ONLY_HIGH' },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  };

  let lastError: GeminiError | null = null;
  for (const model of models) {
    signal?.throwIfAborted();
    const { text, error } = await callOnce(
      model,
      apiKey,
      payload,
      signal,
      onUsage
    );
    if (text) return text;
    lastError = error ?? lastError;
    if (!error || !shouldFallback(error.status, error.googleStatus)) {
      // Error definitivo (ej: 400 prompt invalido), no tiene sentido seguir.
      throw error ?? new GeminiError('Error desconocido', 502);
    }
    // Si fue fallback, log y seguimos al siguiente modelo.
    console.warn(
      `[gemini] modelo ${model} fallo (${error.status}/${error.googleStatus}), probando siguiente...`
    );
  }

  throw (
    lastError ??
    new GeminiError(
      'Todos los modelos de Gemini fallaron. Reintentá en un momento.',
      503
    )
  );
}
