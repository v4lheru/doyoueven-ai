import {
  Workflow,
  Database,
  Cloud,
  MessageCircle,
  CheckCircle,
  Zap,
  GitBranch,
  BarChart3,
  Sparkles,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function TechStack() {
  const categories = [
    {
      title: 'Automation & Workflows',
      icon: Workflow,
      color: 'from-[#00D9FF]',
      iconBg: 'bg-[#00D9FF]/20',
      iconColor: 'text-[#00D9FF]',
      borderColor: 'border-[#00D9FF]/30',
      platforms: ['n8n', 'Zapier', 'Make (Integromat)', 'Apify'],
      description: 'End-to-end workflow orchestration and automation',
    },
    {
      title: 'Databases & Backend',
      icon: Database,
      color: 'from-[#3B82F6]',
      iconBg: 'bg-[#3B82F6]/20',
      iconColor: 'text-[#3B82F6]',
      borderColor: 'border-[#3B82F6]/30',
      platforms: ['Supabase', 'PostgreSQL', 'Airtable'],
      description: 'Data architecture and API layer management',
    },
    {
      title: 'CRM & Sales',
      icon: CheckCircle,
      color: 'from-[#00D9FF]',
      iconBg: 'bg-[#00D9FF]/20',
      iconColor: 'text-[#00D9FF]',
      borderColor: 'border-[#00D9FF]/30',
      platforms: ['Salesforce', 'HubSpot', 'Zuora'],
      description: 'Customer relationship and revenue systems',
    },
    {
      title: 'Project Management',
      icon: BarChart3,
      color: 'from-[#F59E0B]',
      iconBg: 'bg-[#F59E0B]/20',
      iconColor: 'text-[#F59E0B]',
      borderColor: 'border-[#F59E0B]/30',
      platforms: ['ClickUp', 'Monday.com', 'Jira', 'Asana'],
      description: 'Team collaboration and project tracking',
    },
    {
      title: 'Communication',
      icon: MessageCircle,
      color: 'from-[#EC4899]',
      iconBg: 'bg-[#EC4899]/20',
      iconColor: 'text-[#EC4899]',
      borderColor: 'border-[#EC4899]/30',
      platforms: ['Slack', 'Microsoft Teams'],
      description: 'Enterprise messaging and notifications',
    },
    {
      title: 'AI & Intelligence',
      icon: Zap,
      color: 'from-[#8B5CF6]',
      iconBg: 'bg-[#8B5CF6]/20',
      iconColor: 'text-[#8B5CF6]',
      borderColor: 'border-[#8B5CF6]/30',
      platforms: ['OpenAI', 'Anthropic Claude', 'Local LLMs'],
      description: 'Advanced AI and prompt engineering',
    },
    {
      title: 'Cloud & Infrastructure',
      icon: Cloud,
      color: 'from-[#00D9FF]',
      iconBg: 'bg-[#00D9FF]/20',
      iconColor: 'text-[#00D9FF]',
      borderColor: 'border-[#00D9FF]/30',
      platforms: ['Google Cloud', 'AWS'],
      description: 'Scalable infrastructure and deployment',
    },
    {
      title: 'Payments & Finance',
      icon: GitBranch,
      color: 'from-[#3B82F6]',
      iconBg: 'bg-[#3B82F6]/20',
      iconColor: 'text-[#3B82F6]',
      borderColor: 'border-[#3B82F6]/30',
      platforms: ['Stripe', 'PayPal'],
      description: 'Payment processing and transactions',
    },
  ];

  return (
    <section id="tech-stack" className="py-32 bg-gradient-to-b from-[#1E3A8A] to-[#0A0E27] relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/3587620/pexels-photo-3587620.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Technology background"
          className="w-full h-full object-cover opacity-10 mix-blend-overlay"
        />
      </div>

      {/* Tech Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 1200 600">
          <defs>
            <pattern id="tech-grid" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              <rect x="0" y="0" width="120" height="120" fill="none" stroke="#00D9FF" strokeWidth="1" />
              <circle cx="60" cy="60" r="2" fill="#3B82F6" opacity="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tech-grid)" />
        </svg>
      </div>

      {/* Glowing Orbs */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-[#00D9FF] rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-[#8B5CF6] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <Badge variant="outline" className="border-[#00D9FF]/40 bg-[#00D9FF]/10 text-[#00D9FF] hover:bg-[#00D9FF]/20 mb-6 px-4 py-2 text-sm font-semibold">
            <Sparkles className="w-4 h-4 mr-2" />
            Tools of the Trade
          </Badge>
          <h2 className="text-5xl md:text-7xl font-black text-white leading-tight">
            The Platforms I{' '}
            <span className="bg-gradient-to-r from-[#00D9FF] via-[#3B82F6] to-[#8B5CF6] text-transparent bg-clip-text">
              Master
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-[#94A3B8] mt-6 font-light max-w-3xl mx-auto">
            Specialized in making incompatible systems work together seamlessly
          </p>
        </div>

        {/* Tech Stack Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card
                key={index}
                className={`group relative bg-gradient-to-br from-[#1E3A8A]/40 to-[#0A0E27]/60 border-2 ${category.borderColor} hover:border-[#00D9FF]/60 hover:shadow-2xl hover:shadow-[#00D9FF]/20 hover:-translate-y-3 transition-all duration-500 overflow-hidden backdrop-blur-sm`}
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.08}s both`,
                }}
              >
                {/* Glow Effect */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-[#00D9FF]/20 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>

                <CardHeader className="relative z-10">
                  <div
                    className={`w-14 h-14 ${category.iconBg} rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 border ${category.borderColor}`}
                  >
                    <Icon size={28} className={category.iconColor} />
                  </div>

                  <CardTitle className="text-xl font-bold text-white group-hover:text-[#00D9FF] transition-colors">
                    {category.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative z-10">
                  <CardDescription className="text-sm text-[#94A3B8] mb-6 font-light leading-relaxed">
                    {category.description}
                  </CardDescription>

                  <div className="space-y-2">
                    {category.platforms.map((platform, pIdx) => (
                      <div
                        key={pIdx}
                        className="flex items-center space-x-2 text-[#94A3B8] group-hover:text-white transition-colors"
                      >
                        <div className={`w-2 h-2 ${category.iconBg} rounded-full border ${category.borderColor}`}></div>
                        <span className="text-sm font-medium">{platform}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>

                {/* Bottom Accent */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${category.color} to-transparent opacity-50 group-hover:opacity-100 transition-opacity`}></div>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <Card className="bg-gradient-to-r from-[#00D9FF]/10 via-[#3B82F6]/10 to-[#8B5CF6]/10 border-2 border-[#00D9FF]/30 backdrop-blur-lg hover:border-[#00D9FF]/50 transition-all duration-300">
            <CardContent className="p-8 md:p-12">
              <div className="flex justify-center mb-6">
                <div className="p-4 rounded-full bg-gradient-to-br from-[#00D9FF]/20 to-[#3B82F6]/20 border border-[#00D9FF]/40">
                  <Workflow className="text-[#00D9FF]" size={48} />
                </div>
              </div>
              <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
                20+ Platforms. Infinite Possibilities.
              </h3>
              <p className="text-[#94A3B8] text-lg md:text-xl font-light max-w-3xl mx-auto">
                Every integration is custom-built for your specific needs. If it has an API, I can connect it.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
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
