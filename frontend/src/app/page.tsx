"use client";

import React, { FormEvent, useMemo, useState } from "react";

type ChatApiResponse = {
  question: string;
  answer: string;
  model: string;
  timestamp: string;
};

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
  timestamp?: string;
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

export default function HomePage() {
  const [question, setQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [model, setModel] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const hasMessages = useMemo(() => messages.length > 0, [messages.length]);

  async function handleAsk(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = question.trim();
    if (!trimmed || isLoading) {
      return;
    }

    setError("");
    setIsLoading(true);
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);

    try {
      const url = `${API_BASE_URL}/api/ask?question=${encodeURIComponent(trimmed)}`;
      const response = await fetch(url, {
        method: "GET",
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        const details = await response.text();
        throw new Error(details || `Request failed with status ${response.status}`);
      }

      const data = (await response.json()) as ChatApiResponse;
      setModel(data.model || "");
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.answer || "(No answer received)", timestamp: data.timestamp },
      ]);
      setQuestion("");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to connect to backend.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="container">
      <section className="card">
        <h1>Ollama Integrated Chat Box</h1>
        <p className="subtitle">
          Backend endpoint: <code>{API_BASE_URL}/api/ask</code>
        </p>
        {model ? <p className="model">Current model: {model}</p> : null}

        <form onSubmit={handleAsk} className="askForm">
          <input
            type="text"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ask a question..."
            disabled={isLoading}
          />
          <button type="submit" disabled={isLoading || !question.trim()}>
            {isLoading ? "Asking..." : "Ask"}
          </button>
        </form>

        {error ? <p className="error">Error: {error}</p> : null}

        <div className="messages">
          {!hasMessages ? <p className="empty">No messages yet. Ask your first question.</p> : null}
          {messages.map((message, index) => (
            <article key={`${message.role}-${index}`} className={`message ${message.role}`}>
              <strong>{message.role === "user" ? "You" : "Assistant"}:</strong>
              <p className={message.role === "assistant" ? "answerText" : ""}>{message.text}</p>
              {message.timestamp ? <span>{new Date(message.timestamp).toLocaleString()}</span> : null}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
