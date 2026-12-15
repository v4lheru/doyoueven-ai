import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navigation from '@/components/Navigation';
import PageHeading from '@/components/PageHeading';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main>
        <PageHeading
          label="404"
          title="Page not found"
          intro="This address doesn’t match a page on doyoueven.ai."
          visual={<img src="/forms/2.webp" alt="" className="max-h-80 mx-auto" />}
        >
          <Link to="/" className="action">
            <ArrowLeft size={17} /> Back home
          </Link>
        </PageHeading>
      </main>
      <Footer />
    </>
  );
}
