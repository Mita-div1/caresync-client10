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

const auth = () => ({ "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token")}` });

function receipt(a) {
  const text = [
    "CareSync Payment Receipt",
    `Doctor: ${a.doctorName}`,
    `Date: ${a.date} ${a.startTime} - ${a.endTime}`,
    `Mode: ${a.mode}`,
    `Fee: BDT ${a.fee}`,
    `Payment: ${a.paymentStatus}`,
    `Reference: ${a._id}`,
  ].join("\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
  link.download = `receipt-${a.date}.txt`;
  link.click();
  URL.revokeObjectURL(link.href);
}

export default function PatientDashboard() {
  const [items, setItems] = useState(null);

  const load = () =>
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

  useEffect(() => {
    if (!localStorage.getItem("token")) return window.location.assign("/login");
    load();
  }, []);

  async function call(path, method, body, message) {
    try {
      const res = await fetch(`${API}/api/appointments/${path}`, { method, headers: auth(), body: body && JSON.stringify(body) });
      const result = await res.json();
      if (!res.ok) return toast.error(result.message);
      toast.success(message || result.message);
      load();
    } catch {
      toast.error("Could not reach the server");
    }
  }

  const paid = (items || []).filter((a) => a.paymentStatus === "Paid");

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
            <div key={a._id} className="rounded-xl border border-slate-200 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold">{a.doctorName}</p>
                  <p className="text-sm">{a.date} · {a.startTime} - {a.endTime} · {a.mode}</p>
                  <p className="text-sm">Fee: ৳{a.fee} · {a.paymentStatus}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`rounded-full px-3 py-1 text-sm ${badge[a.status]}`}>{a.status}</span>
                  {a.status === "Pending" && (
                    <button onClick={() => call(`${a._id}/cancel`, "PATCH")} className="rounded-lg border border-red-500 px-3 py-1 text-sm text-red-600">
                      Cancel
                    </button>
                  )}
                </div>
              </div>

              {a.status === "Completed" && (
                <div className="mt-4 border-t pt-3 text-sm">
                  {a.prescription && <p><b>Prescription:</b> {a.prescription}</p>}
                  {a.notes && <p><b>Doctor notes:</b> {a.notes}</p>}
                  {a.rating ? (
                    <p className="mt-2">Your rating: {"★".repeat(a.rating)}{"☆".repeat(5 - a.rating)}</p>
                  ) : (
                    <div className="mt-2 flex items-center gap-1">
                      <span>Rate this visit:</span>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button key={n} onClick={() => call(`${a._id}/rate`, "PATCH", { rating: n })} className="text-xl text-amber-500" aria-label={`${n} stars`}>
                          ★
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <h2 className="mt-10 text-2xl font-semibold">Payment History</h2>
      {paid.length === 0 ? (
        <p className="mt-3 text-slate-500">No payments yet.</p>
      ) : (
        <div className="mt-4 space-y-2">
          {paid.map((a) => (
            <div key={a._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3 text-sm">
              <p>{a.date} · {a.doctorName} · ৳{a.fee}</p>
              <button onClick={() => receipt(a)} className="rounded-lg border px-3 py-1">Download Receipt</button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}