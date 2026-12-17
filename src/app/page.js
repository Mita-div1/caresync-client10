import Departments from "@/components/Departments";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <Departments />
      <HowItWorks />
      <Testimonials />
    </>
  );
}