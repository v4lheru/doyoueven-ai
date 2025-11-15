import { Workflow, Brain, Database, Link, Zap, TrendingUp, Sparkles, Rocket, Shield } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function Services() {
  const services = [
    {
      icon: Workflow,
      title: 'End-to-End Workflow Automation',
      description:
        'Multi-platform integrations that actually work together. From webhook to UI, I build complete automation ecosystems using n8n and enterprise tools.',
      badges: ['n8n', 'Salesforce', 'ClickUp', 'HubSpot', 'Slack'],
      gradient: 'from-[#00D9FF]/20 to-[#3B82F6]/10',
      iconColor: 'text-[#00D9FF]',
      borderColor: 'border-[#00D9FF]/30',
      hoverBorder: 'hover:border-[#00D9FF]/70',
      glowColor: 'hover:shadow-[#00D9FF]/30',
    },
    {
      icon: Brain,
      title: 'AI Implementation & Prompt Engineering',
      description:
        'Practical AI deployment for real business problems. Expert prompt engineering for maximum AI effectiveness, local models for sensitive data.',
      badges: ['OpenAI', 'Local LLMs', 'CustomGPT', 'Prompt Design'],
      gradient: 'from-[#8B5CF6]/20 to-[#3B82F6]/10',
      iconColor: 'text-[#8B5CF6]',
      borderColor: 'border-[#8B5CF6]/30',
      hoverBorder: 'hover:border-[#8B5CF6]/70',
      glowColor: 'hover:shadow-[#8B5CF6]/30',
    },
    {
      icon: Database,
      title: 'Database Architecture & Integration',
      description:
        'Robust data architectures that scale. Real-time sync, optimized queries, integration layers that connect everything seamlessly.',
      badges: ['Supabase', 'PostgreSQL', 'API Design'],
      gradient: 'from-[#00D9FF]/20 to-[#3B82F6]/10',
      iconColor: 'text-[#00D9FF]',
      borderColor: 'border-[#00D9FF]/30',
      hoverBorder: 'hover:border-[#00D9FF]/70',
      glowColor: 'hover:shadow-[#00D9FF]/30',
    },
    {
      icon: Link,
      title: 'Business System Integration',
      description:
        'Making incompatible systems talk. CRM to project management, web scraping to databases - if it has an API, I can connect it.',
      badges: ['Monday.com', 'Jira', 'HubSpot', 'Apify'],
      gradient: 'from-[#F59E0B]/20 to-[#3B82F6]/10',
      iconColor: 'text-[#F59E0B]',
      borderColor: 'border-[#F59E0B]/30',
      hoverBorder: 'hover:border-[#F59E0B]/70',
      glowColor: 'hover:shadow-[#F59E0B]/30',
    },
  ];

  return (
    <section
      id="services"
      className="py-32 bg-gradient-to-br from-[#0A0E27] via-[#1E3A8A] to-[#0A0E27] relative overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Services background"
          className="w-full h-full object-cover opacity-10 mix-blend-overlay"
        />
      </div>

      {/* Glowing Orbs */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#00D9FF] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#3B82F6] rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-[#8B5CF6] rounded-full blur-3xl opacity-40"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <Badge variant="outline" className="border-[#00D9FF]/40 bg-[#00D9FF]/10 text-[#00D9FF] hover:bg-[#00D9FF]/20 mb-6 px-4 py-2 text-sm font-semibold">
            <Sparkles className="w-4 h-4 mr-2" />
            What I Actually Do
          </Badge>
          <h2 className="text-5xl md:text-7xl font-black text-white leading-tight">
            Services Built on{' '}
            <span className="bg-gradient-to-r from-[#00D9FF] via-[#3B82F6] to-[#8B5CF6] text-transparent bg-clip-text">
              Real Experience
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-[#94A3B8] mt-6 font-light max-w-3xl mx-auto">
            No fluff. No buzzwords. Just automation that works.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className={`group relative bg-gradient-to-br ${service.gradient} border-2 ${service.borderColor} ${service.hoverBorder} hover:shadow-2xl ${service.glowColor} hover:-translate-y-3 transition-all duration-500 overflow-hidden backdrop-blur-sm`}
                style={{
                  animation: `slideInUp 0.8s ease-out ${index * 0.15}s both`,
                }}
              >
                {/* Glow Effect */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br from-[#00D9FF]/30 to-transparent rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700 opacity-0 group-hover:opacity-100"></div>

                <CardHeader className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${service.gradient} border ${service.borderColor} group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                      <Icon size={32} className={service.iconColor} />
                    </div>
                    <Zap size={24} className="text-[#F59E0B] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  <CardTitle className="text-2xl md:text-3xl font-bold text-white group-hover:text-[#00D9FF] transition-colors">
                    {service.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative z-10">
                  <CardDescription className="text-[#94A3B8] leading-relaxed text-base md:text-lg font-light mb-6">
                    {service.description}
                  </CardDescription>

                  <div className="flex flex-wrap gap-2">
                    {service.badges.map((badge, badgeIndex) => (
                      <Badge
                        key={badgeIndex}
                        variant="secondary"
                        className="text-xs font-bold text-[#00D9FF] bg-[#00D9FF]/15 border border-[#00D9FF]/40 hover:bg-[#00D9FF]/25 hover:border-[#00D9FF]/60 transition-all"
                      >
                        {badge}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                {/* Bottom Glow */}
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gradient-to-t from-[#00D9FF]/10 to-transparent rounded-full blur-2xl group-hover:-bottom-20 group-hover:-left-20 transition-all duration-700"></div>
              </Card>
            );
          })}
        </div>

        {/* Results Banner */}
        <Card className="bg-gradient-to-r from-[#00D9FF]/10 via-[#3B82F6]/10 to-[#8B5CF6]/10 border-2 border-[#00D9FF]/30 backdrop-blur-lg hover:border-[#00D9FF]/50 transition-all duration-300">
          <CardContent className="p-8 md:p-12 text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-gradient-to-br from-[#00D9FF]/20 to-[#3B82F6]/20 border border-[#00D9FF]/40">
                <TrendingUp className="text-[#00D9FF]" size={48} />
              </div>
            </div>
            <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
              Proven Results & Enterprise Scale
            </h3>
            <p className="text-[#94A3B8] text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed">
              <span className="text-[#00D9FF] font-semibold">500+ workflows deployed.</span> Multi-platform integrations. AI-powered automation. 
              All with a focus on delivering <span className="text-[#00D9FF] font-semibold">measurable ROI</span> and reducing operational friction.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Badge variant="outline" className="border-[#00D9FF]/40 bg-[#00D9FF]/10 text-[#00D9FF] px-4 py-2">
                <Shield className="w-4 h-4 mr-2" />
                Enterprise-Grade
              </Badge>
              <Badge variant="outline" className="border-[#3B82F6]/40 bg-[#3B82F6]/10 text-[#3B82F6] px-4 py-2">
                <Rocket className="w-4 h-4 mr-2" />
                Production-Ready
              </Badge>
              <Badge variant="outline" className="border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-[#8B5CF6] px-4 py-2">
                <Sparkles className="w-4 h-4 mr-2" />
                AI-Powered
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <style>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
