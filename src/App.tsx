import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Courses } from "./components/Courses";
import { LeadForm } from "./components/LeadForm";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { AiAssistant } from "./components/AiAssistant";
import { Features } from "./components/Features";
import { SplashScreen } from "./components/SplashScreen";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] font-sans text-white overflow-x-hidden selection:bg-[#FFD700] selection:text-black">
      <SplashScreen />
      <Navbar />
      
      <main>
        <Hero />
        <Features />
        <Courses />
        <LeadForm />
      </main>

      <Footer />
      
      <FloatingWhatsApp />
      <AiAssistant />
    </div>
  );
}
