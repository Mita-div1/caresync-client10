
import Link from "next/link";



export default async function SpecialistsPage({ searchParams }) {
  const params = await searchParams;

    let departments = [];
  try {
    const deptRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/departments`, { cache: "no-store" });
    if (deptRes.ok) departments = (await deptRes.json()).map((d) => d.name);
  } catch {}

  const query = new URLSearchParams();
  const department = params.department || params.specialty || "";

  if (department) query.set("department", department);
  for (const key of ["city", "minFee", "maxFee", "sort", "page"]) {
    if (params[key]) query.set(key, params[key]);
  }

  let data = { doctors: [], page: 1, totalPages: 0 };
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/doctors?${query}`, { cache: "no-store" });
    if (res.ok) data = await res.json();
  } catch {}

  const pageLink = (page) => {
    const next = new URLSearchParams(query);
    next.set("page", page);
    return `/specialists?${next}`;
  };

  const field = "rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800";

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-bold">Find Specialists</h1>

      <form key={query.toString()} className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <select name="department" defaultValue={department} className={field}>
          <option value="">All departments</option>
          {departments.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
        <input name="city" placeholder="City" defaultValue={params.city} className={field} />
        <input name="minFee" type="number" min="0" placeholder="Min fee" defaultValue={params.minFee} className={field} />
        <input name="maxFee" type="number" min="0" placeholder="Max fee" defaultValue={params.maxFee} className={field} />
        <select name="sort" defaultValue={params.sort || "rating"} className={field}>
          <option value="rating">Top rated</option>
          <option value="fee_asc">Fee: low to high</option>
          <option value="fee_desc">Fee: high to low</option>
        </select>
        <button className="rounded-lg bg-teal-600 py-2 font-semibold text-white">Search</button>
      </form>

      {data.doctors.length === 0 ? (
        <p className="mt-8 text-slate-500">No doctors found.</p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.doctors.map((doctor) => (
            <div key={doctor._id} className="h-full rounded-xl border border-slate-200 p-6">
              <h2 className="text-xl font-semibold">{doctor.name}</h2>
              <p className="text-teal-600">{doctor.department}</p>
              <p className="mt-2 text-sm text-slate-500">📍 {doctor.city} · ⭐ {doctor.rating}</p>
              <p className="mt-1 font-semibold">Fee: ৳{doctor.fee}</p>
              <Link href={`/book/${doctor._id}`} className="mt-4 block rounded-lg bg-teal-600 py-2 text-center text-white">
  Book Appointment
</Link>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 flex justify-center gap-4">
        {data.page > 1 && <Link href={pageLink(data.page - 1)} className="rounded-lg border px-4 py-2">Previous</Link>}
        {data.page < data.totalPages && <Link href={pageLink(data.page + 1)} className="rounded-lg border px-4 py-2">Next</Link>}
      </div>
    </section>
  );
}