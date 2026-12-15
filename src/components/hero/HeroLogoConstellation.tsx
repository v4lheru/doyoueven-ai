import { motion } from 'framer-motion';

// Import logos
import n8nLogo from '@/assets/logos/n8n.png';
import zapierLogo from '@/assets/logos/zapier.png';
import slackLogo from '@/assets/logos/slack.svg';
import supabaseLogo from '@/assets/logos/supabase.png';
import mondayLogo from '@/assets/logos/monday.png';
import clickupLogo from '@/assets/logos/clickup.png';
import salesforceLogo from '@/assets/logos/salesforce.png';
import linkedinLogo from '@/assets/logos/linkedin.svg';
import hubspotLogo from '@/assets/logos/hubspot.svg';
import notionLogo from '@/assets/logos/notion.svg';
import airtableLogo from '@/assets/logos/airtable.svg';

// Neon colors for connection lines
const neonColors = [
  { color: '#22d3ee', glow: 'cyan' },      // cyan
  { color: '#a855f7', glow: 'purple' },    // purple
  { color: '#3b82f6', glow: 'blue' },      // blue
  { color: '#f97316', glow: 'orange' },    // orange
  { color: '#10b981', glow: 'emerald' },   // emerald
  { color: '#ec4899', glow: 'pink' },      // pink
  { color: '#eab308', glow: 'yellow' },    // yellow
  { color: '#6366f1', glow: 'indigo' },    // indigo
  { color: '#14b8a6', glow: 'teal' },      // teal
  { color: '#8b5cf6', glow: 'violet' },    // violet
  { color: '#06b6d4', glow: 'sky' },       // sky
];

// Dynamic distances - short (80-120), medium (140-180), long (200-250)
const scatteredLogos = [
  { src: zapierLogo, name: 'Zapier', size: 36, x: -240, y: -100, delay: 0.1 },      // long
  { src: slackLogo, name: 'Slack', size: 30, x: 85, y: -60, delay: 0.3 },           // short  
  { src: supabaseLogo, name: 'Supabase', size: 34, x: 160, y: 90, delay: 0.2 },     // medium
  { src: mondayLogo, name: 'Monday', size: 32, x: -70, y: 230, delay: 0.5 },        // long
  { src: clickupLogo, name: 'ClickUp', size: 28, x: 110, y: 180, delay: 0.25 },     // medium
  { src: salesforceLogo, name: 'Salesforce', size: 30, x: 250, y: -50, delay: 0.35 }, // long
  { src: linkedinLogo, name: 'LinkedIn', size: 28, x: 180, y: -140, delay: 0.45 },  // medium
  { src: notionLogo, name: 'Notion', size: 28, x: -180, y: 140, delay: 0.6 },       // medium
  { src: airtableLogo, name: 'Airtable', size: 30, x: 60, y: -170, delay: 0.2 },    // medium
  { src: hubspotLogo, name: 'HubSpot', size: 34, x: -220, y: 50, delay: 0.55 },     // long
];

// Safety: ensure no logo ever renders twice (by name)
const uniqueScatteredLogos = scatteredLogos.filter(
  (logo, index, arr) => arr.findIndex((l) => l.name === logo.name) === index
);

export const HeroLogoConstellation = () => {
  return (
    <motion.div 
      className="relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
    >
      <div className="relative w-[400px] h-[450px]">
        {/* Connection lines SVG with neon glow */}
        <svg className="absolute inset-0 w-full h-full" style={{ overflow: 'visible' }}>
          <defs>
            {neonColors.map((neon, index) => (
              <linearGradient key={`gradient-${index}`} id={`neonGradient-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={neon.color} stopOpacity="0.1" />
                <stop offset="50%" stopColor={neon.color} stopOpacity="0.8" />
                <stop offset="100%" stopColor={neon.color} stopOpacity="0.1" />
              </linearGradient>
            ))}
            {neonColors.map((neon, index) => (
              <filter key={`filter-${index}`} id={`neonGlow-${index}`} x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            ))}
          </defs>
          {uniqueScatteredLogos.map((logo, index) => (
            <motion.line
              key={`line-${index}`}
              x1="50%"
              y1="50%"
              x2={`calc(50% + ${logo.x}px)`}
              y2={`calc(50% + ${logo.y}px)`}
              stroke={`url(#neonGradient-${index % neonColors.length})`}
              strokeWidth="1.5"
              filter={`url(#neonGlow-${index % neonColors.length})`}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 + logo.delay }}
            />
          ))}
        </svg>

        {/* Center n8n logo */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6, type: "spring" }}
          >
            <div className="glass rounded-xl p-2.5 shadow-lg border border-border/50 bg-card/80">
              <img src={n8nLogo} alt="n8n" className="w-8 h-8 lg:w-10 lg:h-10 object-contain brightness-0 invert" />
            </div>
          </motion.div>
        </div>

        {/* Scattered orbiting logos */}
          {uniqueScatteredLogos.map((logo, index) => (
          <motion.div
            key={logo.name}
            className="absolute left-1/2 top-1/2 z-10"
            style={{ 
              x: logo.x - logo.size / 2, 
              y: logo.y - logo.size / 2 
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.75, scale: 1 }}
            whileHover={{ opacity: 1, scale: 1.12 }}
            transition={{ 
              duration: 0.5, 
              delay: 0.9 + logo.delay,
              type: "spring",
              stiffness: 200
            }}
          >
            <motion.div 
              className="glass rounded-lg p-2 shadow-lg border border-border/40 hover:border-blue/40 transition-all cursor-pointer"
              animate={{ y: [0, -8 - (index % 3) * 2, 0] }}
              transition={{ 
                duration: 3.5 + index * 0.4, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: index * 0.2
              }}
            >
              <img 
                src={logo.src} 
                alt={logo.name} 
                style={{ width: logo.size, height: logo.size }}
                className={`object-contain ${['Slack', 'Notion'].includes(logo.name) ? 'brightness-0 invert' : ''}`}
              />
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
