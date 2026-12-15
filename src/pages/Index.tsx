import Navigation from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import TrustedBy from '@/components/TrustedBy';
import { SecondBrainSpotlight } from '@/components/SecondBrainSpotlight';
import { Portfolio } from '@/components/Portfolio';
import { Services } from '@/components/Services';
import { About } from '@/components/About';
import { FAQ } from '@/components/FAQ';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Index() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <TrustedBy />
        <Portfolio />
        <SecondBrainSpotlight />
        <Services />
        <About />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
