

"use client";

import { useState } from "react";

const metrics = [
  { value: "10,000+", label: "Consultations" },
  { value: "98.4%", label: "Satisfaction" },
  { value: "6", label: "Departments" },
];

const feedback = [
  { name: "Demo Patient 1", text: "Booking a cardiology slot was quick and the fee was clear." },
  { name: "Demo Patient 2", text: "The online consultation saved me a long trip to the city." },
  { name: "Demo Patient 3", text: "I could easily find a child specialist for my daughter." },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = feedback[index];

  const move = (step) =>
    setIndex((index + step + feedback.length) % feedback.length);

  return (
    <section className="mx-auto max-w-4xl px-4 py-14 text-center">
      <h2 className="text-3xl font-bold">Trusted Care</h2>
      <p className="mt-2 text-xs text-slate-500">Demo data for illustration</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        {metrics.map((m) => (
          <div key={m.label} className="rounded-xl bg-teal-700 p-5 text-white">
            <p className="text-3xl font-bold">{m.value}</p>
            <p className="text-sm">{m.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-slate-200 p-8">
        <p className="text-lg">{current.text}</p>
        <p className="mt-3 font-semibold text-teal-600">{current.name}</p>

        <div className="mt-5 flex justify-center gap-3">
          <button onClick={() => move(-1)} className="rounded-lg border px-4 py-2" aria-label="Previous">←</button>
          <button onClick={() => move(1)} className="rounded-lg border px-4 py-2" aria-label="Next">→</button>
        </div>
      </div>
    </section>
  );
}