
"use client";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";

export default function AiAssistantPage() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  async function send(e) {
    e.preventDefault();
    const message = text.trim();
    if (!message) return;

    setMessages((list) => [...list, { from: "you", text: message }]);
    setText("");
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/ai`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = await res.json();
      if (!res.ok) return toast.error(data.message);
      setMessages((list) => [...list, { from: "ai", text: data.reply, department: data.department, doctors: data.doctors }]);
    } catch {
      toast.error("Could not reach the server");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">AI Health Assistant</h1>
      <p className="mt-2 rounded-lg bg-amber-100 p-3 text-sm text-amber-900">
        This assistant gives general guidance only and does not replace a doctor. In an emergency, go to a hospital.
      </p>

      <div className="mt-6 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={m.from === "you" ? "ml-auto max-w-[80%] rounded-xl bg-teal-600 p-3 text-white" : "max-w-[90%] rounded-xl bg-slate-100 p-3 text-slate-800"}>
            <p className="whitespace-pre-wrap">{m.text}</p>
            {m.department && <p className="mt-2 font-semibold">Recommended department: {m.department}</p>}
            {m.doctors?.map((d) => (
              <Link key={d._id} href={`/book/${d._id}`} className="mt-2 block rounded-lg border border-teal-600 bg-white px-3 py-2 text-teal-700">
                {d.name} · {d.city} · ৳{d.fee} (Book)
              </Link>
            ))}
          </div>
        ))}
        {loading && <p className="text-slate-500">Thinking...</p>}
      </div>

      <form onSubmit={send} className="mt-6 flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={1000}
          placeholder="Describe your symptoms..."
          className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800"
        />
        <button disabled={loading} className="rounded-lg bg-teal-600 px-6 font-semibold text-white disabled:opacity-60">Send</button>
      </form>
    </section>
  );
}