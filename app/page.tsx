import Hero from '@/components/Hero';
import Navbar from '@/components/Navbar';
import Introduction from '@/components/Introduction';
import Awards from '@/components/Awards';
import EthosSection from '@/components/EthosSection';
import TypographyShowcase from '@/components/TypographyShowcase';
import RoomsShowcase from '@/components/RoomsShowcase';
import DiningExperiences from '@/components/DiningExperiences';
import WellnessSection from '@/components/WellnessSection';
import ExperiencesGrid from '@/components/ExperiencesGrid';
import InstagramGallery from '@/components/InstagramGallery';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-luxury-cream">
      <Navbar />
      <Hero />
      <div className="section-spacing">
        <TypographyShowcase />
      </div>
      <Introduction />
      <Awards />
      <div className="section-spacing">
        <EthosSection />
      </div>
      <div className="section-spacing">
        <RoomsShowcase />
      </div>
      <div className="section-spacing">
        <DiningExperiences />
      </div>
       <WellnessSection />
      <div className="section-spacing">
        <ExperiencesGrid />
      </div>
      <div className="section-spacing">
        <InstagramGallery />
      </div>
      <Footer />
    </main>
  );
}
