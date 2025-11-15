import { Briefcase, Award, TrendingUp, Workflow, Sparkles, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function About() {
  const stats = [
    { icon: Briefcase, label: 'COO at Synapticlabs.ai', color: '#00D9FF', gradient: 'from-[#00D9FF]/20 to-[#3B82F6]/10' },
    { icon: Workflow, label: 'AI Workflow Architect at Semrush', color: '#3B82F6', gradient: 'from-[#3B82F6]/20 to-[#8B5CF6]/10' },
    { icon: TrendingUp, label: '500+ Workflows Deployed', color: '#00D9FF', gradient: 'from-[#00D9FF]/20 to-[#3B82F6]/10' },
    { icon: Award, label: 'n8n Specialist', color: '#F59E0B', gradient: 'from-[#F59E0B]/20 to-[#EC4899]/10' },
  ];

  const highlights = [
    {
      icon: Target,
      title: 'Enterprise Scale',
      description: 'Proven cost avoidance through strategic automation at Semrush',
    },
    {
      icon: Sparkles,
      title: 'Practical AI',
      description: 'Real implementations over theory, focused on measurable ROI',
    },
    {
      icon: Workflow,
      title: 'Integration Expert',
      description: 'Making incompatible systems work together seamlessly',
    },
  ];

  return (
    <section id="about" className="py-32 bg-[#0A0E27] relative overflow-hidden">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute w-full h-full bg-[linear-gradient(to_right,#00D9FF_1px,transparent_1px),linear-gradient(to_bottom,#00D9FF_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      </div>

      {/* Glowing Orbs */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#00D9FF] rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#8B5CF6] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="border-[#00D9FF]/40 bg-[#00D9FF]/10 text-[#00D9FF] hover:bg-[#00D9FF]/20 mb-6 px-4 py-2 text-sm font-semibold">
            <Sparkles className="w-4 h-4 mr-2" />
            Who's Behind This
          </Badge>
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
            Automation Architect. Prompt Engineer.{' '}
            <span className="bg-gradient-to-r from-[#00D9FF] via-[#3B82F6] to-[#8B5CF6] text-transparent bg-clip-text">
              n8n Aficionado.
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Section */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative group">
              {/* Animated Glow */}
              <div className="absolute -inset-8 bg-gradient-to-r from-[#00D9FF] via-[#3B82F6] to-[#8B5CF6] rounded-3xl blur-3xl opacity-40 group-hover:opacity-60 animate-pulse transition-opacity duration-500"></div>
              
              {/* Image Container */}
              <div className="relative">
                <img
                  src="/uros-new-image-2.jpg"
                  alt="Uros Pesic"
                  className="relative w-full h-auto object-contain rounded-3xl border-2 border-[#00D9FF]/50 shadow-2xl group-hover:border-[#00D9FF]/80 transition-all duration-300"
                />
                
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-[#00D9FF] to-[#3B82F6] p-5 rounded-2xl shadow-2xl border-2 border-white/20 backdrop-blur-sm">
                  <Award className="text-white" size={40} />
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-6">
            <h3 className="text-3xl md:text-4xl font-black text-white">
              I'm <span className="bg-gradient-to-r from-[#00D9FF] to-[#3B82F6] text-transparent bg-clip-text">Uros Pesic</span>,
              <br />COO at Synapticlabs.ai
            </h3>

            <div className="space-y-4">
              <p className="text-lg text-[#94A3B8] leading-relaxed">
                As <span className="text-[#00D9FF] font-semibold">AI Workflow Architect at Semrush</span>, I've delivered proven cost avoidance through strategic automation implementations at enterprise scale. I build systems that actually work, not just proof-of-concepts.
              </p>

              <p className="text-lg text-[#94A3B8] leading-relaxed">
                Leading AI education and automation consulting at <span className="text-[#3B82F6] font-semibold">Synapticlabs.ai</span>, my approach is different: practical implementations over theory. I focus on solving real business problems with automation that delivers measurable ROI.
              </p>

              <p className="text-lg text-[#94A3B8] leading-relaxed">
                I specialize in connecting platforms that weren't meant to talk to each other. Through <span className="text-[#00D9FF] font-semibold">n8n expertise</span>, advanced prompt engineering, and deep integration knowledge, I make incompatible systems work together seamlessly.
              </p>
            </div>

            {/* Highlights Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              {highlights.map((highlight, index) => {
                const Icon = highlight.icon;
                return (
                  <Card
                    key={index}
                    className="bg-gradient-to-br from-[#1E3A8A]/40 to-[#0A0E27]/60 border border-[#00D9FF]/20 hover:border-[#00D9FF]/50 hover:shadow-xl hover:shadow-[#00D9FF]/20 hover:-translate-y-2 transition-all duration-300 group"
                  >
                    <CardContent className="p-6 text-center">
                      <Icon
                        size={32}
                        className="mx-auto mb-3 text-[#00D9FF] group-hover:scale-110 group-hover:rotate-6 transition-transform"
                      />
                      <div className="text-white font-bold text-sm mb-1">{highlight.title}</div>
                      <div className="text-[#94A3B8] text-xs leading-snug">{highlight.description}</div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card
                    key={index}
                    className={`bg-gradient-to-br ${stat.gradient} border border-[#00D9FF]/20 hover:border-[#00D9FF]/50 hover:shadow-xl hover:shadow-[#00D9FF]/20 hover:-translate-y-2 transition-all duration-300 group`}
                  >
                    <CardContent className="p-6">
                      <Icon
                        size={36}
                        style={{ color: stat.color }}
                        className="mb-3 group-hover:scale-110 transition-transform"
                      />
                      <div className="text-white font-semibold text-sm leading-snug">{stat.label}</div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
