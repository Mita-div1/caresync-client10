
export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-teal-700 to-sky-700 px-4 py-20 text-white">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-4xl font-bold md:text-5xl">
          Find the Right Specialist, Book in Minutes
        </h1>
        <p className="mt-4 text-lg text-teal-50">
          Verified doctors, clear schedules and secure payment in one place.
        </p>

        <form
          action="/specialists"
          className="mt-8 flex flex-col gap-3 rounded-xl bg-white p-3 md:flex-row"
        >
          <input
            name="specialty"
            placeholder="Specialty (e.g. Cardiology)"
            className="flex-1 rounded-lg border border-slate-200 px-4 py-3 text-slate-800"
          />
          <input
            name="city"
            placeholder="City (e.g. Dhaka)"
            className="flex-1 rounded-lg border border-slate-200 px-4 py-3 text-slate-800"
          />
          <button className="rounded-lg bg-teal-600 px-6 py-3 font-semibold text-white hover:bg-teal-700">
            Search
          </button>
        </form>
      </div>
    </section>
  );
}