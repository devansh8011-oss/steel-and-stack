export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

// The assistant's instructions live in api/_cortexPrompt.ts (server-side only).


// Strips out all markdown asterisks and stars, ensuring sanitized human text
export function sanitizeChatOutput(raw: string): string {
  if (!raw) return '';
  return raw
    // Strip bold/italic markdown asterisks while preserving the text inside
    .replace(/\*{3,}(.*?)\*{3,}/g, '$1')
    .replace(/\*{2}(.*?)\*{2}/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    // Turn bullet asterisks (* item) into clean dashes (- item)
    .replace(/^\s*\*+\s+/gm, '- ')
    // Remove any remaining stray asterisks
    .replace(/\*/g, '')
    // Clean up trailing whitespace on lines
    .replace(/[ \t]+$/gm, '')
    .trim();
}

// Short, plain-language answers used when the AI service isn't configured or is unreachable
const CONTACT = 'Email contact@steelandstack.com to talk it through.';

function getLocalFallbackResponse(userPrompt: string): string {
  const query = userPrompt.toLowerCase();

  if (query.includes('price') || query.includes('cost') || query.includes('quote') || query.includes('rate') || query.includes('budget')) {
    return `A Starter Website is ₹9,999 and a website with an AI chat assistant is ₹14,999, both one-time. Bigger projects get a fixed quote within 24 to 48 hours, with no hidden fees.\n\n${CONTACT}`;
  }

  if (query.includes('hardware') || query.includes('iot') || query.includes('robot') || query.includes('esp32') || query.includes('firmware') || query.includes('pcb') || query.includes('device')) {
    return `Yes, we build working electronic devices and prototypes, like gadgets you can control from your phone. We test them and send them to you with a simple setup guide.\n\n${CONTACT}`;
  }

  if (query.includes('speed') || query.includes('performance') || query.includes('lcp') || query.includes('fast')) {
    return `Our websites open in under a second on phones. Fast sites keep visitors around and show up higher on Google.\n\n${CONTACT}`;
  }

  if (query.includes('how long') || query.includes('time') || query.includes('process') || query.includes('start')) {
    return `It starts with a short chat about what you need. Within 24 to 48 hours you get a fixed price and plan, then weekly updates while we build.\n\n${CONTACT}`;
  }

  return `We build websites, custom web apps and smart electronic devices for businesses. You get a fixed price up front and own everything we make.\n\nWhat would you like to build? ${CONTACT}`;
}

export async function sendChatMessage(messages: ChatMessage[]): Promise<string> {
  const lastUserMessage = [...messages].reverse().find((m) => m.role === 'user')?.content || '';

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      if (data?.reply && typeof data.reply === 'string') {
        return sanitizeChatOutput(data.reply);
      }
    } else {
      console.warn(`Secure /api/chat returned status ${response.status}. Falling back to knowledge base.`);
    }
  } catch (err) {
    console.warn('Network error calling /api/chat. Falling back to knowledge base:', err);
  }

  // Graceful fallback to smart business knowledge base if server is offline or not configured
  await new Promise((res) => setTimeout(res, 400));
  return sanitizeChatOutput(getLocalFallbackResponse(lastUserMessage));
}


