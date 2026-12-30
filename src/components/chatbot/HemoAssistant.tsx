"use client";

import { useEffect, useRef, useState } from "react";
import { Droplet, Minus, Send, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  time: string;
};

const QUICK_PROMPTS = [
  "Who can receive O-?",
  "Donation eligibility",
  "Find urgent requests",
];

function getTimeLabel() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function HemoAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm Hemo Assistant. Ask me about blood donation eligibility, blood type compatibility, or how to request blood.",
      time: "",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: text, time: getTimeLabel() },
    ];

    setMessages(nextMessages);
    setInput("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map(({ role, content }) => ({
            role,
            content,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Request failed");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
          time: getTimeLabel(),
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "দুঃখিত, request পাঠানো যায়নি। আবার চেষ্টা করুন।"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* Animated Chat Popup Card */}
      <div
        aria-hidden={!isOpen}
        className={`origin-bottom-right flex w-[340px] flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-2xl transition-all duration-300 ease-out sm:w-[370px] ${isOpen
            ? "visible pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "invisible pointer-events-none translate-y-4 scale-95 opacity-0"
          }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border bg-muted/60 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#9F1239]/15 text-[#9F1239]">
              <Droplet className="h-4 w-4 fill-[#9F1239]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold leading-none text-foreground">
                Hemo Assistant
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Online
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-7 w-7 cursor-pointer text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              onClick={() => setIsOpen(false)}
              aria-label="Minimize chat"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-7 w-7 cursor-pointer text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Messages Body */}
        <div className="flex h-[340px] flex-col gap-3 overflow-y-auto bg-background p-4">
          {messages.map((message, index) =>
            message.role === "user" ? (
              <div
                key={index}
                className="max-w-[82%] self-end rounded-2xl rounded-tr-sm bg-[#9F1239] px-3.5 py-2.5 text-sm text-white"
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
                {message.time && (
                  <span className="mt-1 block text-right text-[10px] text-rose-100/80">
                    {message.time}
                  </span>
                )}
              </div>
            ) : (
              <div key={index} className="flex items-end gap-2">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#9F1239]/15 text-[#9F1239]">
                  <Droplet className="h-3.5 w-3.5 fill-[#9F1239]" />
                </div>
                <div className="max-w-[84%] rounded-2xl rounded-tl-sm border border-border bg-muted px-3.5 py-2.5 text-sm text-foreground">
                  <p className="whitespace-pre-wrap">{message.content}</p>
                  {message.time && (
                    <span className="mt-1 block text-[10px] text-muted-foreground">
                      {message.time}
                    </span>
                  )}
                </div>
              </div>
            )
          )}

          {/* Quick Suggestion Pills (only before first user message) */}
          {messages.length === 1 && (
            <div className="flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  disabled={isLoading}
                  className="cursor-pointer rounded-full border border-border bg-muted/60 px-3 py-1 text-xs text-foreground transition hover:border-[#9F1239]/60 hover:bg-[#9F1239]/10 hover:text-[#9F1239] disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {isLoading && (
            <div className="flex items-end gap-2">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#9F1239]/15 text-[#9F1239]">
                <Droplet className="h-3.5 w-3.5 fill-[#9F1239]" />
              </div>
              <div className="rounded-2xl rounded-tl-sm border border-border bg-muted px-3.5 py-2.5 text-xs text-muted-foreground">
                Thinking...
              </div>
            </div>
          )}

          {error && (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
              {error}
            </p>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-border bg-card p-3"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about blood donation..."
            className="h-9 rounded-full border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-[#9F1239]"
          />
          <Button
            type="submit"
            size="icon"
            disabled={!input.trim() || isLoading}
            className="h-9 w-9 shrink-0 cursor-pointer rounded-full bg-[#9F1239] text-white hover:bg-[#881337] disabled:opacity-50"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>

      {/* Expand-on-Hover Floating Launcher Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close Hemo AI" : "Ask HemoAI"}
        className="group flex h-12 cursor-pointer items-center justify-center rounded-full border border-rose-500/30 bg-[#9F1239] px-3.5 text-sm font-medium text-white shadow-lg shadow-rose-950/30 transition-all duration-300 ease-out hover:bg-[#881337] hover:px-5 active:scale-95"
      >
        {isOpen ? (
          <X className="h-5 w-5 shrink-0 transition-transform duration-300" />
        ) : (
          <Sparkles className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:rotate-12" />
        )}

        {!isOpen && (
          <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 ease-out group-hover:ml-2 group-hover:max-w-[110px] group-hover:opacity-100">
            Ask HemoAI
          </span>
        )}
      </button>
    </div>
  );
}
