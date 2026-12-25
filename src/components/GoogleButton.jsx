
"use client";

import { useEffect, useRef } from "react";
import toast from "react-hot-toast";

const API = process.env.NEXT_PUBLIC_API_URL;
const CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

export default function GoogleButton() {
  const box = useRef(null);

  useEffect(() => {
    if (!CLIENT_ID) return;
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.onload = () => {
      window.google.accounts.id.initialize({
        client_id: CLIENT_ID,
        callback: async ({ credential }) => {
          try {
            const res = await fetch(`${API}/api/auth/google`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ credential }),
            });
            const result = await res.json();
            if (!res.ok) return toast.error(result.message);
            localStorage.setItem("token", result.token);
            localStorage.setItem("user", JSON.stringify(result.user));
            toast.success("Login successful!");
            setTimeout(() => window.location.assign("/"), 1000);
          } catch {
            toast.error("Could not reach the server");
          }
        },
      });
      window.google.accounts.id.renderButton(box.current, { theme: "outline", size: "large", width: 320 });
    };
    document.body.appendChild(script);
    return () => script.remove();
  }, []);

  if (!CLIENT_ID) return null;

  return (
    <div className="mt-4 flex justify-center">
      <div ref={box} />
    </div>
  );
}