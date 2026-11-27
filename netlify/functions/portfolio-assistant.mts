import fs from 'node:fs';
import path from 'node:path';
import type { Context } from '@netlify/functions';
import { GoogleGenAI } from '@google/genai';
import {
  ASSISTANT_MODEL,
  ASSISTANT_REQUEST_TIMEOUT_MS,
  callWithBoundedRetry,
  createPortfolioAssistantHandler,
  createSafeGeminiFetch,
  resolveGeminiApiKeyFromSources,
  type AssistantErrorResponse,
} from '../../src/utils/assistantLogic';

const JSON_HEADERS = {
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store',
};

function jsonResponse(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: JSON_HEADERS,
  });
}

function readLocalEnvFile(filename: '.env.local' | '.env'): string | undefined {
  try {
    const filePath = path.resolve(process.cwd(), filename);
    if (!fs.existsSync(filePath)) {
      return undefined;
    }
    return fs.readFileSync(filePath, 'utf8');
  } catch {
    return undefined;
  }
}

const assistantHandler = createPortfolioAssistantHandler({
  resolveApiKey: () =>
    resolveGeminiApiKeyFromSources({
      processEnv: process.env,
      netlifyEnvGet: (key) => {
        try {
          return globalThis.Netlify?.env?.get(key);
        } catch {
          return undefined;
        }
      },
      localEnvFiles: [
        { name: '.env.local', read: () => readLocalEnvFile('.env.local') },
        { name: '.env', read: () => readLocalEnvFile('.env') },
      ],
    }),
  onMissingApiKey: ({ checkedSources }) => {
    console.warn(
      `[portfolio-assistant] Missing GEMINI_API_KEY configuration (checked: ${checkedSources.join(', ')}). For local dev, add GEMINI_API_KEY to .env.local or .env; for Netlify, configure GEMINI_API_KEY in Site settings -> Environment variables.`,
    );
  },
  onProviderError: (details) => {
    console.error('[portfolio-assistant] Gemini provider error:', {
      model: ASSISTANT_MODEL,
      name: details.name,
      status: details.status ?? null,
      message: details.message,
      responseBody: details.responseBody ?? null,
      causeChain: details.causeChain ?? null,
    });
  },
  createClient: (apiKey: string) => {
    let requestDeadline = Date.now() + ASSISTANT_REQUEST_TIMEOUT_MS;
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
        fetch: createSafeGeminiFetch({
          timeoutMs: ASSISTANT_REQUEST_TIMEOUT_MS,
          getRemainingBudgetMs: () => requestDeadline - Date.now(),
        }),
      },
    });

    return {
      interactions: {
        create: async (params) => {
          requestDeadline = Date.now() + ASSISTANT_REQUEST_TIMEOUT_MS;
          const interaction = await callWithBoundedRetry(
            () =>
              ai.interactions.create(
                {
                  model: params.model,
                  input: params.input,
                  system_instruction: params.system_instruction,
                  ...(params.previous_interaction_id
                    ? { previous_interaction_id: params.previous_interaction_id }
                    : {}),
                },
                {
                  retries: { strategy: 'none' },
                },
              ),
            {
              maxRetries: 1,
              retryDelayMs: 400,
              maxTotalElapsedMs: ASSISTANT_REQUEST_TIMEOUT_MS,
            },
          );

          const rawRecord = interaction as unknown as {
            id?: string;
            output_text?: string | null;
            outputs?: Array<{ type?: string; text?: string }>;
            steps?: Array<{
              type?: string;
              content?: Array<{ type?: string; text?: string }>;
            }>;
          };

          const steps = Array.isArray(rawRecord.steps)
            ? rawRecord.steps
            : Array.isArray(rawRecord.outputs)
              ? [
                  {
                    type: 'model_output',
                    content: rawRecord.outputs,
                  },
                ]
              : undefined;

          return {
            id: rawRecord.id,
            output_text: rawRecord.output_text ?? null,
            steps,
          };
        },
      },
    };
  },
});

export default async function handler(
  req: Request,
  _context: Context,
): Promise<Response> {
  if (req.method !== 'POST') {
    const errorBody: AssistantErrorResponse = {
      error: 'Method not allowed. Please send a POST request.',
      code: 'METHOD_NOT_ALLOWED',
    };
    return new Response(JSON.stringify(errorBody), {
      status: 405,
      headers: {
        ...JSON_HEADERS,
        Allow: 'POST',
      },
    });
  }

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    const errorBody: AssistantErrorResponse = {
      error: 'Invalid JSON request body.',
      code: 'INVALID_REQUEST',
    };
    return jsonResponse(errorBody, 400);
  }

  const result = await assistantHandler(payload);
  return jsonResponse(result.body, result.status);
}
