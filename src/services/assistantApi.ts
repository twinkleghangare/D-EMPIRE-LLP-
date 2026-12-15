export interface ChatHistoryItem {
  role: 'user' | 'assistant'
  content: string
}

export interface AssistantResponse {
  mode: 'ai' | 'fallback'
  reply: string
  suggestions: string[]
  triggerQualification?: boolean
}

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000'

export async function sendAssistantMessage(
  message: string,
  history: ChatHistoryItem[],
): Promise<AssistantResponse> {
  const res = await fetch(`${API_BASE}/api/assistant/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history }),
  })
  const data = (await res.json()) as AssistantResponse & { error?: string }
  if (!res.ok) {
    throw new Error(data.error || 'Assistant is unavailable right now.')
  }
  return data
}
