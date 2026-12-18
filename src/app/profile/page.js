
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const API = process.env.NEXT_PUBLIC_API_URL;
const departments = ["Cardiology", "Neurology", "Pediatrics", "Dermatology", "Orthopedics", "General Medicine"];
const field = "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800";
const auth = () => ({ "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token")}` });

export default function ProfilePage() {
  const [data, setData] = useState(null);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("token")) return window.location.assign("/login");
    fetch(`${API}/api/profile`, { headers: auth() })
      .then(async (res) => {
        if (res.status === 401) return window.location.assign("/login");
        const result = await res.json();
        if (!res.ok) throw new Error(result.message);
        const { user, doctor } = result;
        setData(result);
        setForm({
          name: user.name || "",
          phone: user.phone || "",
          bio: user.bio || "",
          image: user.image || "",
          department: doctor?.department || "General Medicine",
          city: doctor?.city || "",
          fee: doctor?.fee || "",
          licenseUrl: doctor?.licenseUrl || "",
        });
      })
      .catch((e) => toast.error(e.message));
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function upload(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (!process.env.NEXT_PUBLIC_IMGBB_KEY) return toast.error("Image upload is not set up yet. Paste an image link instead.");
    setUploading(true);
    try {
      const body = new FormData();
      body.append("image", file);
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`, { method: "POST", body });
      const result = await res.json();
      if (!result.success) throw new Error();
      setForm((f) => ({ ...f, image: result.data.url }));
      toast.success("Photo uploaded. Press Save to keep it.");
    } catch {
      toast.error("Photo upload failed. Paste an image link instead.");
    } finally {
      setUploading(false);
    }
  }

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`${API}/api/profile`, { method: "PUT", headers: auth(), body: JSON.stringify(form) });
      const result = await res.json();
      if (!res.ok) return toast.error(result.message);
      localStorage.setItem("user", JSON.stringify(result.user));
      toast.success(result.message);
    } catch {
      toast.error("Could not reach the server");
    } finally {
      setSaving(false);
    }
  }

  if (!data) return <p className="p-10 text-center">Loading...</p>;

  return (
    <section className="mx-auto max-w-xl px-4 py-10">
      <h1 className="text-3xl font-bold">My Profile</h1>
      <p className="mt-1 text-slate-500">{data.user.email}</p>

      <form onSubmit={save} className="mt-6 space-y-4">
        {form.image && <img src={form.image} alt="Profile" className="h-24 w-24 rounded-full object-cover" />}
        <input type="file" accept="image/*" onChange={upload} disabled={uploading} />
        <input name="image" value={form.image} onChange={change} placeholder="Or paste an image link" className={field} />
        <input name="name" value={form.name} onChange={change} required placeholder="Full name" className={field} />
        <input name="phone" value={form.phone} onChange={change} placeholder="Phone number" className={field} />
        <textarea name="bio" value={form.bio} onChange={change} rows={3} placeholder="Short bio" className={field} />

        {data.user.role === "operator" && (
          <>
            <select name="department" value={form.department} onChange={change} className={field}>
              {departments.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
            <input name="city" value={form.city} onChange={change} placeholder="City" className={field} />
            <input name="fee" type="number" min="1" value={form.fee} onChange={change} placeholder="Consultation fee" className={field} />
            <input name="licenseUrl" value={form.licenseUrl} onChange={change} placeholder="Medical license document link" className={field} />
          </>
        )}

        <button disabled={saving} className="w-full rounded-lg bg-teal-600 py-3 font-semibold text-white disabled:opacity-60">
          {saving ? "Saving..." : "Save Profile"}
        </button>
      </form>
    </section>
  );
}