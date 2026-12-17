import Departments from "@/components/Departments";
import FeaturedDoctors from "@/components/FeaturedDoctors";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedDoctors />
      <Departments />
      <HowItWorks />
      <Testimonials />
    </>
  );
}