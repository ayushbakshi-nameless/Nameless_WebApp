import Footer from "@/components/Footer";
import HeroSection from "@/components/Home/Hero";
import ProjectsSection from "@/components/Home/Projects";
import ServicesSection from "@/components/Home/Services";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <ProjectsSection />
      <Footer />
    </div>
  );
}
