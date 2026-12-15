import { calendar } from '@/data/links';
import { ClipboardCheck, Target, Zap, TrendingUp, Mail } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

const auditSteps = [
  {
    icon: ClipboardCheck,
    title: 'Deep Dive Analysis',
    description: 'Comprehensive review of your current tech stack, workflows, and business processes',
  },
  {
    icon: Target,
    title: 'Opportunity Mapping',
    description: 'Identify high-impact areas where automation and AI can drive immediate value',
  },
  {
    icon: Zap,
    title: 'Custom Strategy',
    description: 'Tailored automation roadmap with prioritized recommendations and ROI projections',
  },
  {
    icon: TrendingUp,
    title: 'Implementation Path',
    description: 'Clear next steps with timeline, tech requirements, and resource estimates',
  },
];

export const TechAudit = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="ai-audit" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 mesh-gradient opacity-40" />
      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* Floating orbs */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full blur-[100px] bg-dye-orange/15 pointer-events-none"
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        style={{ top: '20%', left: '10%' }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full blur-[100px] bg-dye-cyan/10 pointer-events-none"
        animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        style={{ bottom: '20%', right: '15%' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Badge
            variant="outline"
            className="glass border-dye-orange/30 text-dye-orange mb-6 px-4 py-2 text-sm font-semibold"
          >
            <ClipboardCheck className="w-4 h-4 mr-2" />
            Professional Assessment
          </Badge>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-foreground leading-tight mb-6">
            AI Readiness <span className="text-gradient">Audit & Strategy</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            An in-depth analysis of your business operations, technology infrastructure, and workflows to
            uncover automation opportunities and create a strategic AI implementation roadmap.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          className="grid lg:grid-cols-2 gap-6 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {auditSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card className="glass border-border/50 hover:border-dye-orange/50 transition-all h-full group card-hover">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-6">
                      <motion.div
                        className="w-16 h-16 rounded-2xl bg-gradient-to-br from-dye-orange/20 to-dye-cyan/10 border border-dye-orange/30 flex items-center justify-center shrink-0"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: 'spring', stiffness: 400 }}
                      >
                        <Icon className="text-dye-orange" size={28} />
                      </motion.div>
                      <div>
                        <h3 className="text-2xl font-bold text-foreground mb-3">{step.title}</h3>
                        <p className="text-muted-foreground text-lg leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Card */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="max-w-2xl mx-auto glass border-dye-orange/20">
            <CardContent className="p-12">
              <h3 className="text-3xl font-black text-foreground mb-4">Investment-Level Analysis</h3>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                This is a comprehensive consulting engagement requiring deep investigation of your business,
                technology stack, and operational workflows. Each audit is customized to your specific needs.
              </p>
              <div className="space-y-4">
                <p className="text-2xl font-bold text-dye-orange">Custom Pricing Based on Scope</p>
                <p className="text-sm text-muted-foreground mb-6">
                  Timeline typically ranges from 1-2 weeks depending on complexity
                </p>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    asChild
                    size="lg"
                    className="bg-gradient-to-r from-dye-orange to-dye-cyan text-white font-bold text-lg px-8 py-6 shadow-lg shadow-dye-orange/25 hover:shadow-dye-orange/40 transition-shadow"
                  >
                    <a href={calendar} className="flex items-center gap-2">
                      <Mail size={20} />
                      Contact for Pricing
                    </a>
                  </Button>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};
