import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import TrustStats from './components/TrustStats.jsx';
import Courses from './components/Courses.jsx';
import WhyChoose from './components/WhyChoose.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import StudentProgress from './components/StudentProgress.jsx';
import Certificates from './components/Certificates.jsx';
import Teachers from './components/Teachers.jsx';
import InternationalStudents from './components/InternationalStudents.jsx';
import Testimonials from './components/Testimonials.jsx';
import FAQ from './components/FAQ.jsx';
import FinalCTA from './components/FinalCTA.jsx';
import Footer from './components/Footer.jsx';
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx';

export default function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-cream text-charcoal">
      <Header />
      <main>
        <Hero />
        <TrustStats />
        <Courses />
        <WhyChoose />
        <HowItWorks />
        <StudentProgress />
        <Certificates />
        <Teachers />
        <InternationalStudents />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
