
"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function BookPage() {
  const { id } = useParams();
  const [slots, setSlots] = useState(null);
  const [symptoms, setSymptoms] = useState("");
  const [busy, setBusy] = useState("");

  useEffect(() => {
    fetch(`${API}/api/slots?doctorId=${id}`)
      .then((res) => res.json())
      .then(setSlots)
      .catch(() => setSlots([]));
  }, [id]);

  async function book(slotId) {
    const token = localStorage.getItem("token");
    if (!token) return toast.error("Please login as a patient first");

    setBusy(slotId);
    try {
      const res = await fetch(`${API}/api/appointments`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ slotId, symptoms }),
      });
      const result = await res.json();
      if (!res.ok) return toast.error(result.message);
      toast.success("Appointment booked (Pending payment)");
    } catch {
      toast.error("Could not reach the server");
    } finally {
      setBusy("");
    }
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold">Book Appointment</h1>
      {slots?.[0] && <p className="mt-2 text-lg text-teal-600">{slots[0].doctorName}</p>}

      <textarea
        value={symptoms}
        onChange={(e) => setSymptoms(e.target.value)}
        placeholder="Describe your symptoms (optional)"
        rows={3}
        className="mt-6 w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-800"
      />

      {slots === null ? (
        <p className="mt-6">Loading slots...</p>
      ) : slots.length === 0 ? (
        <p className="mt-6">No slots available.</p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {slots.map((slot) => (
            <div key={slot._id} className="rounded-xl border border-slate-200 p-4">
              <p className="font-semibold">{slot.date}</p>
              <p className="text-sm">{slot.startTime} - {slot.endTime} · {slot.mode}</p>
              <p className="text-sm">Fee: ৳{slot.fee}</p>
              <button
                onClick={() => book(slot._id)}
                disabled={busy === slot._id}
                className="mt-3 w-full rounded-lg bg-teal-600 py-2 text-white disabled:opacity-60"
              >
                {busy === slot._id ? "Booking..." : "Book"}
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}