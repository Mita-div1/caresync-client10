
"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/specialists", label: "Find Specialists" },
  { href: "/departments", label: "Clinics & Departments" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/ai-assistant", label: "AI Health Assistant" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white text-slate-700">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-teal-700">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-teal-600 text-2xl text-white">
            +
          </span>
          CareSync
        </Link>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-md border px-3 py-1 lg:hidden"
          aria-label="Toggle menu"
        >
          ☰
        </button>

        <div
          className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-6`}
        >
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium hover:text-teal-600">
              {link.label}
            </Link>
          ))}
          <Link href="/login" className="rounded-lg border border-teal-600 px-4 py-2 text-center text-sm font-medium text-teal-700">
            Login
          </Link>
          <Link href="/register" className="rounded-lg bg-teal-600 px-4 py-2 text-center text-sm font-medium text-white">
            Register
          </Link>
        </div>
      </nav>
    </header>
  );
}