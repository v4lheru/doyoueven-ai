import { Terminal, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const codeLines = [
  { prefix: '// ', text: 'Do you even automate?', color: 'text-muted-foreground' },
  { prefix: 'const ', text: 'philosophy', color: 'text-blue', suffix: ' = {' },
  { prefix: '  mindset: ', text: '"always questioning"', color: 'text-emerald' },
  { prefix: '  approach: ', text: '"automate everything"', color: 'text-violet' },
  { prefix: '  tools: ', text: '["n8n", "AI", "APIs"]', color: 'text-cyan' },
  { prefix: '  status: ', text: '"building the future"', color: 'text-blue' },
  { prefix: '};', text: '', color: 'text-foreground' },
];

export const HeroCodeBlock = () => {
  const [typedLines, setTypedLines] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTypedLines(prev => prev < codeLines.length ? prev + 1 : prev);
    }, 400);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.8 }}
      className="relative"
    >
      <div className="glass rounded-2xl overflow-hidden shadow-2xl border border-border/50 w-[340px] sm:w-[400px] lg:w-[480px] hover:border-blue/30 transition-colors duration-500">
        {/* Terminal header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border/30 bg-card/90">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground font-mono">mindset.js</span>
          </div>
          <motion.div 
            className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-blue/10 text-blue text-xs font-medium"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles className="w-3 h-3" />
            AI
          </motion.div>
        </div>
        
        {/* Code content */}
        <div className="p-6 font-mono text-sm leading-7 text-left bg-card/60">
          {codeLines.map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ 
                opacity: index < typedLines ? 1 : 0.15,
                x: index < typedLines ? 0 : -10
              }}
              transition={{ duration: 0.2 }}
              className="flex"
            >
              <span className="text-muted-foreground/50 select-none w-6 text-right mr-4">{index + 1}</span>
              <span className="text-muted-foreground">{line.prefix}</span>
              <span className={line.color}>{line.text}</span>
              <span className="text-muted-foreground">{line.suffix || ''}</span>
              {index === typedLines - 1 && index < codeLines.length - 1 && (
                <span className="ml-0.5 animate-pulse text-blue">▋</span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
