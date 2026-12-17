
export const metadata = { title: "About Us | CareSync" };

const sections = [
  { title: "Our Vision", items: ["Specialist care that every patient in Bangladesh can reach."] },
  { title: "Our Mission", items: ["Clear schedules, transparent fees and secure booking in one place."] },
  {
    title: "Healthcare Advisory Team",
    items: ["Dr. Ayesha Rahman, Internal Medicine", "Dr. Kamrul Islam, Cardiology", "Dr. Shirin Akter, Pediatrics"],
  },
  {
    title: "Partner Medical Centers",
    items: ["Gopalganj Care Clinic", "Dhaka Specialist Center", "Khulna Diagnostic Point"],
  },
  {
    title: "Clinical Standards",
    items: [
      "Doctor credentials are reviewed before listing.",
      "Patient information is shared only with the care team.",
      "AI guidance never replaces a doctor's advice.",
    ],
  },
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-center text-3xl font-bold">About CareSync</h1>
      <p className="mt-2 text-center text-xs text-slate-500">Demo information for a student project</p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {sections.map((section) => (
          <div key={section.title} className="h-full rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-semibold text-teal-600">{section.title}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}