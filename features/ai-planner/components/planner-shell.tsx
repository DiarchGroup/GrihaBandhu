"use client";

import { useMutation } from "@tanstack/react-query";
import { Bot, RefreshCw, Send, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Message = {
  id: string;
  sender: "user" | "bot";
  type: "text" | "rooms";
  text?: string;
  rooms?: Array<{ name: string; size: string }>;
  extraInfo?: string;
};

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error ?? "Request failed");
  }
  return response.json();
}

export function PlannerShell() {
  const [bhk, setBhk] = useState("3 BHK");
  const [kitchen, setKitchen] = useState("Modular - open");
  const [specials, setSpecials] = useState<string[]>(["Pooja room", "Home office", "Gym"]);
  const [features, setFeatures] = useState<string[]>(["Solar panels", "EV charging"]);
  const [vastu, setVastu] = useState("Yes - full Vastu");
  const [plotSize, setPlotSize] = useState("");
  const [budget, setBudget] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      sender: "bot",
      type: "text",
      text: "Hello! I'm your Grihabandhu AI planner. Select your preferences on the left and hit Generate AI home plan. I'll create a custom home concept for your plot.",
    },
  ]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const generateMutation = useMutation({
    mutationFn: () =>
      postJson<{
        sessionId: string;
        result: {
          summary: string;
          rooms: Array<{ name: string; size: string }>;
          extraInfo: string;
          estimatedCost: string;
          vastuScore: string;
          nextStep: string;
        };
      }>("/api/ai-planner/generate", { bhk, kitchen, specials, features, vastu, plotSize, budget }),
    onSuccess: ({ sessionId: nextSessionId, result }) => {
      setSessionId(nextSessionId);
      setMessages((prev) => [
        ...prev,
        { id: `gen-summary-${Date.now()}`, sender: "bot", type: "text", text: result.summary },
        {
          id: `gen-rooms-${Date.now()}`,
          sender: "bot",
          type: "rooms",
          rooms: result.rooms,
          extraInfo: `${result.extraInfo} Estimated cost: ${result.estimatedCost}. Vastu score: ${result.vastuScore}. ${result.nextStep}`,
        },
      ]);
    },
    onError: (error) => {
      setMessages((prev) => [
        ...prev,
        {
          id: `gen-error-${Date.now()}`,
          sender: "bot",
          type: "text",
          text: error instanceof Error ? error.message : "AI planner failed. Please try again.",
        },
      ]);
    },
  });

  const chatMutation = useMutation({
    mutationFn: (message: string) => postJson<{ sessionId: string; reply: string }>("/api/ai-planner/chat", { sessionId, message }),
    onSuccess: ({ sessionId: nextSessionId, reply }) => {
      setSessionId(nextSessionId);
      setMessages((prev) => [...prev, { id: `bot-reply-${Date.now()}`, sender: "bot", type: "text", text: reply }]);
    },
    onError: (error) => {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-error-${Date.now()}`,
          sender: "bot",
          type: "text",
          text: error instanceof Error ? error.message : "AI chat failed. Please try again.",
        },
      ]);
    },
  });

  const isThinking = generateMutation.isPending || chatMutation.isPending;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  const toggleSpecial = (room: string) => {
    setSpecials((prev) => (prev.includes(room) ? prev.filter((r) => r !== room) : [...prev, room]));
  };

  const toggleFeature = (feat: string) => {
    setFeatures((prev) => (prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]));
  };

  const handleSendChat = () => {
    const text = chatInput.trim();
    if (!text || isThinking) return;
    setMessages((prev) => [...prev, { id: `user-${Date.now()}`, sender: "user", type: "text", text }]);
    setChatInput("");
    chatMutation.mutate(text);
  };

  return (
    <section className="grid gap-4 text-[#1a1a1a] sm:gap-5 lg:grid-cols-[1fr_0.9fr]">
      <div className="space-y-5 rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5">
        <div className="flex items-center justify-between border-b border-[#f0f4f8] pb-3">
          <h2 className="text-sm font-semibold">Tell us about your home</h2>
          <span className="rounded-full bg-[#eff6ff] px-2.5 py-0.5 text-xs font-semibold text-[#1d4ed8]">Step 1 of 2</span>
        </div>

        <OptionGroup label="How many bedrooms?" options={["2 BHK", "3 BHK", "4 BHK", "5 BHK+"]} value={bhk} onChange={setBhk} />
        <OptionGroup label="Kitchen preference" options={["Modular - open", "Traditional", "Semi-open"]} value={kitchen} onChange={setKitchen} />
        <MultiOptionGroup label="Special rooms needed" options={["Pooja room", "Study room", "Home office", "Guest room", "Servant quarter", "Gym", "Home theatre", "Kids play zone"]} selected={specials} onToggle={toggleSpecial} />
        <MultiOptionGroup label="Future-ready features" options={["Solar panels", "EV charging", "Rainwater harvesting", "Smart home / IoT", "Swimming pool", "Terrace garden"]} selected={features} onToggle={toggleFeature} />
        <OptionGroup label="Vastu Shastra compliance" options={["Yes - full Vastu", "Partial - main entrance only", "No"]} value={vastu} onChange={setVastu} />

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-xs font-semibold text-[#718096]">
            Plot size (sqft)
            <input
              className="mt-2 h-11 w-full rounded-lg border border-[#e2e8f0] px-3 outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10 text-sm font-medium text-[#1a1a1a]"
              onChange={(e) => setPlotSize(e.target.value)}
              placeholder="e.g. 1800"
              type="number"
              value={plotSize}
            />
          </label>

          <label className="block text-xs font-semibold text-[#718096]">
            Approximate budget (INR)
            <input
              className="mt-2 h-11 w-full rounded-lg border border-[#e2e8f0] px-3 outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10 text-sm font-medium text-[#1a1a1a]"
              onChange={(e) => setBudget(e.target.value)}
              placeholder="e.g. 70,00,000"
              type="text"
              value={budget}
            />
          </label>
        </div>

        <button
          className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#1d9e75] hover:bg-[#0f6e56] text-white h-12 text-sm font-semibold transition-colors cursor-pointer border-none shadow-sm disabled:cursor-not-allowed disabled:opacity-70"
          disabled={isThinking}
          onClick={() => generateMutation.mutate()}
          type="button"
        >
          <Sparkles className="size-4" />
          Generate AI home plan
        </button>
      </div>

      <aside className="flex h-[70vh] max-h-[620px] min-h-[440px] flex-col justify-between rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5 lg:h-[560px] lg:max-h-none lg:min-h-0">
        <div className="flex items-center justify-between border-b border-[#f0f4f8] pb-3 mb-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#0f6e56]">
            <Bot className="size-4" />
            AI design assistant
          </div>
          <span className="rounded-full bg-[#e1f5ee] px-2 py-0.5 text-[10px] font-semibold text-[#0f6e56] uppercase tracking-wide">Live</span>
        </div>

        <div className="flex-1 overflow-y-auto pr-1 space-y-3.5 text-[13px] leading-relaxed">
          {messages.map((msg) => (
            <div key={msg.id} className="flex flex-col">
              {msg.type === "rooms" && msg.rooms ? (
                <div className="rounded-xl border border-[#5dcaa5] bg-white p-4 my-2 shadow-sm max-w-[90%] self-start">
                  <div className="font-semibold text-[#0f6e56] text-xs mb-2">Suggested layout</div>
                  <div className="grid grid-cols-2 gap-2 mt-1.5">
                    {msg.rooms.map((rm) => (
                      <div key={rm.name} className="rounded-lg bg-[#e1f5ee] border border-[#9fe1cb] p-2.5">
                        <div className="font-bold text-[#0f6e56] text-[11px] leading-tight">{rm.name}</div>
                        <div className="text-[10px] text-[#085041] mt-0.5 leading-none">{rm.size}</div>
                      </div>
                    ))}
                  </div>
                  {msg.extraInfo && <div className="text-[11px] text-[#0f6e56] mt-3 font-semibold border-t border-[#9fe1cb]/40 pt-2">{msg.extraInfo}</div>}
                </div>
              ) : (
                <div
                  className={`rounded-xl px-4 py-3 max-w-[88%] ${
                    msg.sender === "bot" ? "bg-[#e1f5ee] text-[#085041] rounded-bl-none self-start" : "bg-[#1d9e75] text-white rounded-br-none self-end ml-auto"
                  }`}
                >
                  {msg.text}
                </div>
              )}
            </div>
          ))}

          {isThinking && (
            <div className="flex flex-col self-start">
              <div className="rounded-xl bg-[#e1f5ee] text-[#085041] rounded-bl-none px-4 py-3 text-xs font-semibold flex items-center gap-2 max-w-[88%] animate-pulse">
                <RefreshCw className="size-3.5 animate-spin" />
                Analyzing selections and drafting layouts...
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        <div className="mt-4 pt-3 border-t border-[#f0f4f8]">
          <div className="flex gap-2">
            <input
              className="flex-1 h-11 rounded-lg border border-[#e2e8f0] px-3 outline-none focus:border-[#1d9e75] focus:ring-4 focus:ring-[#1d9e75]/10 text-sm font-medium text-[#1a1a1a]"
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSendChat();
              }}
              placeholder="Ask anything - room sizes, Vastu, budget tips..."
              type="text"
              value={chatInput}
            />
            <button
              className="grid size-11 place-items-center rounded-lg bg-[#1d9e75] hover:bg-[#0f6e56] text-white transition-colors cursor-pointer border-none shrink-0 disabled:cursor-not-allowed disabled:opacity-70"
              disabled={isThinking}
              onClick={handleSendChat}
              type="button"
            >
              <Send className="size-4" />
            </button>
          </div>
          <p className="text-[10px] text-muted-foreground text-center mt-2 leading-none">AI advice is preliminary. Final design is done by our registered architect team.</p>
        </div>
      </aside>
    </section>
  );
}

function OptionGroup({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (value: string) => void }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-[#718096] mb-2">{label}</label>
      <div className="flex flex-wrap gap-1.5">
        {options.map((item) => (
          <button
            key={item}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-all ${
              value === item ? "border-[#1d9e75] bg-[#e1f5ee] text-[#0f6e56]" : "border-border bg-white text-muted-foreground hover:border-[#5dcaa5] hover:text-[#0f6e56]"
            }`}
            onClick={() => onChange(item)}
            type="button"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

function MultiOptionGroup({ label, options, selected, onToggle }: { label: string; options: string[]; selected: string[]; onToggle: (value: string) => void }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-[#718096] mb-2">{label}</label>
      <div className="flex flex-wrap gap-1.5">
        {options.map((item) => (
          <button
            key={item}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-all ${
              selected.includes(item) ? "border-[#1d9e75] bg-[#e1f5ee] text-[#0f6e56]" : "border-border bg-white text-muted-foreground hover:border-[#5dcaa5] hover:text-[#0f6e56]"
            }`}
            onClick={() => onToggle(item)}
            type="button"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
