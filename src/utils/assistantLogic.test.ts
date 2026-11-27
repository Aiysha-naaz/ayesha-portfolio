import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { GoogleGenAI } from '@google/genai';
import {
  ASSISTANT_INTRO_MESSAGE,
  ASSISTANT_MODEL,
  ASSISTANT_REQUEST_TIMEOUT_MS,
  ASSISTANT_SUGGESTED_QUESTIONS,
  applyAssistantFailure,
  applyAssistantSuccess,
  buildAssistantSystemInstruction,
  callWithBoundedRetry,
  clearAssistantChat,
  createInitialAssistantState,
  createPortfolioAssistantHandler,
  createSafeGeminiFetch,
  extractInteractionText,
  extractSafeProviderErrorDetails,
  mapGeminiErrorToSafeResponse,
  parseEnvValue,
  resolveGeminiApiKeyFromSources,
  validateAssistantRequest,
  type SafeProviderErrorDetails,
} from './assistantLogic';

test('validateAssistantRequest rejects malformed, empty, oversized, and bad-id payloads', () => {
  const notObject = validateAssistantRequest('hello');
  assert.equal(notObject.ok, false);
  if (!notObject.ok) {
    assert.equal(notObject.status, 400);
    assert.equal(notObject.body.code, 'INVALID_REQUEST');
  }

  const emptyQuestion = validateAssistantRequest({ question: '   ' });
  assert.equal(emptyQuestion.ok, false);
  if (!emptyQuestion.ok) {
    assert.equal(emptyQuestion.status, 400);
  }

  const tooLong = validateAssistantRequest({ question: 'a'.repeat(1001) });
  assert.equal(tooLong.ok, false);
  if (!tooLong.ok) {
    assert.equal(tooLong.status, 400);
  }

  const badId = validateAssistantRequest({
    question: 'Tell me more',
    previousInteractionId: 'bad id with spaces',
  });
  assert.equal(badId.ok, false);
  if (!badId.ok) {
    assert.equal(badId.status, 400);
  }

  const valid = validateAssistantRequest({
    question: '  What projects has Ayesha built?  ',
    previousInteractionId: 'int_abc123',
  });
  assert.deepEqual(valid, {
    ok: true,
    question: 'What projects has Ayesha built?',
    previousInteractionId: 'int_abc123',
  });
});

test('createPortfolioAssistantHandler returns safe 503 when GEMINI_API_KEY is missing', async () => {
  let clientCreated = false;
  const handler = createPortfolioAssistantHandler({
    getApiKey: () => '',
    createClient: () => {
      clientCreated = true;
      throw new Error('Should not initialize client when key is missing');
    },
  });

  const result = await handler({ question: 'Tell me about Ayesha' });
  assert.equal(clientCreated, false);
  assert.equal(result.status, 503);
  assert.ok('code' in result.body && result.body.code === 'MISSING_API_KEY');
  assert.ok(!result.body.error.includes('GEMINI_API_KEY'));
});

