import { motion } from 'framer-motion';
import { Sparkles, Brain, Database, Code2, Cloud, Workflow } from 'lucide-react';

// Import tool logos
import n8nLogo from '@/assets/logos/n8n.png';
import zapierLogo from '@/assets/logos/zapier.png';
import supabaseLogo from '@/assets/logos/supabase.png';
import salesforceLogo from '@/assets/logos/salesforce.png';
import hubspotLogo from '@/assets/logos/hubspot.svg';
import slackLogo from '@/assets/logos/slack.svg';
import clickupLogo from '@/assets/logos/clickup.png';
import airtableLogo from '@/assets/logos/airtable.svg';
import mondayLogo from '@/assets/logos/monday.png';
import notionLogo from '@/assets/logos/notion.svg';
import linkedinLogo from '@/assets/logos/linkedin.svg';
import apifyLogo from '@/assets/logos/apify.png';

const tools = [
  { name: 'n8n', logo: n8nLogo, category: 'automation' },
  { name: 'Zapier', logo: zapierLogo, category: 'automation' },
  { name: 'Supabase', logo: supabaseLogo, category: 'database' },
  { name: 'Salesforce', logo: salesforceLogo, category: 'crm' },
  { name: 'HubSpot', logo: hubspotLogo, category: 'crm' },
  { name: 'Slack', logo: slackLogo, category: 'communication' },
  { name: 'ClickUp', logo: clickupLogo, category: 'productivity' },
  { name: 'Airtable', logo: airtableLogo, category: 'database' },
  { name: 'Monday', logo: mondayLogo, category: 'productivity' },
  { name: 'Notion', logo: notionLogo, category: 'productivity' },
  { name: 'LinkedIn', logo: linkedinLogo, category: 'communication' },
  { name: 'Apify', logo: apifyLogo, category: 'automation' },
];

const categories = [
  { name: 'Automation', icon: Workflow, color: 'text-emerald' },
  { name: 'AI & ML', icon: Brain, color: 'text-violet' },
  { name: 'Databases', icon: Database, color: 'text-cyan' },
  { name: 'APIs', icon: Code2, color: 'text-blue' },
  { name: 'Cloud', icon: Cloud, color: 'text-indigo' },
];

const tripleTools = [...tools, ...tools, ...tools];

export default function TechStack() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-radial from-blue/5 via-transparent to-transparent rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-blue" />
            <span className="text-sm font-medium text-blue tracking-wide uppercase">Technology Stack</span>
          </div>
          <h2 className="serif text-3xl md:text-5xl font-normal italic text-foreground mb-4">
            Tools I Master
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            From automation platforms to AI APIs — I connect and orchestrate your entire tech ecosystem.
          </p>
        </motion.div>
      </div>

      {/* Category Pills */}
      <div className="max-w-4xl mx-auto px-6 lg:px-8 mb-12">
        <motion.div 
          className="flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-card/50 backdrop-blur-sm"
            >
              <category.icon className={`w-4 h-4 ${category.color}`} />
              <span className="text-sm font-medium text-muted-foreground">{category.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Marquee with logos */}
      <div className="relative">
        {/* Gradient fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-background via-background/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-background via-background/80 to-transparent z-10 pointer-events-none" />
        
        {/* Row 1 - slower animation */}
        <div className="mb-4 overflow-hidden">
          <motion.div 
            className="flex gap-4 w-max"
            animate={{ x: ['0%', '-33.33%'] }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          >
            {tripleTools.map((tool, index) => (
              <motion.div
                key={`${tool.name}-${index}`}
                whileHover={{ scale: 1.05, y: -2 }}
                className="flex items-center gap-3 px-5 py-3 rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm hover:border-blue/40 hover:bg-card transition-all cursor-default whitespace-nowrap group"
              >
                <img 
                  src={tool.logo} 
                  alt={tool.name} 
                  className="w-6 h-6 object-contain"
                />
                <span className="font-medium text-sm text-foreground group-hover:text-blue transition-colors">
                  {tool.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Row 2 - reverse direction, slower */}
        <div className="overflow-hidden">
          <motion.div 
            className="flex gap-4 w-max"
            animate={{ x: ['-33.33%', '0%'] }}
            transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
          >
            {[...tripleTools].reverse().map((tool, index) => (
              <motion.div
                key={`${tool.name}-rev-${index}`}
                whileHover={{ scale: 1.05, y: -2 }}
                className="flex items-center gap-3 px-5 py-3 rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm hover:border-blue/40 hover:bg-card transition-all cursor-default whitespace-nowrap group"
              >
                <img 
                  src={tool.logo} 
                  alt={tool.name} 
                  className="w-6 h-6 object-contain"
                />
                <span className="font-medium text-sm text-foreground group-hover:text-blue transition-colors">
                  {tool.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

    </section>
  );
}
