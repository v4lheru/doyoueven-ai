import { ArrowRight, Zap, Sparkles, TrendingUp, Network } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A0E27] via-[#1E3A8A] to-[#0A0E27]"
    >

      {/* Enhanced Neural Network Web Pattern */}
      <svg className="absolute inset-0 w-full h-full opacity-60" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="webGlow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="nodeGradient1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00D9FF" stopOpacity="1" />
            <stop offset="100%" stopColor="#00D9FF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="nodeGradient2" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="1" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="nodeGradient3" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="1" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="nodeGradient4" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="1" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="nodeGradient5" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="1" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>
        
        {/* Create a web-like network across the background */}
        {/* Horizontal connections */}
        <line x1="100" y1="150" x2="300" y2="150" stroke="#00D9FF" strokeWidth="2" opacity="0.6" strokeDasharray="5,5" filter="url(#webGlow)">
          <animate attributeName="stroke-dashoffset" from="0" to="10" dur="2s" repeatCount="indefinite" />
        </line>
        <line x1="300" y1="150" x2="500" y2="180" stroke="#3B82F6" strokeWidth="2" opacity="0.6" strokeDasharray="5,5" filter="url(#webGlow)">
          <animate attributeName="stroke-dashoffset" from="0" to="10" dur="2.5s" repeatCount="indefinite" />
        </line>
        <line x1="500" y1="180" x2="700" y2="150" stroke="#8B5CF6" strokeWidth="2" opacity="0.6" strokeDasharray="5,5" filter="url(#webGlow)">
          <animate attributeName="stroke-dashoffset" from="0" to="10" dur="3s" repeatCount="indefinite" />
        </line>
        <line x1="700" y1="150" x2="900" y2="180" stroke="#00D9FF" strokeWidth="2" opacity="0.6" strokeDasharray="5,5" filter="url(#webGlow)">
          <animate attributeName="stroke-dashoffset" from="0" to="10" dur="2.2s" repeatCount="indefinite" />
        </line>
        <line x1="900" y1="180" x2="1100" y2="150" stroke="#3B82F6" strokeWidth="2" opacity="0.6" strokeDasharray="5,5" filter="url(#webGlow)">
          <animate attributeName="stroke-dashoffset" from="0" to="10" dur="2.8s" repeatCount="indefinite" />
        </line>
        
        {/* Diagonal connections */}
        <line x1="150" y1="100" x2="350" y2="250" stroke="#00D9FF" strokeWidth="1" opacity="0.2" strokeDasharray="5,5" filter="url(#webGlow)">
          <animate attributeName="stroke-dashoffset" from="0" to="10" dur="3.5s" repeatCount="indefinite" />
        </line>
        <line x1="400" y1="120" x2="600" y2="280" stroke="#3B82F6" strokeWidth="1" opacity="0.2" strokeDasharray="5,5" filter="url(#webGlow)">
          <animate attributeName="stroke-dashoffset" from="0" to="10" dur="3s" repeatCount="indefinite" />
        </line>
        <line x1="650" y1="100" x2="850" y2="270" stroke="#8B5CF6" strokeWidth="1" opacity="0.2" strokeDasharray="5,5" filter="url(#webGlow)">
          <animate attributeName="stroke-dashoffset" from="0" to="10" dur="2.7s" repeatCount="indefinite" />
        </line>
        <line x1="900" y1="130" x2="1050" y2="250" stroke="#00D9FF" strokeWidth="1" opacity="0.2" strokeDasharray="5,5" filter="url(#webGlow)">
          <animate attributeName="stroke-dashoffset" from="0" to="10" dur="3.2s" repeatCount="indefinite" />
        </line>
        
        {/* Middle layer connections */}
        <line x1="200" y1="400" x2="400" y2="420" stroke="#3B82F6" strokeWidth="1" opacity="0.3" strokeDasharray="5,5" filter="url(#webGlow)">
          <animate attributeName="stroke-dashoffset" from="0" to="10" dur="2.6s" repeatCount="indefinite" />
        </line>
        <line x1="400" y1="420" x2="600" y2="400" stroke="#00D9FF" strokeWidth="1" opacity="0.3" strokeDasharray="5,5" filter="url(#webGlow)">
          <animate attributeName="stroke-dashoffset" from="0" to="10" dur="2.9s" repeatCount="indefinite" />
        </line>
        <line x1="600" y1="400" x2="800" y2="430" stroke="#8B5CF6" strokeWidth="1" opacity="0.3" strokeDasharray="5,5" filter="url(#webGlow)">
          <animate attributeName="stroke-dashoffset" from="0" to="10" dur="3.1s" repeatCount="indefinite" />
        </line>
        <line x1="800" y1="430" x2="1000" y2="400" stroke="#3B82F6" strokeWidth="1" opacity="0.3" strokeDasharray="5,5" filter="url(#webGlow)">
          <animate attributeName="stroke-dashoffset" from="0" to="10" dur="2.4s" repeatCount="indefinite" />
        </line>
        
        {/* Lower connections */}
        <line x1="150" y1="650" x2="350" y2="680" stroke="#00D9FF" strokeWidth="1" opacity="0.3" strokeDasharray="5,5" filter="url(#webGlow)">
          <animate attributeName="stroke-dashoffset" from="0" to="10" dur="2.7s" repeatCount="indefinite" />
        </line>
        <line x1="350" y1="680" x2="550" y2="650" stroke="#3B82F6" strokeWidth="1" opacity="0.3" strokeDasharray="5,5" filter="url(#webGlow)">
          <animate attributeName="stroke-dashoffset" from="0" to="10" dur="3.3s" repeatCount="indefinite" />
        </line>
        <line x1="550" y1="650" x2="750" y2="670" stroke="#8B5CF6" strokeWidth="1" opacity="0.3" strokeDasharray="5,5" filter="url(#webGlow)">
          <animate attributeName="stroke-dashoffset" from="0" to="10" dur="2.5s" repeatCount="indefinite" />
        </line>
        <line x1="750" y1="670" x2="950" y2="650" stroke="#00D9FF" strokeWidth="1" opacity="0.3" strokeDasharray="5,5" filter="url(#webGlow)">
          <animate attributeName="stroke-dashoffset" from="0" to="10" dur="3.4s" repeatCount="indefinite" />
        </line>
        
        {/* Vertical connections */}
        <line x1="250" y1="100" x2="280" y2="700" stroke="#3B82F6" strokeWidth="1" opacity="0.15" strokeDasharray="5,5" filter="url(#webGlow)">
          <animate attributeName="stroke-dashoffset" from="0" to="10" dur="4s" repeatCount="indefinite" />
        </line>
        <line x1="600" y1="80" x2="620" y2="720" stroke="#00D9FF" strokeWidth="1" opacity="0.15" strokeDasharray="5,5" filter="url(#webGlow)">
          <animate attributeName="stroke-dashoffset" from="0" to="10" dur="4.5s" repeatCount="indefinite" />
        </line>
        <line x1="950" y1="100" x2="970" y2="700" stroke="#8B5CF6" strokeWidth="1" opacity="0.15" strokeDasharray="5,5" filter="url(#webGlow)">
          <animate attributeName="stroke-dashoffset" from="0" to="10" dur="4.2s" repeatCount="indefinite" />
        </line>
        
        {/* Network nodes - More scattered and varied */}
        {/* Top layer nodes */}
        <circle cx="100" cy="150" r="5" fill="url(#nodeGradient1)" filter="url(#webGlow)">
          <animate attributeName="r" values="5;8;5" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;1;0.8" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="300" cy="150" r="4" fill="url(#nodeGradient2)" filter="url(#webGlow)">
          <animate attributeName="r" values="4;7;4" dur="2.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="500" cy="180" r="6" fill="url(#nodeGradient3)" filter="url(#webGlow)">
          <animate attributeName="r" values="6;9;6" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;1;0.8" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="700" cy="150" r="4" fill="url(#nodeGradient1)" filter="url(#webGlow)">
          <animate attributeName="r" values="4;7;4" dur="2.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="900" cy="180" r="5" fill="url(#nodeGradient4)" filter="url(#webGlow)">
          <animate attributeName="r" values="5;8;5" dur="2.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;1;0.8" dur="2.8s" repeatCount="indefinite" />
        </circle>
        <circle cx="1100" cy="150" r="4" fill="url(#nodeGradient2)" filter="url(#webGlow)">
          <animate attributeName="r" values="4;7;4" dur="3.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="3.2s" repeatCount="indefinite" />
        </circle>
        
        {/* Additional scattered nodes - top area */}
        <circle cx="180" cy="100" r="3" fill="url(#nodeGradient5)" filter="url(#webGlow)">
          <animate attributeName="r" values="3;6;3" dur="2.3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2.3s" repeatCount="indefinite" />
        </circle>
        <circle cx="420" cy="90" r="4" fill="url(#nodeGradient1)" filter="url(#webGlow)">
          <animate attributeName="r" values="4;7;4" dur="2.7s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2.7s" repeatCount="indefinite" />
        </circle>
        <circle cx="820" cy="110" r="3" fill="url(#nodeGradient3)" filter="url(#webGlow)">
          <animate attributeName="r" values="3;6;3" dur="3.1s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;1;0.6" dur="3.1s" repeatCount="indefinite" />
        </circle>
        <circle cx="1050" cy="95" r="4" fill="url(#nodeGradient2)" filter="url(#webGlow)">
          <animate attributeName="r" values="4;7;4" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2.4s" repeatCount="indefinite" />
        </circle>
        
        {/* Middle layer nodes */}
        <circle cx="200" cy="400" r="5" fill="url(#nodeGradient2)" filter="url(#webGlow)">
          <animate attributeName="r" values="5;8;5" dur="2.6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;1;0.8" dur="2.6s" repeatCount="indefinite" />
        </circle>
        <circle cx="400" cy="420" r="6" fill="url(#nodeGradient1)" filter="url(#webGlow)">
          <animate attributeName="r" values="6;9;6" dur="2.9s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;1;0.8" dur="2.9s" repeatCount="indefinite" />
        </circle>
        <circle cx="600" cy="400" r="4" fill="url(#nodeGradient3)" filter="url(#webGlow)">
          <animate attributeName="r" values="4;7;4" dur="3.1s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="3.1s" repeatCount="indefinite" />
        </circle>
        <circle cx="800" cy="430" r="5" fill="url(#nodeGradient4)" filter="url(#webGlow)">
          <animate attributeName="r" values="5;8;5" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;1;0.8" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <circle cx="1000" cy="400" r="4" fill="url(#nodeGradient2)" filter="url(#webGlow)">
          <animate attributeName="r" values="4;7;4" dur="2.7s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2.7s" repeatCount="indefinite" />
        </circle>
        
        {/* Additional scattered nodes - middle area */}
        <circle cx="120" cy="350" r="3" fill="url(#nodeGradient5)" filter="url(#webGlow)">
          <animate attributeName="r" values="3;6;3" dur="2.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2.8s" repeatCount="indefinite" />
        </circle>
        <circle cx="320" cy="380" r="4" fill="url(#nodeGradient1)" filter="url(#webGlow)">
          <animate attributeName="r" values="4;7;4" dur="3.3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="3.3s" repeatCount="indefinite" />
        </circle>
        <circle cx="520" cy="360" r="3" fill="url(#nodeGradient3)" filter="url(#webGlow)">
          <animate attributeName="r" values="3;6;3" dur="2.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="720" cy="390" r="4" fill="url(#nodeGradient2)" filter="url(#webGlow)">
          <animate attributeName="r" values="4;7;4" dur="3.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="3.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="920" cy="370" r="3" fill="url(#nodeGradient4)" filter="url(#webGlow)">
          <animate attributeName="r" values="3;6;3" dur="2.9s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2.9s" repeatCount="indefinite" />
        </circle>
        <circle cx="1080" cy="385" r="4" fill="url(#nodeGradient1)" filter="url(#webGlow)">
          <animate attributeName="r" values="4;7;4" dur="3.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="3.4s" repeatCount="indefinite" />
        </circle>
        
        {/* Bottom layer nodes */}
        <circle cx="150" cy="650" r="5" fill="url(#nodeGradient1)" filter="url(#webGlow)">
          <animate attributeName="r" values="5;8;5" dur="3.3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;1;0.8" dur="3.3s" repeatCount="indefinite" />
        </circle>
        <circle cx="350" cy="680" r="4" fill="url(#nodeGradient2)" filter="url(#webGlow)">
          <animate attributeName="r" values="4;7;4" dur="2.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="550" cy="650" r="6" fill="url(#nodeGradient3)" filter="url(#webGlow)">
          <animate attributeName="r" values="6;9;6" dur="3.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;1;0.8" dur="3.4s" repeatCount="indefinite" />
        </circle>
        <circle cx="750" cy="670" r="4" fill="url(#nodeGradient4)" filter="url(#webGlow)">
          <animate attributeName="r" values="4;7;4" dur="2.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2.8s" repeatCount="indefinite" />
        </circle>
        <circle cx="950" cy="650" r="5" fill="url(#nodeGradient2)" filter="url(#webGlow)">
          <animate attributeName="r" values="5;8;5" dur="3.1s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;1;0.8" dur="3.1s" repeatCount="indefinite" />
        </circle>
        
        {/* Additional scattered nodes - bottom area */}
        <circle cx="250" cy="700" r="3" fill="url(#nodeGradient5)" filter="url(#webGlow)">
          <animate attributeName="r" values="3;6;3" dur="2.6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2.6s" repeatCount="indefinite" />
        </circle>
        <circle cx="480" cy="720" r="4" fill="url(#nodeGradient1)" filter="url(#webGlow)">
          <animate attributeName="r" values="4;7;4" dur="3.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="3.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="680" cy="710" r="3" fill="url(#nodeGradient3)" filter="url(#webGlow)">
          <animate attributeName="r" values="3;6;3" dur="2.7s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2.7s" repeatCount="indefinite" />
        </circle>
        <circle cx="880" cy="695" r="4" fill="url(#nodeGradient2)" filter="url(#webGlow)">
          <animate attributeName="r" values="4;7;4" dur="3.6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="3.6s" repeatCount="indefinite" />
        </circle>
        <circle cx="1050" cy="705" r="3" fill="url(#nodeGradient4)" filter="url(#webGlow)">
          <animate attributeName="r" values="3;6;3" dur="2.9s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2.9s" repeatCount="indefinite" />
        </circle>
      </svg>

      {/* Glowing Orbs */}
      <div className="absolute inset-0">
        <div className="absolute w-[500px] h-[500px] bg-[#00D9FF]/20 rounded-full blur-3xl top-10 -left-48 animate-pulse"></div>
        <div className="absolute w-[500px] h-[500px] bg-[#3B82F6]/20 rounded-full blur-3xl bottom-10 -right-48 animate-pulse delay-1000"></div>
        <div className="absolute w-80 h-80 bg-[#8B5CF6]/10 rounded-full blur-3xl top-1/2 left-1/3 animate-pulse delay-500"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <Badge variant="outline" className="border-[#00D9FF]/40 bg-[#00D9FF]/10 text-[#00D9FF] hover:bg-[#00D9FF]/20 px-4 py-2 text-sm font-semibold">
              <Zap className="w-4 h-4 mr-2" />
              Automation Architect • Prompt Engineer • n8n Specialist
            </Badge>

            <h1 className="text-6xl md:text-8xl font-black text-white leading-tight tracking-tight">
              Do You Even{' '}
              <span className="bg-gradient-to-r from-[#00D9FF] via-[#00D9FF] to-[#3B82F6] text-transparent bg-clip-text animate-pulse drop-shadow-[0_0_30px_rgba(0,217,255,0.8)]">
                Automate?
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-[#94A3B8] leading-relaxed font-light">
              End-to-end workflow architecture that connects your entire business ecosystem. 
              <span className="text-[#00D9FF] font-semibold"> AI-powered, bulletproof, and built for scale.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-[#00D9FF] to-[#3B82F6] text-[#0A0E27] hover:shadow-2xl hover:shadow-[#00D9FF]/50 hover:scale-105 transition-all duration-300 text-lg font-bold group"
              >
                <a
                  href="https://calendar.app.google/QHYhkQFQPLpQ7USr8"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book 30 Min With Me
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </a>
              </Button>
              <Button
                onClick={() => scrollToSection('tech-stack')}
                variant="outline"
                size="lg"
                className="border-2 border-[#00D9FF] text-[#00D9FF] hover:bg-[#00D9FF]/10 hover:border-[#3B82F6] text-lg font-bold"
              >
                <Sparkles className="mr-2" size={20} />
                Explore Stack
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-6 pt-12">
              <div className="group bg-gradient-to-br from-[#1E3A8A]/40 to-[#0A0E27]/60 backdrop-blur border border-[#00D9FF]/30 rounded-2xl p-6 hover:border-[#00D9FF]/60 hover:shadow-xl hover:shadow-[#00D9FF]/20 hover:-translate-y-2 transition-all duration-300">
                <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-[#00D9FF] to-[#3B82F6] text-transparent bg-clip-text">
                  500+
                </div>
                <div className="text-sm text-[#94A3B8] mt-2 font-medium">Workflows Built</div>
              </div>
              <div className="group bg-gradient-to-br from-[#1E3A8A]/40 to-[#0A0E27]/60 backdrop-blur border border-[#3B82F6]/30 rounded-2xl p-6 hover:border-[#3B82F6]/60 hover:shadow-xl hover:shadow-[#3B82F6]/20 hover:-translate-y-2 transition-all duration-300">
                <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-transparent bg-clip-text">
                  20+
                </div>
                <div className="text-sm text-[#94A3B8] mt-2 font-medium">Platforms</div>
              </div>
              <div className="group bg-gradient-to-br from-[#1E3A8A]/40 to-[#0A0E27]/60 backdrop-blur border border-[#10B981]/30 rounded-2xl p-6 hover:border-[#10B981]/60 hover:shadow-xl hover:shadow-[#10B981]/20 hover:-translate-y-2 transition-all duration-300 flex flex-col items-center justify-center">
                <Network size={40} className="text-[#10B981] mb-2 group-hover:scale-110 transition-transform" />
                <div className="text-sm text-[#94A3B8] text-center font-medium">AI-Powered</div>
              </div>
            </div>
          </div>

          {/* Right Visual - Enhanced Network Diagram */}
          <div className="hidden lg:flex items-center justify-center relative">
            <div className="relative w-full h-[550px] p-10 group overflow-hidden">
              
              <svg className="w-full h-full relative z-10" viewBox="0 0 400 500">
                <defs>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="5" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="strongGlow">
                    <feGaussianBlur stdDeviation="8" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.8" />
                  </linearGradient>
                  <radialGradient id="centerGlow">
                    <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#00D9FF" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Outer rings */}
                <circle cx="200" cy="250" r="120" fill="none" stroke="#00D9FF" strokeWidth="1" opacity="0.1" />
                <circle cx="200" cy="250" r="140" fill="none" stroke="#3B82F6" strokeWidth="1" opacity="0.08" />
                
                {/* Center Hub with enhanced glow */}
                <circle cx="200" cy="250" r="100" fill="url(#centerGlow)" />
                <circle cx="200" cy="250" r="100" fill="none" stroke="url(#lineGradient)" strokeWidth="2" opacity="0.5" strokeDasharray="4,4">
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 200 250"
                    to="360 200 250"
                    dur="20s"
                    repeatCount="indefinite"
                  />
                </circle>

                {/* Connected Nodes with logos */}
                {[
                  { cx: 200, cy: 70, label: 'n8n', logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d9/N8n_logo.png', color: '#00D9FF', size: 45 },
                  { cx: 350, cy: 140, label: 'Slack', logo: 'https://cdn-icons-png.flaticon.com/512/5968/5968872.png', color: '#3B82F6', size: 42 },
                  { cx: 370, cy: 270, label: 'Monday.com', logo: 'https://images.seeklogo.com/logo-png/39/2/monday-logo-png_seeklogo-394605.png', color: '#3B82F6', size: 42 },
                  { cx: 310, cy: 410, label: 'Supabase', logo: 'https://logo.svgcdn.com/logos/supabase-icon.png', color: '#10B981', size: 42 },
                  { cx: 90, cy: 410, label: 'ClickUp', logo: 'https://images.seeklogo.com/logo-png/38/2/clickup-symbol-logo-png_seeklogo-389754.png', color: '#F59E0B', size: 42 },
                  { cx: 30, cy: 270, label: 'Salesforce', logo: 'https://logo.svgcdn.com/logos/salesforce.png', color: '#8B5CF6', size: 42 },
                  { cx: 50, cy: 140, label: 'Zapier', logo: 'https://logo.svgcdn.com/logos/zapier-icon.png', color: '#EC4899', size: 42 },
                ].map((node, idx) => (
                  <g key={idx} className="cursor-pointer" style={{ animation: `pulse 3s ease-in-out ${idx * 0.3}s infinite` }}>
                    {/* Connection lines with gradient */}
                    <line
                      x1="200"
                      y1="250"
                      x2={node.cx}
                      y2={node.cy}
                      stroke="url(#lineGradient)"
                      strokeWidth="2.5"
                      opacity="0.6"
                      strokeDasharray="8,4"
                      filter="url(#glow)"
                    >
                      <animate
                        attributeName="stroke-dashoffset"
                        from="0"
                        to="24"
                        dur="2s"
                        repeatCount="indefinite"
                      />
                    </line>
                    
                    {/* Node outer glow */}
                    <circle cx={node.cx} cy={node.cy} r={node.size + 8} fill={node.color} opacity="0.15" filter="url(#glow)" />
                    
                    {/* Node background - lighter */}
                    <circle cx={node.cx} cy={node.cy} r={node.size} fill="#1E3A8A" opacity="0.6" />
                    
                    {/* Node border with strong glow */}
                    <circle 
                      cx={node.cx} 
                      cy={node.cy} 
                      r={node.size} 
                      fill="none" 
                      stroke={node.color} 
                      strokeWidth="3" 
                      opacity="0.9" 
                      filter="url(#strongGlow)"
                    />
                    
                    {/* Logo image */}
                    <foreignObject
                      x={node.cx - 25}
                      y={node.cy - 25}
                      width="50"
                      height="50"
                    >
                      <div className="flex items-center justify-center w-full h-full">
                        <img
                          src={node.logo}
                          alt={node.label}
                          className="w-9 h-9 object-contain"
                          style={{ filter: 'brightness(1.2) drop-shadow(0 0 8px rgba(0, 217, 255, 0.5))' }}
                        />
                      </div>
                    </foreignObject>
                  </g>
                ))}

                {/* Center Node with enhanced effects */}
                <circle cx="200" cy="250" r="55" fill="#00D9FF" opacity="0.15" />
                <circle cx="200" cy="250" r="55" fill="none" stroke="#00D9FF" strokeWidth="4" opacity="1" filter="url(#strongGlow)">
                  <animate attributeName="r" values="55;58;55" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0.7;1" dur="2s" repeatCount="indefinite" />
                </circle>
                
                {/* Center icon with glow */}
                <circle cx="200" cy="250" r="45" fill="#00D9FF" opacity="0.3" />
                <TrendingUp x="175" y="225" width="50" height="50" stroke="white" strokeWidth="3" filter="url(#glow)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