test('createPortfolioAssistantHandler calls Gemini Interactions API with ASSISTANT_MODEL and tracks previous_interaction_id', async () => {
  const calls: Array<{
    model: string;
    input: string;
    system_instruction: string;
    previous_interaction_id?: string;
  }> = [];

  const handler = createPortfolioAssistantHandler({
    getApiKey: () => 'test-secret-never-returned',
    createClient: () => ({
      interactions: {
        create: async (params) => {
          calls.push(params);
          if (!params.previous_interaction_id) {
            return {
              id: 'interaction-turn-1',
              output_text:
                'Ayesha built Smart Restaurant Management SaaS, CardioVascular, and SkillPilot.',
            };
          }
          return {
            id: 'interaction-turn-2',
            steps: [
              {
                type: 'model_output',
                content: [
                  {
                    type: 'text',
                    text: 'Smart Restaurant Management SaaS uses TypeScript, React, Node.js, MongoDB, and Tailwind CSS.',
                  },
                ],
              },
            ],
          };
        },
      },
    }),
  });

  const turn1 = await handler({ question: 'Tell me about her projects' });
  assert.equal(turn1.status, 200);
  assert.deepEqual(turn1.body, {
    answer:
      'Ayesha built Smart Restaurant Management SaaS, CardioVascular, and SkillPilot.',
    interactionId: 'interaction-turn-1',
  });
  assert.equal(calls[0]?.model, ASSISTANT_MODEL);
  assert.equal(calls[0]?.previous_interaction_id, undefined);
  assert.ok(calls[0]?.system_instruction.includes('Prompt Engineer & AI Content Creator'));
  assert.ok(calls[0]?.system_instruction.includes('Infosys Springboard'));
  assert.ok(calls[0]?.system_instruction.includes('Poditivity Connect'));

  const turn2 = await handler({
    question: 'What technologies did she use in the first one?',
    previousInteractionId: 'interaction-turn-1',
  });
  assert.equal(turn2.status, 200);
  assert.deepEqual(turn2.body, {
    answer:
      'Smart Restaurant Management SaaS uses TypeScript, React, Node.js, MongoDB, and Tailwind CSS.',
    interactionId: 'interaction-turn-2',
  });
  assert.equal(calls[1]?.previous_interaction_id, 'interaction-turn-1');
  assert.equal(calls[1]?.model, ASSISTANT_MODEL);
});

test('createPortfolioAssistantHandler handles rate limit, auth, expired interaction, and unexpected errors safely', async () => {
  const makeErrorHandler = (err: unknown) =>
    createPortfolioAssistantHandler({
      getApiKey: () => 'super-secret-api-key-value',
      createClient: () => ({
        interactions: {
          create: async () => {
            throw err;
          },
        },
      }),
    });

  const rateLimited = await makeErrorHandler({
    status: 429,
    message: 'RESOURCE_EXHAUSTED for super-secret-api-key-value',
  })({ question: 'Hello' });
  assert.equal(rateLimited.status, 429);
  assert.ok('code' in rateLimited.body && rateLimited.body.code === 'RATE_LIMITED');
  assert.equal(
    JSON.stringify(rateLimited.body).includes('super-secret-api-key-value'),
    false,
  );

  const invalidAuth = await makeErrorHandler({
    status: 403,
    message: 'PERMISSION_DENIED: super-secret-api-key-value',
  })({ question: 'Hello' });
  assert.equal(invalidAuth.status, 503);
  assert.ok(
    'code' in invalidAuth.body && invalidAuth.body.code === 'PROVIDER_AUTH_ERROR',
  );
  assert.equal(
    JSON.stringify(invalidAuth.body).includes('super-secret-api-key-value'),
    false,
  );

  const expiredInteraction = await makeErrorHandler({
    status: 404,
    message: 'Interaction not found',
  })({
    question: 'Follow up',
    previousInteractionId: 'old_id',
  });
  assert.equal(expiredInteraction.status, 400);
  assert.ok(
    'code' in expiredInteraction.body &&
      expiredInteraction.body.code === 'INVALID_INTERACTION',
  );

  const genericFailure = await makeErrorHandler(
    new Error('Upstream stack trace with internal token'),
  )({ question: 'Hello' });
  assert.equal(genericFailure.status, 502);
  assert.ok(
    'code' in genericFailure.body && genericFailure.body.code === 'PROVIDER_ERROR',
  );
  assert.equal(
    JSON.stringify(genericFailure.body).includes('Upstream stack trace'),
    false,
  );
});

test('extractInteractionText supports output_text and model_output steps fallback', () => {
  assert.equal(
    extractInteractionText({ id: '1', output_text: ' Direct text ' }),
    'Direct text',
  );
  assert.equal(
    extractInteractionText({
      id: '2',
      output_text: null,
      steps: [
        { type: 'thought', content: [{ type: 'text', text: 'internal' }] },
        { type: 'model_output', content: [{ type: 'text', text: 'Part A. ' }] },
        { type: 'model_output', content: [{ type: 'text', text: 'Part B.' }] },
      ],
    }),
    'Part A. Part B.',
  );
  assert.equal(extractInteractionText({ id: '3', output_text: '' }), null);
});

