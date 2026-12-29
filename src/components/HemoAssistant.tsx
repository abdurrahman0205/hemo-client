"use client";

import { useState } from "react";
import { Droplet, Minus, Send, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const QUICK_PROMPTS = [
  "Who can receive O-?",
  "Donation eligibility",
  "Find urgent requests",
];

export default function HemoAssistant() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* Animated Chat Popup Card */}
      <div
        aria-hidden={!isOpen}
        className={`origin-bottom-right flex w-[340px] flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-2xl transition-all duration-300 ease-out sm:w-[370px] ${isOpen
            ? "visible pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "invisible pointer-events-none translate-y-4 scale-95 opacity-0"
          }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/80 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#9F1239]/20 text-[#9F1239]">
              <Droplet className="h-4 w-4 fill-[#9F1239]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold leading-none text-white">
                Hemo Assistant
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-400">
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
              className="h-7 w-7 cursor-pointer text-zinc-400 hover:bg-zinc-800 hover:text-white"
              onClick={() => setIsOpen(false)}
              aria-label="Minimize chat"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-7 w-7 cursor-pointer text-zinc-400 hover:bg-zinc-800 hover:text-white"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Messages Body (Static UI Preview) */}
        <div className="flex h-[340px] flex-col gap-3 overflow-y-auto p-4">
          {/* Bot Welcome Bubble */}
          <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-sm text-zinc-200">
            Hi! I&apos;m Hemo Assistant. Ask me about blood donation eligibility,
            blood type compatibility, or how to request blood.
          </div>

          {/* Quick Suggestion Pills */}
          <div className="flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="cursor-pointer rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-1 text-xs text-zinc-300 transition hover:border-[#9F1239]/60 hover:bg-[#9F1239]/10 hover:text-white"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Sample User Bubble */}
          <div className="self-end max-w-[82%] rounded-2xl rounded-tr-sm bg-[#9F1239] px-3.5 py-2.5 text-sm text-white">
            <p>Can O+ donate to AB+?</p>
            <span className="mt-1 block text-right text-[10px] text-rose-200/80">
              11:04 PM
            </span>
          </div>

          {/* Sample Bot Reply Bubble */}
          <div className="flex items-end gap-2">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#9F1239]/20 text-[#9F1239]">
              <Droplet className="h-3.5 w-3.5 fill-[#9F1239]" />
            </div>
            <div className="max-w-[84%] rounded-2xl rounded-tl-sm border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-sm text-zinc-200">
              <p>
                Yes! O+ can donate red blood cells to O+, A+, B+, and AB+
                recipients. AB+ individuals are universal recipients for red
                blood cells.
              </p>
              <span className="mt-1 block text-[10px] text-zinc-500">
                11:05 PM
              </span>
            </div>
          </div>
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex items-center gap-2 border-t border-zinc-800 bg-zinc-950 p-3"
        >
          <Input
            placeholder="Ask about blood donation..."
            className="h-9 rounded-full border-zinc-800 bg-zinc-900 text-sm text-white placeholder:text-zinc-500 focus-visible:ring-[#9F1239]"
          />
          <Button
            type="submit"
            size="icon"
            className="h-9 w-9 shrink-0 cursor-pointer rounded-full bg-[#9F1239] text-white hover:bg-[#881337]"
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
        className="group flex h-12 cursor-pointer items-center justify-center rounded-full border border-rose-500/30 bg-[#9F1239] px-3.5 text-sm font-medium text-white shadow-lg shadow-rose-950/50 transition-all duration-300 ease-out hover:bg-[#881337] hover:px-5 active:scale-95"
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
