
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata = {
  title: "CareSync",
  description: "Telehealth and specialist appointment booking platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}