test('chat state tracks conversation ID, error state, and Clear Chat resets everything', () => {
  let state = createInitialAssistantState();
  assert.equal(state.messages.length, 1);
  assert.equal(state.messages[0]?.text, ASSISTANT_INTRO_MESSAGE);
  assert.equal(state.previousInteractionId, null);

  state = applyAssistantSuccess(state, 'Answer 1', 'int_1', 'ai-1');
  assert.equal(state.previousInteractionId, 'int_1');
  assert.equal(state.messages.length, 2);

  state = applyAssistantFailure(state, 'Follow up?', 'Temporary issue');
  assert.equal(state.error, 'Temporary issue');
  assert.equal(state.lastFailedQuestion, 'Follow up?');
  assert.equal(state.isLoading, false);

  const cleared = clearAssistantChat();
  assert.equal(cleared.messages.length, 1);
  assert.equal(cleared.messages[0]?.text, ASSISTANT_INTRO_MESSAGE);
  assert.equal(cleared.previousInteractionId, null);
  assert.equal(cleared.isLoading, false);
  assert.equal(cleared.error, null);
  assert.equal(cleared.lastFailedQuestion, null);
});

test('system instruction includes accurate portfolio facts and suggested chips match spec', () => {
  const instruction = buildAssistantSystemInstruction();
  assert.ok(instruction.includes('9.92'));
  assert.ok(instruction.includes('NEVER describe Streevia as full-stack'));
  assert.ok(instruction.includes('Smart Restaurant Management SaaS'));
  assert.ok(instruction.includes('CardioVascular'));
  assert.ok(instruction.includes('SkillPilot'));
  assert.deepEqual(ASSISTANT_SUGGESTED_QUESTIONS, [
    'What can you build?',
    'Tell me about your projects.',
    'How do you integrate AI into applications?',
    'Tell me about your Infosys internship.',
    "What's your tech stack?",
  ]);
});

test('parseEnvValue parses standard, quoted, exported, and commented .env entries safely', () => {
  const sample = [
    '# Commented out key',
    '# GEMINI_API_KEY=ignored-comment',
    'VITE_GEMINI_API_KEY=never-match-vite-prefixed',
    'GEMINI_API_KEY="local-key-from-quotes" # inline comment',
  ].join('\r\n');

  assert.equal(parseEnvValue(sample, 'GEMINI_API_KEY'), 'local-key-from-quotes');
  assert.equal(parseEnvValue("export GEMINI_API_KEY='single-quoted-key'", 'GEMINI_API_KEY'), 'single-quoted-key');
  assert.equal(parseEnvValue('GEMINI_API_KEY=plain-key # comment', 'GEMINI_API_KEY'), 'plain-key');
  assert.equal(parseEnvValue('GEMINI_API_KEY=   ', 'GEMINI_API_KEY'), undefined);
});

