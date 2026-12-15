import InquiryForm from '@/components/InquiryForm';
import { ArrowUpRight } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import PageHeading from '@/components/PageHeading';
import { calendar } from '@/data/links';

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main>
        <PageHeading
          label="Contact"
          title="Let’s talk"
          intro="Send us a brief or book a free 30-minute call. Tell us where work slows down and what a better day would look like for your team."
          visual={<InquiryForm />}
        >
          <a className="action dark" href={calendar} target="_blank" rel="noopener noreferrer">
            Book a call <ArrowUpRight size={17} />
          </a>
        </PageHeading>
      </main>
      <Footer />
    </>
  );
}
