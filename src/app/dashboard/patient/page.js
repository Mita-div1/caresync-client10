
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const API = process.env.NEXT_PUBLIC_API_URL;

const badge = {
  Pending: "bg-amber-100 text-amber-800",
  Confirmed: "bg-teal-100 text-teal-800",
  "In-Progress": "bg-sky-100 text-sky-800",
  Completed: "bg-green-100 text-green-800",
  Cancelled: "bg-red-100 text-red-800",
};

const auth = () => ({ Authorization: `Bearer ${localStorage.getItem("token")}` });

export default function PatientDashboard() {
  const [items, setItems] = useState(null);

  useEffect(() => {
    if (!localStorage.getItem("token")) return window.location.assign("/login");
    fetch(`${API}/api/appointments`, { headers: auth() })
      .then(async (res) => {
        if (res.status === 401) return window.location.assign("/login");
        const data = await res.json();
        if (!res.ok) throw new Error(data.message);
        setItems(data);
      })
      .catch(() => {
        toast.error("Could not load appointments");
        setItems([]);
      });
  }, []);

  async function cancel(id) {
    try {
      const res = await fetch(`${API}/api/appointments/${id}/cancel`, { method: "PATCH", headers: auth() });
      const result = await res.json();
      if (!res.ok) return toast.error(result.message);
      setItems((list) => list.map((a) => (a._id === id ? { ...a, status: "Cancelled" } : a)));
      toast.success(result.message);
    } catch {
      toast.error("Could not reach the server");
    }
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold">My Appointments</h1>

      {items === null ? (
        <p className="mt-6">Loading...</p>
      ) : items.length === 0 ? (
        <p className="mt-6">You have no appointments yet.</p>
      ) : (
        <div className="mt-6 space-y-4">
          {items.map((a) => (
            <div key={a._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-5">
              <div>
                <p className="text-lg font-semibold">{a.doctorName}</p>
                <p className="text-sm">{a.date} · {a.startTime} - {a.endTime} · {a.mode}</p>
                <p className="text-sm">Fee: ৳{a.fee} · {a.paymentStatus}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`rounded-full px-3 py-1 text-sm ${badge[a.status]}`}>{a.status}</span>
                {a.status === "Pending" && (
                  <button onClick={() => cancel(a._id)} className="rounded-lg border border-red-500 px-3 py-1 text-sm text-red-600">
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}