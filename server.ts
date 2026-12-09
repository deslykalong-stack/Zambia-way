import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

interface TripContextItem {
  title: string;
  city: string;
  category: string;
  quantity: number;
  unitLabel: string;
  unitPrice: number;
}

interface ChatRequestBody {
  messages?: ChatMessageInput[];
  tripContext?: {
    itemCount: number;
    grandTotal: number;
    items: TripContextItem[];
  };
}

const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

app.post('/api/chat', async (req, res) => {
  try {
    const body = (req.body || {}) as ChatRequestBody;
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];
    const validMessages = rawMessages
      .filter(
        (m): m is ChatMessageInput =>
          Boolean(m) &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.text === 'string' &&
          m.text.trim().length > 0
      )
      .slice(-16);

    if (validMessages.length === 0) {
      res.status(400).json({ error: 'Please enter a message to ask the ZambiaWay assistant.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets to enable AI chat.',
      });
      return;
    }

    const trip = body.tripContext;
    const tripSummary =
      trip && trip.itemCount > 0
        ? `The traveler currently has ${trip.itemCount} item(s) in their ZambiaWay Trip Bill totaling $${trip.grandTotal.toLocaleString()}: ${trip.items
            .slice(0, 12)
            .map(
              (item) =>
                `${item.title} (${item.category}, ${item.city}, ${item.quantity} ${item.unitLabel}${item.quantity > 1 ? 's' : ''} @ $${item.unitPrice})`
            )
            .join('; ')}.`
        : 'The traveler currently has 0 items in their ZambiaWay Trip Bill.';

    const systemInstruction = [
      'You are the ZambiaWay AI Travel Assistant, a knowledgeable, concise, practical travel concierge for Zambia.',
      'Help visitors plan trips across Victoria Falls & Livingstone, Lusaka, South Luangwa National Park, Lower Zambezi, Kafue National Park, Ndola, Kitwe, Lake Kariba, Lake Bangweulu, and Liuwa Plain.',
      'Provide clear, accurate guidance on accommodations, safari seasons (dry season July–October, emerald season November–April, peak Victoria Falls water March–June), domestic flights & 4x4 transfers, dining, attractions, and Trip Bill planning.',
      'Keep answers well-structured, friendly, and concise (around 120–220 words unless asked for a detailed multi-day itinerary).',
      'Never invent exact live hotel prices or confirm reservations; advise travelers to verify seasonal availability and rates on ZambiaWay listings.',
      tripSummary,
    ].join(' ');

    const contents = validMessages.map((msg) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.text.trim().slice(0, 2000) }],
    }));

    let response;
    let lastError: unknown = null;
    const retryDelaysMs = [0, 600, 1400];

    for (const delayMs of retryDelaysMs) {
      if (delayMs > 0) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
      try {
        response = await ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents,
          config: {
            systemInstruction,
          },
        });
        lastError = null;
        break;
      } catch (attemptErr: unknown) {
        lastError = attemptErr;
        const msg =
          attemptErr instanceof Error ? attemptErr.message : String(attemptErr);
        const isTransient =
          msg.includes('503') ||
          msg.includes('UNAVAILABLE') ||
          msg.includes('high demand') ||
          msg.includes('500');
        if (!isTransient) {
          throw attemptErr;
        }
      }
    }

    if (lastError) {
      throw lastError;
    }

    const reply = response?.text?.trim();
    if (!reply) {
      res.status(502).json({
        error: 'The AI assistant returned an empty response. Please try again.',
      });
      return;
    }

    res.json({ reply });
  } catch (err: unknown) {
    const rawMessage =
      err instanceof Error ? err.message : 'Unable to reach the AI travel assistant.';
    let cleanMessage = rawMessage;
    try {
      const parsed = JSON.parse(rawMessage) as {
        error?: { message?: string; code?: number };
      };
      if (parsed?.error?.message) {
        cleanMessage = parsed.error.message;
      }
    } catch {
      // Keep original message if not JSON
    }

    const status =
      rawMessage.includes('PERMISSION_DENIED') || rawMessage.includes('API_KEY_INVALID')
        ? 403
        : rawMessage.includes('RESOURCE_EXHAUSTED')
          ? 429
          : rawMessage.includes('503') || rawMessage.includes('UNAVAILABLE')
            ? 503
            : 500;
    res.status(status).json({ error: cleanMessage });
  }
});

async function startServer() {
  const port = Number(process.env.PORT) || 3000;

  if (process.env.NODE_ENV !== 'production') {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`ZambiaWay server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