test('resolveGeminiApiKeyFromSources prioritizes process.env, Netlify.env, .env.local, then .env', () => {
  const fromProcess = resolveGeminiApiKeyFromSources({
    processEnv: { GEMINI_API_KEY: 'proc-key' },
    netlifyEnvGet: () => 'netlify-key',
    localEnvFiles: [{ name: '.env.local', read: () => 'GEMINI_API_KEY=local-key' }],
  });
  assert.equal(fromProcess.apiKey, 'proc-key');
  assert.equal(fromProcess.source, 'process.env');

  const fromNetlify = resolveGeminiApiKeyFromSources({
    processEnv: {},
    netlifyEnvGet: () => 'netlify-key',
    localEnvFiles: [{ name: '.env.local', read: () => 'GEMINI_API_KEY=local-key' }],
  });
  assert.equal(fromNetlify.apiKey, 'netlify-key');
  assert.equal(fromNetlify.source, 'Netlify.env');

  const fromDotEnvLocal = resolveGeminiApiKeyFromSources({
    processEnv: { GEMINI_API_KEY: '' },
    netlifyEnvGet: () => undefined,
    localEnvFiles: [
      { name: '.env.local', read: () => 'GEMINI_API_KEY=local-only-key' },
      { name: '.env', read: () => 'GEMINI_API_KEY=dotenv-key' },
    ],
  });
  assert.equal(fromDotEnvLocal.apiKey, 'local-only-key');
  assert.equal(fromDotEnvLocal.source, '.env.local');

  const fromDotEnv = resolveGeminiApiKeyFromSources({
    processEnv: {},
    netlifyEnvGet: () => undefined,
    localEnvFiles: [
      { name: '.env.local', read: () => '# empty local' },
      { name: '.env', read: () => 'GEMINI_API_KEY=dotenv-fallback-key' },
    ],
  });
  assert.equal(fromDotEnv.apiKey, 'dotenv-fallback-key');
  assert.equal(fromDotEnv.source, '.env');

  const missing = resolveGeminiApiKeyFromSources({
    processEnv: {},
    netlifyEnvGet: () => undefined,
    localEnvFiles: [
      { name: '.env.local', read: () => undefined },
      { name: '.env', read: () => 'GEMINI_API_KEY=' },
    ],
  });
  assert.equal(missing.apiKey, undefined);
  assert.equal(missing.source, 'missing');
  assert.deepEqual(missing.checkedSources, [
    'process.env',
    'Netlify.env',
    '.env.local',
    '.env',
  ]);
});

test('createPortfolioAssistantHandler emits safe missing-config diagnostic without secrets', async () => {
  const diagnostics: Array<{ code: string; checkedSources: string[] }> = [];
  const handler = createPortfolioAssistantHandler({
    resolveApiKey: () => ({
      source: 'missing',
      checkedSources: ['process.env', 'Netlify.env', '.env.local', '.env'],
    }),
    onMissingApiKey: (diag) => {
      diagnostics.push(diag);
    },
    createClient: () => {
      throw new Error('Should not initialize client when key is missing');
    },
  });

  const result = await handler({ question: 'Tell me about her projects' });
  assert.equal(result.status, 503);
  assert.equal(diagnostics.length, 1);
  assert.deepEqual(diagnostics[0], {
    code: 'MISSING_API_KEY',
    checkedSources: ['process.env', 'Netlify.env', '.env.local', '.env'],
  });
});

test('extractSafeProviderErrorDetails logs status, message, and body while redacting keys and auth headers', () => {
  const upstreamErr = Object.assign(
    new Error(
      '503 UNAVAILABLE for https://generativelanguage.googleapis.com/v1beta/interactions?key=AIzaSyFakeSecret1234567890 using super-secret-key-99',
    ),
    {
      name: 'InternalServerError',
      status: 503,
      statusCode: 503,
      body: '{"error":{"code":503,"message":"Model overloaded. Bearer secret.jwt.token x-goog-api-key: AIzaSyFakeSecret1234567890","status":"UNAVAILABLE"}}',
      headers: {
        authorization: 'Bearer should-never-be-logged',
        'x-goog-api-key': 'super-secret-key-99',
      },
    },
  );

  const details = extractSafeProviderErrorDetails(
    upstreamErr,
    'super-secret-key-99',
  );
  assert.equal(details.name, 'InternalServerError');
  assert.equal(details.status, 503);
  assert.ok(details.message.includes('503 UNAVAILABLE'));
  assert.ok(details.responseBody?.includes('"status":"UNAVAILABLE"'));

  const serialized = JSON.stringify(details);
  assert.equal(serialized.includes('super-secret-key-99'), false);
  assert.equal(serialized.includes('AIzaSyFakeSecret1234567890'), false);
  assert.equal(serialized.includes('secret.jwt.token'), false);
  assert.equal(serialized.includes('should-never-be-logged'), false);
});

