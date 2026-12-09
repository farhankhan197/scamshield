import type { GroqClient, GroqGenerateParams, GroqGenerateResult } from './types.ts';

/**
 * Models verified on Groq docs to support json_schema vs json_object fallback.
 * Both paths still run validate -> retry-once -> canned fallback on the server.
 */
export function supportsJsonSchema(model: string): boolean {
  const m = model.toLowerCase();
  if (m.includes('gpt-oss')) return true;
  if (m.includes('llama-4') || m.includes('kimi')) return true;
  // llama-3.3-70b-versatile and llama-3.1-8b-instant use json_object mode reliably
  return false;
}

export class RealGroqClient implements GroqClient {
  private readonly apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async generateTurn(params: GroqGenerateParams): Promise<GroqGenerateResult> {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: params.model,
        messages: [
          { role: 'system', content: params.systemPrompt },
          ...params.messages,
        ],
        response_format: params.responseFormat,
        max_tokens: params.maxTokens,
        temperature: 0.6,
      }),
      signal: AbortSignal.timeout(params.timeoutMs),
    });

    if (!res.ok) {
      throw new Error(`groq_http_${res.status}`);
    }

    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
      usage?: { prompt_tokens?: number; completion_tokens?: number };
    };

    const rawText = data.choices?.[0]?.message?.content ?? '';
    return {
      rawText,
      promptTokens: data.usage?.prompt_tokens,
      completionTokens: data.usage?.completion_tokens,
    };
  }
}

export class MockGroqClient implements GroqClient {
  private readonly fn: (params: GroqGenerateParams, callIndex: number) => Promise<GroqGenerateResult>;
  private calls = 0;

  constructor(
    fn?: (params: GroqGenerateParams, callIndex: number) => Promise<GroqGenerateResult>
  ) {
    this.fn =
      fn ??
      (async () => ({
        rawText: JSON.stringify({
          reply: 'Just send your practice account number so I can book your slot.',
          tacticId: 'easy_money',
          artifactId: null,
          escalation: 1,
          endConversation: false,
          breakCharacter: false,
        }),
        promptTokens: 120,
        completionTokens: 32,
      }));
  }

  async generateTurn(params: GroqGenerateParams): Promise<GroqGenerateResult> {
    this.calls += 1;
    return this.fn(params, this.calls);
  }
}
