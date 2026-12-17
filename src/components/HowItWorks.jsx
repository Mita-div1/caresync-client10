
const steps = [
  { title: "Find Doctor", text: "Search verified specialists by department or city." },
  { title: "Pick Slot", text: "Choose a date and time that suits you." },
  { title: "Instant Payment", text: "Pay securely to confirm your booking." },
  { title: "Get Consultation", text: "Meet your doctor online or in person." },
];

export default function HowItWorks() {
  return (
    <section className="bg-slate-100 px-4 py-14 text-slate-800">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold">How CareSync Works</h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="h-full rounded-xl bg-white p-6 text-center shadow-sm">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-teal-600 text-lg font-bold text-white">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-500">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}