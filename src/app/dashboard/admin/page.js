
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import DepartmentManager from "@/components/DepartmentManager";

const API = process.env.NEXT_PUBLIC_API_URL;

async function call(path, method = "GET", body) {
  const res = await fetch(`${API}/api/admin${path}`, {
    method,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token")}` },
    body: body && JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}

export default function AdminDashboard() {
  const [overview, setOverview] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);

  const load = () =>
    Promise.all([call("/overview"), call("/doctors"), call("/users"), call("/transactions")])
      .then(([o, d, u, t]) => {
        setOverview(o);
        setDoctors(d);
        setUsers(u);
        setTransactions(t);
      })
      .catch((e) => toast.error(e.message));

  useEffect(() => {
    if (!localStorage.getItem("token")) return window.location.assign("/login");
    load();
  }, []);

  async function act(id, action) {
    try {
      await call(`/doctors/${id}`, "PATCH", { action });
      toast.success("Doctor updated");
      load();
    } catch (e) {
      toast.error(e.message);
    }
  }

  async function changeRole(id, role) {
    try {
      await call(`/users/${id}/role`, "PATCH", { role });
      toast.success("Role updated");
      load();
    } catch (e) {
      toast.error(e.message);
    }
  }

  const button = "rounded-lg border px-3 py-1 text-sm";

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      {overview && (
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            ["Platform Revenue", `৳${overview.revenue}`],
            ["Total Users", overview.users],
            ["Active Appointments", overview.activeAppointments],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-teal-700 p-5 text-white">
              <p className="text-sm">{label}</p>
              <p className="text-2xl font-bold">{value}</p>
            </div>
          ))}
          <div className="rounded-xl border p-5 sm:col-span-3">
            <p className="font-semibold">Top Specialties</p>
            {overview.topSpecialties.length === 0 && <p className="text-sm text-slate-500">No bookings yet.</p>}
            {overview.topSpecialties.map((s) => (
              <p key={s.department} className="text-sm">{s.department}: {s.appointments} appointments</p>
            ))}
          </div>
        </div>
      )}

      <h2 className="mt-10 text-2xl font-semibold">Doctors</h2>
      <div className="mt-4 space-y-3">
        {doctors.map((d) => (
          <div key={d._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4">
            <div>
              <p className="font-semibold">
                {d.name} {d.verified && <span className="rounded-full bg-teal-100 px-2 text-xs text-teal-800">Verified</span>}
                {d.suspended && <span className="ml-1 rounded-full bg-red-100 px-2 text-xs text-red-800">Suspended</span>}
              </p>
              <p className="text-sm">{d.department} · {d.city || "No city"} · ৳{d.fee}</p>
              {d.licenseUrl ? (
                <a href={d.licenseUrl} target="_blank" rel="noreferrer" className="text-sm text-teal-600">View license</a>
              ) : (
                <p className="text-sm text-slate-500">No license submitted</p>
              )}
            </div>
            <div className="flex gap-2">
              {!d.verified && !d.suspended && <button onClick={() => act(d._id, "approve")} className={button}>Approve</button>}
              {!d.verified && !d.suspended && <button onClick={() => act(d._id, "reject")} className={`${button} text-red-600`}>Reject</button>}
              {d.verified && <button onClick={() => act(d._id, "suspend")} className={`${button} text-red-600`}>Suspend</button>}
              {d.suspended && <button onClick={() => act(d._id, "reactivate")} className={button}>Reactivate</button>}
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-10 text-2xl font-semibold">Users</h2>
      <div className="mt-4 space-y-2">
        {users.map((u) => (
          <div key={u._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3">
            <p>{u.name} · {u.email}</p>
            <select value={u.role} onChange={(e) => changeRole(u._id, e.target.value)} className="rounded-lg border bg-white px-2 py-1 text-slate-800">
              <option value="patient">patient</option>
              <option value="operator">operator</option>
              <option value="admin">admin</option>
            </select>
          </div>
        ))}
      </div>
            <DepartmentManager />

      <h2 className="mt-10 text-2xl font-semibold">Transaction Audit</h2>
      <div className="mt-4 space-y-2">
        {transactions.length === 0 && <p className="text-slate-500">No transactions yet.</p>}
        {transactions.map((t) => (
          <p key={t._id} className="rounded-xl border p-3 text-sm">
            {t.date} · {t.doctorName} · {t.patientEmail} · ৳{t.fee} · {t.paymentStatus} · {t.status}
          </p>
        ))}
      </div>
    </section>
  );
}