test('createPortfolioAssistantHandler invokes onProviderError on upstream 503 and returns safe browser error', async () => {
  const logged: SafeProviderErrorDetails[] = [];
  const handler = createPortfolioAssistantHandler({
    getApiKey: () => 'AIzaSyTestKey1234567890',
    onProviderError: (details) => {
      logged.push(details);
    },
    createClient: () => ({
      interactions: {
        create: async () => {
          throw Object.assign(new Error('503 Service Unavailable'), {
            name: 'InternalServerError',
            status: 503,
            body: '{"error":{"code":503,"message":"This model is currently experiencing high demand.","status":"UNAVAILABLE"}}',
          });
        },
      },
    }),
  });

  const res = await handler({ question: 'Tell me about her projects' });
  assert.equal(res.status, 503);
  assert.ok('code' in res.body && res.body.code === 'PROVIDER_ERROR');
  assert.equal(
    res.body.error,
    'The AI service is temporarily unavailable right now. Please try again in a moment.',
  );
  assert.equal(res.body.error.includes('experiencing high demand'), false);
  assert.equal(logged.length, 1);
  assert.equal(logged[0]?.status, 503);
  assert.equal(logged[0]?.name, 'InternalServerError');
  assert.ok(logged[0]?.responseBody?.includes('experiencing high demand'));
});

test('extractSafeProviderErrorDetails unwraps multi-hop causeChain safely and scrubs secrets', () => {
  const rootTypeError = new TypeError('unusable');
  const midClientErr = Object.assign(
    new Error('Unexpected HTTP client error: TypeError: unusable'),
    {
      name: 'UnexpectedClientError',
      cause: rootTypeError,
    },
  );
  const topConnErr = Object.assign(
    new Error(
      'Unexpected HTTP client error: TypeError: unusable with key=AIzaSyFakeSecret987654321',
    ),
    {
      name: 'APIConnectionError',
      cause: midClientErr,
    },
  );

  const details = extractSafeProviderErrorDetails(
    topConnErr,
    'AIzaSyFakeSecret987654321',
  );
  assert.equal(details.name, 'APIConnectionError');
  assert.equal(details.status, undefined);
  assert.ok(details.causeChain && details.causeChain.length === 2);
  assert.equal(details.causeChain?.[0]?.name, 'UnexpectedClientError');
  assert.equal(details.causeChain?.[1]?.name, 'TypeError');
  assert.equal(details.causeChain?.[1]?.message, 'unusable');
  assert.equal(
    JSON.stringify(details).includes('AIzaSyFakeSecret987654321'),
    false,
  );
});

test('mapGeminiErrorToSafeResponse maps nested timeout and connection causes to NETWORK_ERROR', () => {
  const timeoutErr = Object.assign(new Error('Request timed out'), {
    name: 'APIConnectionTimeoutError',
    cause: Object.assign(new Error('The operation was aborted due to timeout'), {
      name: 'TimeoutError',
    }),
  });
  const mapped = mapGeminiErrorToSafeResponse(timeoutErr);
  assert.equal(mapped.status, 503);
  assert.equal(mapped.body.code, 'NETWORK_ERROR');
});

