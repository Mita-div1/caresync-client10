"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import toast, { Toaster } from "react-hot-toast";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/specialists", label: "Find Specialists" },
  { href: "/departments", label: "Clinics & Departments" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/ai-assistant", label: "AI Health Assistant" },
];

const roles = { patient: "Patient", operator: "Operator", admin: "Admin" };

const subscribe = (callback) => {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const saved = useSyncExternalStore(subscribe, () => localStorage.getItem("user"), () => null);
  const user = saved ? JSON.parse(saved) : null;

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.success("Logged out");
    setTimeout(() => window.location.assign("/"), 1000);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white text-slate-700">
      <Toaster position="top-center" />
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-teal-700">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-teal-600 text-2xl text-white">+</span>
          CareSync
        </Link>

        <button onClick={() => setOpen(!open)} className="rounded-md border px-3 py-1 lg:hidden" aria-label="Toggle menu">
          ☰
        </button>

        <div className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-6`}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium hover:text-teal-600">
              {link.label}
            </Link>
          ))}
                    <ThemeToggle />

          {user ? (
            <details className="relative">
              <summary className="flex cursor-pointer list-none items-center gap-2">
                <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-teal-600 font-bold text-white">
                  {user.image ? <img src={user.image} alt="" className="h-full w-full object-cover" /> : user.name[0]}
                </span>
                <span className="text-sm font-medium">{user.name}</span>
                <span className="rounded-full bg-teal-100 px-2 py-0.5 text-xs text-teal-800">{roles[user.role]}</span>
              </summary>
              <div className="mt-2 flex w-56 flex-col rounded-lg border bg-white p-2 text-sm shadow-lg lg:absolute lg:right-0">
                <Link href={`/dashboard/${user.role}`} className="rounded px-3 py-2 hover:bg-slate-100">Dashboard</Link>
                <Link href={`/dashboard/${user.role}`} className="rounded px-3 py-2 hover:bg-slate-100">
                  {user.role === "operator" ? "Schedule Queue" : "My Appointments"}
                </Link>
                <Link href="/profile" className="rounded px-3 py-2 hover:bg-slate-100">Profile Settings</Link>
                <button onClick={logout} className="rounded px-3 py-2 text-left text-red-600 hover:bg-red-50">Logout</button>
              </div>
            </details>
          ) : (
            <>
              <Link href="/login" className="rounded-lg border border-teal-600 px-4 py-2 text-center text-sm font-medium text-teal-700">Login</Link>
              <Link href="/register" className="rounded-lg bg-teal-600 px-4 py-2 text-center text-sm font-medium text-white">Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}