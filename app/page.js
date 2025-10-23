"use client";
import { useState, useRef, useEffect } from "react";

export default function Home() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hey there! 👋 I'm your offline AI chatbot." },
  ]);
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Simple pseudo-AI response logic (no API calls)
  const getBotReply = (msg) => {
    const text = msg.toLowerCase();
    if (text.includes("hi") || text.includes("hello"))
      return "Hey! How are you doing today?";
    if (text.includes("good") || text.includes("fine"))
      return "That’s awesome 😄 Keep it up!";
    if (text.includes("bad") || text.includes("sad"))
      return "Oh no 😢 I hope things get better soon!";
    if (text.includes("joke"))
      return "Why don’t programmers like nature? Too many bugs. 🐛";
    if (text.includes("love"))
      return "Aww ❤️ that’s sweet of you!";
    if (text.includes("bye"))
      return "Goodbye 👋 Take care!";
    return "Hmm... interesting 🤔 Tell me more!";
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      const botReply = { sender: "bot", text: getBotReply(input) };
      setMessages((prev) => [...prev, botReply]);
    }, 600);
  };

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-black to-gray-900 text-white p-4"
    >
      <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-2xl p-4 flex flex-col">
        <h1 className="text-2xl font-bold text-center mb-3">🤖 Local AI Chat</h1>

        <div
          className="flex-1 overflow-y-auto mb-3 p-3 rounded-lg bg-gray-900 border border-gray-700"
          style={{ height: "400px" }}
        >
          {messages.map((m, i) => (
            <div
              key={i}
              className={`my-2 flex ${
                m.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-3 py-2 rounded-xl max-w-[80%] ${
                  m.sender === "user"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-700 text-gray-100"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <div className="flex">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Type something..."
            className="flex-1 px-3 py-2 rounded-l-lg bg-gray-700 text-white focus:outline-none"
          />
          <button
            onClick={sendMessage}
            className="px-4 bg-blue-600 hover:bg-blue-700 rounded-r-lg"
          >
            Send
          </button>
        </div>
      </div>
    </main>
  );
}
