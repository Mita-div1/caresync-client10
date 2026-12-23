
"use client";

import Link from "next/link";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import GoogleButton from "@/components/GoogleButton";

const field = "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));

    if (!/^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(data.password)) {
      return toast.error("Password needs 6+ characters with uppercase and lowercase letters");
    }

    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok) return toast.error(result.message);

      localStorage.setItem("token", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));
      toast.success("Account created!");
      setTimeout(() => window.location.assign("/"), 1000);
    } catch {
      toast.error("Could not reach the server");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-md px-4 py-12">
     
      <h1 className="text-center text-3xl font-bold">Create Account</h1>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <input name="name" required placeholder="Full name" className={field} />
        <input name="email" type="email" required placeholder="Email" className={field} />
        <input name="password" type="password" required placeholder="Password" className={field} />
        <select name="role" className={field}>
          <option value="patient">Patient</option>
          <option value="operator">Doctor / Operator</option>
        </select>
        <input name="image" type="url" placeholder="Profile image URL (optional)" className={field} />
        <button disabled={loading} className="w-full rounded-lg bg-teal-600 py-3 font-semibold text-white disabled:opacity-60">
          {loading ? "Please wait..." : "Register"}
        </button>
      </form>
            <GoogleButton />

      <p className="mt-4 text-center text-sm">
        Already have an account? <Link href="/login" className="text-teal-600">Login</Link>
      </p>
    </section>
  );
}