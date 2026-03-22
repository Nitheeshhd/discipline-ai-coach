"use client";

import { useState, useRef, useEffect } from "react";

export default function Home() {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input) return;

    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      body: JSON.stringify({ messages: newMessages }),
    });

    const data = await res.json();

    setMessages([...newMessages, { role: "assistant", content: data.reply }]);
    setLoading(false);
  };

  return (
    <div className="h-screen bg-black text-white flex flex-col">

      {/* 🔥 HEADER */}
      <div className="p-4 border-b border-gray-800 flex items-center gap-3">
        <div className="w-9 h-9 bg-purple-600 rounded-full flex items-center justify-center text-lg">
          💪
        </div>
        <div>
          <p className="font-semibold text-sm">Discipline Coach</p>
          <p className="text-xs text-green-400">Online • Ready</p>
        </div>
      </div>

      {/* 💬 CHAT AREA */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">

        {messages.length === 0 && (
          <p className="text-gray-500 text-sm text-center mt-10">
            You either control your mind… or it controls you. Start typing.
          </p>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`max-w-[70%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
              msg.role === "user"
                ? "bg-green-600 ml-auto text-white"
                : "bg-gray-800 text-gray-200 border border-gray-700"
            }`}
          >
            {msg.content}
          </div>
        ))}

        {loading && (
          <p className="text-purple-400 text-sm italic">
            Thinking... No excuses loading.
          </p>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* 🧠 INPUT AREA */}
      <div className="p-4 border-t border-gray-800 flex gap-2 bg-black">
        <input
          className="flex-1 px-4 py-2 rounded-full bg-gray-900 border border-gray-700 text-sm outline-none focus:border-purple-500"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Name your weakness..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          className="px-5 py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-sm disabled:opacity-50"
          disabled={loading}
        >
          Send
        </button>
      </div>
    </div>
  );
}