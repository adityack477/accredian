import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Partners from "./components/Partners";
import AccredianEdge from "./components/AccredianEdge";
import DomainExpertise from "./components/DomainExpertise";
import CourseSegmentation from "./components/CourseSegmentation";
import SkillEnhancement from "./components/SkillEnhancement";
import CATFramework from "./components/CATFramework";
import HowItWorks from "./components/HowItWorks";
import FAQs from "./components/FAQs";
import Testimonials from "./components/Testimonials";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <Partners />
      <AccredianEdge />
      <DomainExpertise />
      <CourseSegmentation />
      <SkillEnhancement />
      <CATFramework />
      <HowItWorks />
      <FAQs />
      <Testimonials />
      <ContactForm />
      <Footer />
    </main>
  );
}
