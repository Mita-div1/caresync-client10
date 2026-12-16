
import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/specialists", label: "Find Specialists" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <h2 className="text-xl font-bold text-white">CareSync</h2>
          <p className="mt-3 text-sm">
            Health disclaimer: CareSync and its AI assistant do not replace
            professional medical advice. In an emergency, go to the nearest hospital.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-white">Quick Links</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-teal-400">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white">Follow Us</h3>
          <div className="mt-3 flex gap-4 text-sm">
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="text-lg hover:text-teal-400">𝕏</a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-teal-400">Facebook</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-teal-400">LinkedIn</a>
          </div>
        </div>
      </div>

      <p className="border-t border-slate-700 py-4 text-center text-sm">
        © 2026 CareSync. All rights reserved.
      </p>
    </footer>
  );
}