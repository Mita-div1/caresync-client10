
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const API = process.env.NEXT_PUBLIC_API_URL;
const next = { Pending: "In-Progress", Confirmed: "In-Progress", "In-Progress": "Completed" };
const label = { "In-Progress": "Start Consultation", Completed: "Mark Completed" };

async function call(path, method = "GET", body) {
  const res = await fetch(`${API}/api/appointments${path}`, {
    method,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token")}` },
    body: body && JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}

function download(a) {
  const text = [
    "CareSync Consultation Notes",
    `Doctor: ${a.doctorName}`,
    `Patient: ${a.patientEmail}`,
    `Date: ${a.date} ${a.startTime}`,
    `Symptoms: ${a.symptoms || "-"}`,
    `Prescription: ${a.prescription || "-"}`,
    `Notes: ${a.notes || "-"}`,
  ].join("\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
  link.download = `consultation-${a.date}.txt`;
  link.click();
  URL.revokeObjectURL(link.href);
}

export default function PatientQueue() {
  const [items, setItems] = useState([]);
  const [drafts, setDrafts] = useState({});

  const load = () => call("").then(setItems).catch((e) => toast.error(e.message));

  useEffect(() => {
    load();
  }, []);

  const draft = (a) => drafts[a._id] ?? { prescription: a.prescription || "", notes: a.notes || "" };
  const edit = (a, key, value) => setDrafts({ ...drafts, [a._id]: { ...draft(a), [key]: value } });

  async function move(a) {
    try {
      await call(`/${a._id}/status`, "PATCH", { status: next[a.status] });
      toast.success("Status updated");
      load();
    } catch (e) {
      toast.error(e.message);
    }
  }

  async function save(a) {
    try {
      await call(`/${a._id}/prescription`, "PUT", draft(a));
      toast.success("Prescription saved");
      load();
    } catch (e) {
      toast.error(e.message);
    }
  }

  const queue = items.filter((a) => a.status !== "Cancelled");

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-semibold">My Patients Queue</h2>
      {queue.length === 0 && <p className="mt-3 text-slate-500">No patients yet.</p>}
      <div className="mt-4 space-y-4">
        {queue.map((a) => (
          <div key={a._id} className="rounded-xl border border-slate-200 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold">{a.patientEmail}</p>
                <p className="text-sm">{a.date} · {a.startTime} - {a.endTime} · {a.mode}</p>
                <p className="text-sm">Symptoms: {a.symptoms || "Not provided"}</p>
                {a.rating && <p className="text-sm">Patient rating: {a.rating}/5</p>}
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-800">{a.status}</span>
                {next[a.status] && (
                  <button onClick={() => move(a)} className="rounded-lg bg-teal-600 px-3 py-1 text-sm text-white">
                    {label[next[a.status]]}
                  </button>
                )}
              </div>
            </div>

            {["In-Progress", "Completed"].includes(a.status) && (
              <div className="mt-4 space-y-2">
                <textarea value={draft(a).prescription} onChange={(e) => edit(a, "prescription", e.target.value)} rows={3} placeholder="Digital prescription" className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-800" />
                <textarea value={draft(a).notes} onChange={(e) => edit(a, "notes", e.target.value)} rows={2} placeholder="Consultation notes" className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-800" />
                <div className="flex gap-2">
                  <button onClick={() => save(a)} className="rounded-lg border px-3 py-1 text-sm">Save Prescription</button>
                  {a.prescription && <button onClick={() => download(a)} className="rounded-lg border px-3 py-1 text-sm">Download Notes</button>}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}