import { motion } from 'framer-motion';
import { Lightbulb, Zap, Target, Rocket, Quote } from 'lucide-react';

const principles = [
  {
    icon: Lightbulb,
    title: 'Challenge Everything',
    description: 'Question every manual process. If it\'s repetitive, automate it.',
  },
  {
    icon: Zap,
    title: 'Automate Smart',
    description: 'Free humans for higher-value work. Let machines handle the rest.',
  },
  {
    icon: Target,
    title: 'Scale What Works',
    description: 'Build systems that grow with your business, not against it.',
  },
  {
    icon: Rocket,
    title: 'Iterate Always',
    description: 'Technology evolves. Your automation should too.',
  },
];

export const Philosophy = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet/5 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Quote className="w-4 h-4 text-violet" />
            <span className="text-sm font-medium text-violet tracking-wide uppercase">Philosophy</span>
          </div>
          <h2 className="serif text-4xl md:text-5xl lg:text-6xl font-normal italic text-foreground mb-6">
            What DYE Means
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            <span className="text-foreground font-medium">DYE (Do You Even)</span> is a philosophy: 
            challenging how businesses operate. Why settle for manual when automation frees your team 
            for what truly matters?
          </p>
        </motion.div>

        {/* Principles Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <motion.div
                key={principle.title}
                className="group card-premium rounded-2xl p-6 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-12 h-12 rounded-xl bg-blue/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-blue" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-blue transition-colors">
                  {principle.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {principle.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Quote */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="serif text-2xl md:text-3xl italic text-foreground">
            "The best automation is <span className="text-gradient-blue">invisible.</span> It just works."
          </p>
        </motion.div>
      </div>
    </section>
  );
};