test('createSafeGeminiFetch + callWithBoundedRetry works cleanly with real GoogleGenAI and Netlify-style Request wrapping across 503 -> 200 retry (mocked local HTTP server)', async () => {
  const receivedBodies: string[] = [];
  const receivedUserAgents: Array<string | undefined> = [];
  let hitCount = 0;

  const server = http.createServer(async (req, res) => {
    hitCount += 1;
    const chunks: Buffer[] = [];
    for await (const chunk of req) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }
    receivedBodies.push(Buffer.concat(chunks).toString('utf8'));
    receivedUserAgents.push(
      typeof req.headers['user-agent'] === 'string'
        ? req.headers['user-agent']
        : undefined,
    );

    if (hitCount === 1) {
      res.writeHead(503, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          error: { code: 503, message: 'Overloaded', status: 'UNAVAILABLE' },
        }),
      );
      return;
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(
      JSON.stringify({
        id: 'mock-int-200',
        steps: [
          {
            type: 'model_output',
            content: [{ type: 'text', text: 'Ayesha builds full-stack AI apps.' }],
          },
        ],
      }),
    );
  });

  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  assert.ok(address && typeof address === 'object');

  // Emulate @netlify/serverless-functions-api's globalThis.fetch wrapper
  const netlifyWrappedFetch: typeof fetch = async (t, r) => {
    const n: RequestInit =
      r instanceof Request ? r : { duplex: 'half', ...r } as RequestInit;
    const o = new Request(t, n);
    return globalThis.fetch(o);
  };

  try {
    const ai = new GoogleGenAI({
      apiKey: 'AIzaSyMockLocalServerTestKey1234',
      httpOptions: {
        baseUrl: `http://127.0.0.1:${address.port}`,
        headers: { 'User-Agent': 'aistudio-build' },
        fetch: createSafeGeminiFetch({
          baseFetch: netlifyWrappedFetch,
          timeoutMs: 5000,
        }),
      },
    });

    const interaction = await callWithBoundedRetry(
      () =>
        ai.interactions.create(
          {
            model: ASSISTANT_MODEL,
            input: 'What can she build?',
            system_instruction: 'Test system prompt',
          },
          { retries: { strategy: 'none' } },
        ),
      { retryDelayMs: 10 },
    );

    assert.equal(hitCount, 2);
    assert.equal(interaction.id, 'mock-int-200');
    assert.equal(receivedBodies.length, 2);
    assert.equal(receivedBodies[0], receivedBodies[1]);
    assert.ok(receivedBodies[0]?.includes('What can she build?'));
    assert.deepEqual(receivedUserAgents, ['aistudio-build', 'aistudio-build']);
  } finally {
    server.close();
  }
});

test('callWithBoundedRetry does not retry 429 rate limits and createSafeGeminiFetch aborts slow servers cleanly (mocked local HTTP server)', async () => {
  let rateLimitHits = 0;
  const rateLimitServer = http.createServer((_req, res) => {
    rateLimitHits += 1;
    res.writeHead(429, { 'Content-Type': 'application/json' });
    res.end(
      JSON.stringify({
        error: { code: 429, message: 'Quota exceeded', status: 'RESOURCE_EXHAUSTED' },
      }),
    );
  });

  await new Promise<void>((resolve) =>
    rateLimitServer.listen(0, '127.0.0.1', resolve),
  );
  const rlAddr = rateLimitServer.address();
  assert.ok(rlAddr && typeof rlAddr === 'object');

  const slowServer = http.createServer((_req, _res) => {
    // Intentionally never respond to verify AbortSignal.timeout aborts the call
  });
  await new Promise<void>((resolve) =>
    slowServer.listen(0, '127.0.0.1', resolve),
  );
  const slowAddr = slowServer.address();
  assert.ok(slowAddr && typeof slowAddr === 'object');

  try {
    const rlAi = new GoogleGenAI({
      apiKey: 'AIzaSyMockRateLimitKey1234',
      httpOptions: {
        baseUrl: `http://127.0.0.1:${rlAddr.port}`,
        headers: { 'User-Agent': 'aistudio-build' },
        fetch: createSafeGeminiFetch({ timeoutMs: 2000 }),
      },
    });

    await assert.rejects(
      () =>
        callWithBoundedRetry(
          () =>
            rlAi.interactions.create(
              {
                model: ASSISTANT_MODEL,
                input: 'Hello',
                system_instruction: 'Test',
              },
              { retries: { strategy: 'none' } },
            ),
          { retryDelayMs: 10 },
        ),
      (err: unknown) => {
        const mapped = mapGeminiErrorToSafeResponse(err);
        assert.equal(mapped.status, 429);
        assert.equal(mapped.body.code, 'RATE_LIMITED');
        return true;
      },
    );
    assert.equal(rateLimitHits, 1);

    const slowAi = new GoogleGenAI({
      apiKey: 'AIzaSyMockTimeoutKey1234',
      httpOptions: {
        baseUrl: `http://127.0.0.1:${slowAddr.port}`,
        headers: { 'User-Agent': 'aistudio-build' },
        fetch: createSafeGeminiFetch({ timeoutMs: 80 }),
      },
    });

    await assert.rejects(
      () =>
        callWithBoundedRetry(
          () =>
            slowAi.interactions.create(
              {
                model: ASSISTANT_MODEL,
                input: 'Hello',
                system_instruction: 'Test',
              },
              { retries: { strategy: 'none' } },
            ),
          { retryDelayMs: 10 },
        ),
      (err: unknown) => {
        const mapped = mapGeminiErrorToSafeResponse(err);
        assert.equal(mapped.status, 503);
        assert.equal(mapped.body.code, 'NETWORK_ERROR');
        return true;
      },
    );
  } finally {
    rateLimitServer.close();
    slowServer.closeAllConnections?.();
    slowServer.close();
  }
});

