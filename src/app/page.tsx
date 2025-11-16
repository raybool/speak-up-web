import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TargetAudience from '@/components/TargetAudience';
import Format from '@/components/Format';
import Teachers from '@/components/Teachers';
import Reviews from '@/components/Reviews';
import Pricing from '@/components/Pricing';
import Automation from '@/components/Automation';
import FormSection from '@/components/FormSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TargetAudience />
        <Format />
        <Teachers />
        <Reviews />
        <Pricing />
        <Automation />
        <FormSection />
      </main>
      <Footer />
    </>
  );
}
