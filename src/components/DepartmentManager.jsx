
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const API = process.env.NEXT_PUBLIC_API_URL;
const field = "rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800";
const headers = () => ({ "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token")}` });

export default function DepartmentManager() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", icon: "", text: "" });

  const load = () =>
    fetch(`${API}/api/departments`)
      .then((res) => res.json())
      .then(setItems)
      .catch(() => toast.error("Could not load departments"));

  useEffect(() => {
    load();
  }, []);

  async function call(path, method, body, message) {
    try {
      const res = await fetch(`${API}/api/departments${path}`, { method, headers: headers(), body: body && JSON.stringify(body) });
      const result = await res.json();
      if (!res.ok) return toast.error(result.message);
      toast.success(message);
      load();
      return true;
    } catch {
      toast.error("Could not reach the server");
    }
  }

  async function add(e) {
    e.preventDefault();
    if (await call("", "POST", form, "Department added")) setForm({ name: "", icon: "", text: "" });
  }

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-semibold">Departments</h2>

      <form onSubmit={add} className="mt-4 grid gap-3 sm:grid-cols-4">
        <input name="name" value={form.name} onChange={change} required placeholder="Name" className={field} />
        <input name="icon" value={form.icon} onChange={change} placeholder="Icon (emoji)" className={field} />
        <input name="text" value={form.text} onChange={change} placeholder="Short description" className={field} />
        <button className="rounded-lg bg-teal-600 py-2 font-semibold text-white">Add Department</button>
      </form>

      <div className="mt-4 space-y-2">
        {items.map((d) => (
          <div key={d._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3">
            <p>
              {d.icon} <b>{d.name}</b> <span className="text-sm text-slate-500">{d.text}</span>
            </p>
            <button onClick={() => call(`/${d._id}`, "DELETE", undefined, "Department deleted")} className="rounded-lg border border-red-500 px-3 py-1 text-sm text-red-600">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}