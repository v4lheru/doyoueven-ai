import { motion } from 'framer-motion';

const proofPoints = [
  { value: '144', label: 'workflows solely authored' },
  { value: '63', label: 'active & published' },
  { value: '37', label: 'integrated systems' },
  { value: '6', label: 'verified production workloads' },
];

export default function ProofStrip() {
  return (
    <section aria-labelledby="proof-heading" className="border-y border-border/40 bg-card/20 py-10">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[22rem_minmax(0,1fr)] lg:items-center lg:gap-10">
          <div>
            <h2 id="proof-heading" className="text-sm font-medium text-blue uppercase tracking-wide mb-2">
              Selected enterprise record
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A documented minimum from one enterprise environment—not a total of earlier or client work.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px flex-1 bg-border/40 border border-border/40 rounded-2xl overflow-hidden">
            {proofPoints.map((point, index) => (
              <motion.div
                key={point.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="bg-background px-4 py-6 text-center"
              >
                <p className="text-3xl font-bold text-foreground mb-1">{point.value}</p>
                <p className="text-xs text-muted-foreground leading-snug">{point.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}