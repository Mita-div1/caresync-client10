
import Link from "next/link";

async function getDoctors() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/doctors?limit=3&sort=rating`,
      { cache: "no-store" }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.doctors;
  } catch {
    return [];
  }
}

export default async function FeaturedDoctors() {
  const doctors = await getDoctors();

  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <h2 className="text-center text-3xl font-bold">Featured Specialists</h2>

      {doctors.length === 0 ? (
        <p className="mt-6 text-center text-slate-500">No doctors to show right now.</p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <div key={doctor._id} className="flex h-full flex-col rounded-xl border border-slate-200 p-6">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-teal-600 text-xl font-bold text-white">
                {doctor.name.replace("Dr. ", "")[0]}
              </span>
              <h3 className="mt-4 text-xl font-semibold">{doctor.name}</h3>
              <p className="text-teal-600">{doctor.department}</p>
              <p className="mt-2 text-sm text-slate-500">
                📍 {doctor.city} · ⭐ {doctor.rating}
              </p>
              <p className="mt-1 font-semibold">Fee: ৳{doctor.fee}</p>
              <Link
                href="/specialists"
                className="mt-4 rounded-lg bg-teal-600 py-2 text-center text-white hover:bg-teal-700"
              >
                Book Appointment
              </Link>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}