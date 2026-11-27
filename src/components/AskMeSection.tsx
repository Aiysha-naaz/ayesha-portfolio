import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import { RefreshCw, RotateCcw, Send, Sparkles } from 'lucide-react';
import {
  ASSISTANT_ENDPOINT,
  ASSISTANT_SUGGESTED_QUESTIONS,
  applyAssistantFailure,
  applyAssistantSuccess,
  clearAssistantChat,
  createInitialAssistantState,
  type AssistantChatState,
  type AssistantErrorResponse,
  type AssistantSuccessResponse,
} from '../utils/assistantLogic';

const FALLBACK_ERROR_MESSAGE =
  'The AI assistant is temporarily unavailable. Please try again in a moment.';

export function AskMeSection() {
  const [chatState, setChatState] = useState<AssistantChatState>(
    createInitialAssistantState,
  );
  const [customQuestion, setCustomQuestion] = useState('');
  const logRef = useRef<HTMLDivElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const inFlightRef = useRef(false);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [chatState.messages, chatState.isLoading, chatState.error]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const submitQuestion = async (
    rawQuestion: string,
    options: { source: 'input' | 'chip' | 'retry' },
  ) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed || inFlightRef.current) return;

    inFlightRef.current = true;
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const previousInteractionId = chatState.previousInteractionId;

    setChatState((prev) => {
      const shouldAppendUserMessage =
        options.source !== 'retry' ||
        prev.messages[prev.messages.length - 1]?.sender !== 'me' ||
        prev.messages[prev.messages.length - 1]?.text !== trimmed;

      return {
        ...prev,
        messages: shouldAppendUserMessage
          ? [
              ...prev.messages,
              {
                id: `me-${Date.now()}`,
                sender: 'me',
                text: trimmed,
              },
            ]
          : prev.messages,
        isLoading: true,
        error: null,
        lastFailedQuestion: null,
      };
    });

    try {
      const response = await fetch(ASSISTANT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          question: trimmed,
          ...(previousInteractionId ? { previousInteractionId } : {}),
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | Partial<AssistantSuccessResponse>
        | Partial<AssistantErrorResponse>
        | null;

      if (!response.ok) {
        const errorText =
          data && 'error' in data && typeof data.error === 'string' && data.error.trim()
            ? data.error.trim()
            : FALLBACK_ERROR_MESSAGE;
        setChatState((prev) => applyAssistantFailure(prev, trimmed, errorText));
        return;
      }

      const answer =
        data && 'answer' in data && typeof data.answer === 'string'
          ? data.answer.trim()
          : '';
      const interactionId =
        data && 'interactionId' in data && typeof data.interactionId === 'string'
          ? data.interactionId.trim()
          : '';

      if (!answer || !interactionId) {
        setChatState((prev) =>
          applyAssistantFailure(prev, trimmed, FALLBACK_ERROR_MESSAGE),
        );
        return;
      }

      if (
        options.source === 'input' ||
        (options.source === 'retry' && customQuestion.trim() === trimmed)
      ) {
        setCustomQuestion('');
      }

      setChatState((prev) =>
        applyAssistantSuccess(prev, answer, interactionId, `ai-${Date.now()}`),
      );
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return;
      }
      setChatState((prev) =>
        applyAssistantFailure(
          prev,
          trimmed,
          'Could not reach the AI assistant right now. Please check your connection and try again.',
        ),
      );
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
      inFlightRef.current = false;
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (chatState.isLoading || !customQuestion.trim()) return;
    void submitQuestion(customQuestion, { source: 'input' });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (!chatState.isLoading && customQuestion.trim()) {
        void submitQuestion(customQuestion, { source: 'input' });
      }
    }
  };

  const handleClearChat = () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    inFlightRef.current = false;
    setChatState(clearAssistantChat());
    setCustomQuestion('');
  };

  const handleRetry = () => {
    if (!chatState.lastFailedQuestion || chatState.isLoading) return;
    void submitQuestion(chatState.lastFailedQuestion, { source: 'retry' });
  };

  const hasConversation =
    chatState.messages.length > 1 ||
    chatState.previousInteractionId !== null ||
    chatState.error !== null ||
    chatState.isLoading;

  return (
    <section id="ask" className="relative py-20 lg:py-24">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-6">
        <div className="mb-8">
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#f472b6] mb-2">
            Interactive Q&amp;A
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#f4edfa]">
            Ask me{' '}
            <span className="font-editorial-serif text-pink-violet-grad">
              anything
            </span>
          </h2>
        </div>

        <div className="rounded-3xl border border-white/14 bg-[#1a0f2a]/95 shadow-[0_24px_65px_rgba(8,4,15,0.6)] p-5 sm:p-6 max-w-3xl">
          {/* Assistant bar */}
          <div className="flex items-center justify-between gap-3 pb-3.5 mb-4 border-b border-white/10">
            <div className="flex items-center gap-2 text-xs font-medium text-[#b9abcc]">
              <Sparkles className="w-3.5 h-3.5 text-[#f472b6]" aria-hidden="true" />
              <span>AI Portfolio Assistant</span>
            </div>

            <button
              type="button"
              onClick={handleClearChat}
              disabled={!hasConversation}
              aria-label="Clear chat"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/12 bg-white/[0.04] text-xs font-medium text-[#d8cce8] hover:border-[#f472b6]/55 hover:text-white transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <RotateCcw className="w-3 h-3 text-[#f472b6]" aria-hidden="true" />
              <span>Clear Chat</span>
            </button>
          </div>

          {/* Message log */}
          <div
            ref={logRef}
            aria-live="polite"
            className="min-h-[190px] max-h-[300px] overflow-y-auto flex flex-col gap-3 pr-1 mb-5"
          >
            {chatState.messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm sm:text-[15px] leading-relaxed whitespace-pre-line ${
                  msg.sender === 'me'
                    ? 'self-end text-white font-medium shadow-[0_6px_20px_rgba(244,114,182,0.22)]'
                    : 'self-start bg-white/[0.08] border border-white/12 text-[#f4edfa]'
                }`}
                style={
                  msg.sender === 'me'
                    ? { background: 'linear-gradient(135deg, #f472b6, #8b5cf6)' }
                    : undefined
                }
              >
                {msg.text}
              </div>
            ))}

            {chatState.isLoading && (
              <div
                role="status"
                aria-label="Assistant is thinking"
                className="self-start max-w-[85%] px-4 py-2.5 rounded-2xl text-sm sm:text-[15px] leading-relaxed bg-white/[0.08] border border-white/12 text-[#b9abcc]"
              >
                <span className="inline-flex items-center gap-2">
                  <Sparkles
                    className="w-3.5 h-3.5 text-[#f472b6] animate-pulse"
                    aria-hidden="true"
                  />
                  <span>Thinking...</span>
                </span>
              </div>
            )}

            {chatState.error && (
              <div
                role="alert"
                className="self-start max-w-[90%] px-4 py-3 rounded-2xl border border-rose-400/35 bg-rose-500/10 text-xs sm:text-sm text-rose-200 flex flex-wrap items-center justify-between gap-3"
              >
                <span>{chatState.error}</span>
                {chatState.lastFailedQuestion && (
                  <button
                    type="button"
                    onClick={handleRetry}
                    disabled={chatState.isLoading}
                    aria-label="Retry last question"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-rose-300/35 bg-white/[0.08] text-xs font-semibold text-white hover:border-[#f472b6]/60 hover:bg-white/[0.14] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <RefreshCw className="w-3 h-3 text-[#f472b6]" aria-hidden="true" />
                    <span>Retry</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Suggested questions */}
          <div className="flex flex-wrap gap-2 mb-4">
            {ASSISTANT_SUGGESTED_QUESTIONS.map((question) => (
              <button
                key={question}
                type="button"
                disabled={chatState.isLoading}
                aria-label={`Ask: ${question}`}
                onClick={() => void submitQuestion(question, { source: 'chip' })}
                className="px-3.5 py-2 rounded-full border border-white/14 bg-white/[0.05] text-xs sm:text-sm font-medium text-[#f4edfa] hover:border-[#f472b6]/60 hover:bg-white/[0.09] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {question}
              </button>
            ))}
          </div>

          {/* Custom question form */}
          <form onSubmit={handleSubmit} className="flex items-end gap-2.5">
            <label htmlFor="ask-input" className="sr-only">
              Ask a question about Ayesha Naaz
            </label>
            <textarea
              id="ask-input"
              rows={1}
              value={customQuestion}
              onChange={(e) => setCustomQuestion(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about Ayesha's work..."
              aria-label="Ask a question about Ayesha Naaz"
              className="flex-1 min-w-0 min-h-[44px] max-h-24 px-4 py-2.5 rounded-2xl border border-white/14 bg-[#120a1c]/85 text-sm text-[#f4edfa] placeholder-[#a99bbd]/75 focus:outline-none focus:border-[#f472b6] resize-none leading-relaxed"
            />
            <button
              type="submit"
              disabled={chatState.isLoading || !customQuestion.trim()}
              aria-label={chatState.isLoading ? 'Sending question' : 'Ask question'}
              className="btn-plum-primary inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full text-sm font-semibold text-white cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>{chatState.isLoading ? 'Asking...' : 'Ask'}</span>
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
