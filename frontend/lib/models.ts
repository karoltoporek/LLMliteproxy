import { encoding_for_model } from 'js-tiktoken';

const MODELS = {
  'github_copilot/gpt-4': 'GPT-4',
  'github_copilot/gpt-4o': 'GPT-4o',
  'github_copilot/gpt-3.5-turbo': 'GPT-3.5 Turbo',
  'github_copilot/grok-code-fast-1': 'Grok Code Fast',
  'github_copilot/claude-haiku-4.5': 'Claude Haiku 4.5',
  'github_copilot/gpt-4.1': 'GPT-4.1',
  'github_copilot/gpt-5-mini': 'GPT-5 Mini',
};

export const AVAILABLE_MODELS = Object.entries(MODELS).map(([id, name]) => ({
  id,
  name,
}));

export function countTokens(text: string, model: string = 'gpt-4o'): number {
  try {
    const encoding = encoding_for_model(model as any);
    return encoding.encode(text).length;
  } catch {
    // Fallback: rough estimate (1 token ≈ 4 characters)
    return Math.ceil(text.length / 4);
  }
}

export async function sendMessage(
  model: string,
  messages: Array<{ role: 'user' | 'assistant'; content: string }>,
  apiUrl: string = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'
): Promise<{
  response: string;
  promptTokens: number;
  completionTokens: number;
}> {
  const response = await fetch(`${apiUrl}/proxy`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      messages,
      stream: false,
    }),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }

  const data = await response.json();
  
  return {
    response: data.choices?.[0]?.message?.content || '',
    promptTokens: data.usage?.prompt_tokens || 0,
    completionTokens: data.usage?.completion_tokens || 0,
  };
}
