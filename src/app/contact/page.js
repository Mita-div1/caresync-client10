
"use client";

import { useState } from "react";
import toast from "react-hot-toast";

const field = "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await res.json();
      if (!res.ok) return toast.error(result.message);
      toast.success(result.message);
      form.reset();
    } catch {
      toast.error("Could not reach the server");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-center text-3xl font-bold">Contact Us</h1>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" required placeholder="Name" className={field} />
          <input name="email" type="email" required placeholder="Email" className={field} />
          <input name="subject" required placeholder="Subject" className={field} />
          <textarea name="message" required rows={5} placeholder="Message" className={field} />
          <button disabled={loading} className="w-full rounded-lg bg-teal-600 py-3 font-semibold text-white disabled:opacity-60">
            {loading ? "Sending..." : "Submit Ticket"}
          </button>
        </form>

        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 p-5">
            <h2 className="font-semibold text-teal-600">Support Hotline (demo)</h2>
            <p>support@caresync.test · Saturday to Thursday, 9 AM to 6 PM</p>
          </div>
          <div className="rounded-xl border border-red-300 p-5">
            <h2 className="font-semibold text-red-600">Emergency</h2>
            <p>National Emergency: 999 · Health Helpline: 16263</p>
          </div>
          <iframe
            title="CareSync location"
            src="https://www.google.com/maps?q=Gopalganj,Bangladesh&output=embed"
            className="h-64 w-full rounded-xl border-0"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}