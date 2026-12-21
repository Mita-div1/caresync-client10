import Link from "next/link";

const fallback = [
  { _id: "1", name: "Cardiology", icon: "❤️", text: "Heart and blood pressure care" },
  { _id: "2", name: "Neurology", icon: "🧠", text: "Brain, nerve and headache care" },
  { _id: "3", name: "Pediatrics", icon: "🧒", text: "Health care for children" },
  { _id: "4", name: "Dermatology", icon: "🧴", text: "Skin, hair and nail care" },
  { _id: "5", name: "Orthopedics", icon: "🦴", text: "Bone and joint care" },
  { _id: "6", name: "General Medicine", icon: "🩺", text: "Fever and everyday health issues" },
];

async function getDepartments() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/departments`, { cache: "no-store" });
    if (!res.ok) return fallback;
    const data = await res.json();
    return data.length ? data : fallback;
  } catch {
    return fallback;
  }
}

export default async function Departments() {
  const departments = await getDepartments();

  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <h2 className="text-center text-3xl font-bold">Browse by Department</h2>
      <p className="mt-2 text-center text-slate-500">
        Choose a specialty to find the right doctor.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {departments.map((dept) => (
          <Link
            key={dept._id}
            href={`/specialists?department=${encodeURIComponent(dept.name)}`}
            className="h-full rounded-xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-teal-500 hover:shadow-lg"
          >
            <span className="text-4xl">{dept.icon}</span>
            <h3 className="mt-3 text-xl font-semibold">{dept.name}</h3>
            <p className="mt-1 text-sm text-slate-500">{dept.text}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}