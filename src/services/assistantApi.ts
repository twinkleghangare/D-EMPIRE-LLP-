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

const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000').replace(/\/$/, '')

export async function sendAssistantMessage(
  message: string,
  history: ChatHistoryItem[],
): Promise<AssistantResponse> {
  const maxAttempts = 2
  let lastError: Error | null = null

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetch(`${API_BASE}/api/assistant/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history }),
      })

      let data: (AssistantResponse & { error?: string }) | null = null
      try {
        data = (await res.json()) as AssistantResponse & { error?: string }
      } catch {
        // Non-JSON response (e.g. 502/503 gateway HTML)
      }

      if (res.ok && data) {
        return data
      }

      // Retry only on transient 502/503/504 cold-start responses
      if ((res.status === 502 || res.status === 503 || res.status === 504) && attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, 800))
        continue
      }

      throw new Error(data?.error || 'Assistant is unavailable right now. Please try again shortly.')
    } catch (err) {
      lastError =
        err instanceof Error && err.message !== 'Failed to fetch'
          ? err
          : new Error(
              'Could not reach the assistant server. You can still message us on WhatsApp (+91 92266 81570).',
            )
      if (attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, 600))
      }
    }
  }

  throw lastError ?? new Error('Assistant is unavailable right now.')
}
