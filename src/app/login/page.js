
"use client";

import Link from "next/link";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import GoogleButton from "@/components/GoogleButton";

const field = "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));

    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok) return toast.error(result.message);

      localStorage.setItem("token", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));
      toast.success("Login successful!");
      setTimeout(() => window.location.assign("/"), 1000);
    } catch {
      toast.error("Could not reach the server");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-md px-4 py-12">
      
      <h1 className="text-center text-3xl font-bold">Login</h1>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <input name="email" type="email" required placeholder="Email" className={field} />
        <input name="password" type="password" required placeholder="Password" className={field} />
        <button disabled={loading} className="w-full rounded-lg bg-teal-600 py-3 font-semibold text-white disabled:opacity-60">
          {loading ? "Please wait..." : "Login"}
        </button>
      </form>
            <GoogleButton />

      <p className="mt-4 text-center text-sm">
        New here? <Link href="/register" className="text-teal-600">Create an account</Link>
      </p>
    </section>
  );
}