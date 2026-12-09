import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, Loader2, Send, Sparkles, X } from 'lucide-react';
import { CATEGORY_LABELS } from '../data/catalog';
import { TripItem } from '../types/booking';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface AiTravelChatModalProps {
  isOpen: boolean;
  tripItems: TripItem[];
  grandTotal: number;
  onClose: () => void;
}

const STARTER_PROMPTS = [
  'Plan 3 days in Livingstone & Victoria Falls',
  'Best months for South Luangwa walking safaris',
  'Review my current Trip Bill itinerary',
];

export const AiTravelChatModal: React.FC<AiTravelChatModalProps> = ({
  isOpen,
  tripItems,
  grandTotal,
  onClose,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hello! I am your ZambiaWay Travel Assistant. Ask me about Victoria Falls, South Luangwa, Lower Zambezi, Lusaka, transfers, dining, or help shaping your Trip Bill itinerary.',
    },
  ]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending, isOpen]);

  if (!isOpen) return null;

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isSending) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setErrorMsg(null);
    setIsSending(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages
            .filter((m) => m.id !== 'welcome')
            .map((m) => ({ role: m.role, text: m.text })),
          tripContext: {
            itemCount: tripItems.length,
            grandTotal,
            items: tripItems.map((item) => ({
              title: item.title,
              city: item.city,
              category: CATEGORY_LABELS[item.category],
              quantity: item.quantity,
              unitLabel: item.unitLabel,
              unitPrice: item.unitPrice,
            })),
          },
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Unable to get a response from the AI assistant.');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: data.reply!,
        },
      ]);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Something went wrong reaching the AI assistant.'
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void sendMessage(input);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="ZambiaWay AI Travel Assistant"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-lg w-full h-[82vh] max-h-[660px] overflow-hidden flex flex-col shadow-2xl border border-black/10">
        {/* Header */}
        <div className="px-5 py-4 border-b border-black/[0.08] flex items-center justify-between gap-3 bg-white shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-full bg-[#002B11] text-[#34E0A1] flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-display font-extrabold text-[#002B11] truncate">
                ZambiaWay AI Travel Chat
              </h2>
              <p className="text-xs text-[#002B11]/65 truncate">
                Ask about routes, lodges, safaris &amp; your Trip Bill
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI travel chat"
            className="w-9 h-9 rounded-full bg-[#F2F2F2] hover:bg-[#E5ECE7] flex items-center justify-center text-[#002B11] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Starter Prompts */}
        {messages.length <= 1 && (
          <div className="px-5 py-3 bg-[#F6F8F6] border-b border-black/[0.06] flex flex-wrap gap-2 shrink-0">
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => void sendMessage(prompt)}
                className="px-3 py-1.5 rounded-full bg-white border border-black/10 hover:border-[#00AA6C] text-xs font-semibold text-[#002B11] transition-colors cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto thin-scrollbar p-5 space-y-3.5 bg-[#FAFBF9]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-[#002B11] text-white rounded-br-sm'
                    : 'bg-white text-[#002B11] border border-black/[0.08] rounded-bl-sm shadow-xs'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {isSending && (
            <div className="flex justify-start">
              <div className="bg-white text-[#002B11]/70 border border-black/[0.08] rounded-2xl rounded-bl-sm px-4 py-3 text-xs sm:text-sm inline-flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-[#00AA6C]" />
                <span>Planning your answer...</span>
              </div>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-[#FFF2F2] border border-[#FECACA] text-xs text-[#B91C1C] flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="px-4 py-3.5 border-t border-black/[0.08] bg-white flex items-center gap-2 shrink-0"
        >
          <label htmlFor="ai-chat-input" className="sr-only">
            Ask ZambiaWay AI Travel Assistant
          </label>
          <input
            ref={inputRef}
            id="ai-chat-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about lodges, safaris, transfers..."
            disabled={isSending}
            className="flex-1 px-4 py-2.5 rounded-full bg-[#F6F8F6] border border-black/10 text-xs sm:text-sm text-[#002B11] placeholder:text-[#002B11]/45 focus:outline-none focus:ring-2 focus:ring-[#00AA6C]"
          />
          <button
            type="submit"
            disabled={isSending || !input.trim()}
            aria-label="Send message"
            className="w-10 h-10 rounded-full bg-[#002B11] hover:bg-[#003D18] disabled:opacity-40 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4 text-[#34E0A1]" />
          </button>
        </form>
      </div>
    </div>
  );
};
