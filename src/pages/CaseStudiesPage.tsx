import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CTA from '@/components/CTA';
import { ProjectIndex } from '@/components/Portfolio';

export default function CaseStudiesPage() {
  return (
    <div>
      <Navigation />
      <main>
        <ProjectIndex />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