test('retries respect overall request time budget and 45s default timeout configuration', async () => {
  assert.equal(ASSISTANT_MODEL, 'gemini-3.6-flash');
  assert.equal(ASSISTANT_REQUEST_TIMEOUT_MS, 45000);

  // 1. If attempt 1 consumes almost all of the budget, callWithBoundedRetry does not retry
  let nowMs = 1000;
  let attempts = 0;
  let slept = false;
  await assert.rejects(
    () =>
      callWithBoundedRetry(
        async () => {
          attempts += 1;
          nowMs += 44700;
          throw Object.assign(new Error('503 Service Unavailable'), {
            status: 503,
          });
        },
        {
          maxRetries: 1,
          retryDelayMs: 400,
          maxTotalElapsedMs: 45000,
          now: () => nowMs,
          sleep: async () => {
            slept = true;
          },
        },
      ),
    (err: unknown) => {
      assert.equal((err as { status?: number }).status, 503);
      return true;
    },
  );
  assert.equal(attempts, 1);
  assert.equal(slept, false);

  // 2. When attempt 1 fails with remaining budget, attempt 2 clamps its fetch timeout to remaining budget
  const fastTimeoutServer = http.createServer((_req, _res) => {
    // Hold connection open to ensure remaining budget aborts attempt 2 promptly
  });
  await new Promise<void>((resolve) =>
    fastTimeoutServer.listen(0, '127.0.0.1', resolve),
  );
  const addr = fastTimeoutServer.address();
  assert.ok(addr && typeof addr === 'object');

  try {
    const start = Date.now();
    const budgetMs = 180;
    const deadline = start + budgetMs;
    const boundedFetch = createSafeGeminiFetch({
      timeoutMs: ASSISTANT_REQUEST_TIMEOUT_MS,
      getRemainingBudgetMs: () => deadline - Date.now(),
    });

    let callCount = 0;
    await assert.rejects(
      () =>
        callWithBoundedRetry(
          async () => {
            callCount += 1;
            if (callCount === 1) {
              throw Object.assign(new Error('503 Transient'), { status: 503 });
            }
            return boundedFetch(`http://127.0.0.1:${addr.port}/test`, {
              method: 'POST',
              body: '{"hello":"world"}',
            });
          },
          {
            maxRetries: 1,
            retryDelayMs: 40,
            maxTotalElapsedMs: budgetMs,
          },
        ),
      (err: unknown) => {
        const mapped = mapGeminiErrorToSafeResponse(err);
        assert.equal(mapped.body.code, 'NETWORK_ERROR');
        return true;
      },
    );
    const totalElapsed = Date.now() - start;
    assert.equal(callCount, 2);
    assert.ok(
      totalElapsed < 1000,
      `Expected bounded retry + timeout well below 45s, got ${totalElapsed}ms`,
    );
  } finally {
    fastTimeoutServer.closeAllConnections?.();
    fastTimeoutServer.close();
  }
});


