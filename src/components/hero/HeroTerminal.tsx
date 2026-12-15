import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export const HeroTerminal = () => {
  const [showCursor, setShowCursor] = useState(true);
  const [commandTyped, setCommandTyped] = useState(0);
  const command = "claude --dangerously-skip-permissions";

  useEffect(() => {
    // Cursor blink
    const cursorTimer = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);

    // Type command
    const typeTimer = setInterval(() => {
      setCommandTyped(prev => prev < command.length ? prev + 1 : prev);
    }, 80);

    return () => {
      clearInterval(cursorTimer);
      clearInterval(typeTimer);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.6 }}
      className="relative"
    >
      <div className="bg-black/90 backdrop-blur-sm rounded-xl overflow-hidden shadow-2xl border border-emerald-500/40 w-[320px] lg:w-[380px]">
        {/* Terminal header */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-emerald-500/20 bg-black/60">
          <div className="flex gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
          </div>
          <span className="text-xs text-emerald-400/70 font-mono">zsh</span>
          <div className="w-14" />
        </div>
        
        {/* Terminal content */}
        <div className="p-4 font-mono text-sm">
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <span className="text-emerald-400">~</span>
            <span className="text-muted-foreground/50">via</span>
            <span className="text-cyan-400">⬢ node</span>
          </div>
          <div className="flex items-start">
            <span className="text-emerald-400 mr-2">❯</span>
            <span className="text-foreground/90">
              {command.slice(0, commandTyped)}
              {commandTyped < command.length && showCursor && (
                <span className="bg-emerald-400 text-black">▌</span>
              )}
            </span>
          </div>
          {commandTyped >= command.length && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-3 text-xs text-muted-foreground/60"
            >
              <div className="text-yellow-400/80">⚠ Warning: Running with elevated permissions</div>
              <div className="text-emerald-400/80 mt-1">✓ AI agent initialized...</div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
