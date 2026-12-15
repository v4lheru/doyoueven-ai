import { motion } from 'framer-motion';

export const HeroFlowchart = () => {
  const handleBookCall = () => {
    window.open('https://calendar.app.google/QHYhkQFQPLpQ7USr8', '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1.2, delay: 0.4 }}
      className="relative"
    >
      <svg width="440" height="340" viewBox="0 0 440 340" className="opacity-80">
        <defs>
          {/* Neon glow filters */}
          <filter id="flowGlow-cyan" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="flowGlow-emerald" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="flowGlow-rose" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="flowGlow-violet" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="flowGlow-yellow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Connection: Start to Decision */}
        <motion.path
          d="M220 60 L220 105"
          stroke="#22d3ee"
          strokeWidth="2"
          fill="none"
          filter="url(#flowGlow-cyan)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        />
        
        {/* Decision to Yes (left) */}
        <motion.path
          d="M160 155 L90 155 L90 215"
          stroke="#10b981"
          strokeWidth="2"
          fill="none"
          filter="url(#flowGlow-emerald)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
        />
        
        {/* Decision to No (right) */}
        <motion.path
          d="M280 155 L350 155 L350 215"
          stroke="#f43f5e"
          strokeWidth="2"
          fill="none"
          filter="url(#flowGlow-rose)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
        />

        {/* No box to CTA */}
        <motion.path
          d="M350 275 L350 305"
          stroke="#a855f7"
          strokeWidth="2"
          fill="none"
          filter="url(#flowGlow-violet)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
        />

        {/* Start node: "Do you automate?" */}
        <motion.g
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <rect x="100" y="15" width="240" height="45" rx="22" 
            fill="transparent" stroke="#22d3ee" strokeWidth="1.5" filter="url(#flowGlow-cyan)" />
          <text x="220" y="44" textAnchor="middle" fill="#22d3ee" fontSize="14" fontFamily="monospace" fontWeight="500">
            Do you even automate?
          </text>
        </motion.g>

        {/* Decision diamond with visible text */}
        <motion.g
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1.1 }}
        >
          <polygon points="220,105 285,155 220,205 155,155" 
            fill="transparent" stroke="#eab308" strokeWidth="1.5" filter="url(#flowGlow-yellow)" />
          <text x="220" y="160" textAnchor="middle" fill="#eab308" fontSize="14" fontFamily="monospace" fontWeight="500">
            Really?
          </text>
        </motion.g>

        {/* Yes label */}
        <motion.text 
          x="118" y="145" 
          fill="#10b981" fontSize="13" fontFamily="monospace" fontWeight="500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
        >
          Yes
        </motion.text>

        {/* No label */}
        <motion.text 
          x="292" y="145" 
          fill="#f43f5e" fontSize="13" fontFamily="monospace" fontWeight="500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
        >
          No
        </motion.text>

        {/* Yes box: "Great!" */}
        <motion.g
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1.4 }}
        >
          <rect x="35" y="215" width="110" height="55" rx="8" 
            fill="transparent" stroke="#10b981" strokeWidth="1.5" filter="url(#flowGlow-emerald)" />
          <text x="90" y="248" textAnchor="middle" fill="#10b981" fontSize="15" fontFamily="monospace" fontWeight="500">
            🎉 Great!
          </text>
        </motion.g>

        {/* No box: "Let's fix that" - wider */}
        <motion.g
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1.4 }}
        >
          <rect x="285" y="215" width="130" height="60" rx="8" 
            fill="transparent" stroke="#f43f5e" strokeWidth="1.5" filter="url(#flowGlow-rose)" />
          <text x="350" y="250" textAnchor="middle" fill="#f43f5e" fontSize="14" fontFamily="monospace" fontWeight="500">
            Let's fix that
          </text>
        </motion.g>

        {/* CTA node: "Book a call" - clickable */}
        <motion.g
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1.7 }}
          onClick={handleBookCall}
          style={{ cursor: 'pointer', pointerEvents: 'auto' }}
          className="hover:opacity-80 transition-opacity"
        >
          <rect x="285" y="305" width="130" height="35" rx="17" 
            fill="hsl(260 60% 55% / 0.15)" stroke="#a855f7" strokeWidth="1.5" filter="url(#flowGlow-violet)" />
          <text x="350" y="328" textAnchor="middle" fill="#a855f7" fontSize="13" fontFamily="monospace" fontWeight="500">
            Book a call →
          </text>
        </motion.g>
      </svg>
    </motion.div>
  );
};
