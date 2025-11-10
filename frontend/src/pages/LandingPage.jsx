import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { AcademyFeatures } from '../components/AcademyFeatures';
import { AboutMentor } from '../components/AboutMentor';
import { Courses } from '../components/Courses';
import { Testimonials } from '../components/Testimonials';
import { FinalCTA } from '../components/FinalCTA';
import { Footer } from '../components/Footer';

function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <AcademyFeatures />
      <AboutMentor />
      <Courses />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </div>
  );
}

export default LandingPage;
