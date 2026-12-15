import { homeFaqSchema } from '@/data/homeSchema';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './ui/accordion';

export const FAQ = () => (
  <section id="faq" className="shell split block-space">
    <h2 className="display">
      FAQs<span>.</span>
    </h2>
    <Accordion type="single" collapsible>
      {homeFaqSchema.mainEntity.map(({ name, acceptedAnswer }) => (
        <AccordionItem key={name} value={name}>
          <AccordionTrigger>{name}</AccordionTrigger>
          <AccordionContent>{acceptedAnswer.text}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </section>
);
