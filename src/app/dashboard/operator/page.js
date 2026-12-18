
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Earnings from "@/components/Earnings";
import PatientQueue from "@/components/PatientQueue";

const API = process.env.NEXT_PUBLIC_API_URL;
const empty = { date: "", startTime: "", endTime: "", fee: "", mode: "Online" };
const field = "rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800";

async function call(path, method = "GET", body) {
  const res = await fetch(`${API}/api/slots${path}`, {
    method,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token")}` },
    body: body && JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}

export default function OperatorDashboard() {
  const [slots, setSlots] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState("");

  const load = () => call("/mine").then(setSlots).catch((e) => toast.error(e.message));

  useEffect(() => {
    if (!localStorage.getItem("token")) return window.location.assign("/login");
    load();
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const reset = () => {
    setForm(empty);
    setEditId("");
  };

  async function save(e) {
    e.preventDefault();
    try {
      await call(editId ? `/${editId}` : "", editId ? "PUT" : "POST", form);
      toast.success(editId ? "Slot updated" : "Slot added");
      reset();
      load();
    } catch (error) {
      toast.error(error.message);
    }
  }

  async function remove(id) {
    try {
      await call(`/${id}`, "DELETE");
      toast.success("Slot deleted");
      load();
    } catch (error) {
      toast.error(error.message);
    }
  }

  function edit(slot) {
    const { _id, date, startTime, endTime, fee, mode } = slot;
    setEditId(_id);
    setForm({ date, startTime, endTime, fee, mode });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold">Manage Schedule</h1>
      <Earnings />

      <form onSubmit={save} className="mt-6 grid gap-3 sm:grid-cols-3">
        <input type="date" name="date" value={form.date} onChange={change} required className={field} />
        <input type="time" name="startTime" value={form.startTime} onChange={change} required className={field} />
        <input type="time" name="endTime" value={form.endTime} onChange={change} required className={field} />
        <input type="number" name="fee" min="1" placeholder="Fee" value={form.fee} onChange={change} required className={field} />
        <select name="mode" value={form.mode} onChange={change} className={field}>
          <option>Online</option>
          <option>In-Person</option>
        </select>
        <button className="rounded-lg bg-teal-600 py-2 font-semibold text-white">
          {editId ? "Update Slot" : "Add Slot"}
        </button>
        {editId && (
          <button type="button" onClick={reset} className="rounded-lg border py-2">Cancel Edit</button>
        )}
      </form>

      <div className="mt-8 space-y-3">
        {slots.map((slot) => (
          <div key={slot._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4">
            <p>{slot.date} · {slot.startTime} - {slot.endTime} · {slot.mode} · ৳{slot.fee}</p>
            <div className="flex gap-2">
              <button onClick={() => edit(slot)} className="rounded-lg border px-3 py-1">Edit</button>
              <button onClick={() => remove(slot._id)} className="rounded-lg border border-red-500 px-3 py-1 text-red-600">Delete</button>
            </div>
          </div>
        ))}
      </div>
            <PatientQueue />
    </section>
  );
}