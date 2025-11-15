import { Linkedin, Github, Twitter, Sparkles, Mail, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0E27] border-t border-[#00D9FF]/20 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#00D9FF] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#8B5CF6] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center">
              <img
                src="/logo-with-text.png"
                alt="DoYouEven.AI Logo"
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="text-[#94A3B8] leading-relaxed max-w-md">
              Automation that actually works. Building end-to-end workflow architectures that connect your entire business ecosystem.
            </p>
            <Badge variant="outline" className="border-[#00D9FF]/40 bg-[#00D9FF]/10 text-[#00D9FF]">
              COO at Synapticlabs.ai
            </Badge>
            
            {/* Social Links */}
            <div className="flex space-x-3 pt-4">
              <a
                href="https://www.linkedin.com/in/pesicuros/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-[#00D9FF]/10 border border-[#00D9FF]/20 text-[#00D9FF] hover:bg-[#00D9FF]/20 hover:border-[#00D9FF]/40 hover:scale-110 transition-all"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/UroPesic"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[#3B82F6] hover:bg-[#3B82F6]/20 hover:border-[#3B82F6]/40 hover:scale-110 transition-all"
              >
                <Github size={20} />
              </a>
              <a
                href="https://twitter.com/UroPesic"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 text-[#8B5CF6] hover:bg-[#8B5CF6]/20 hover:border-[#8B5CF6]/40 hover:scale-110 transition-all"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4 text-lg">Quick Links</h4>
            <div className="space-y-3">
              <button
                onClick={() => scrollToSection('services')}
                className="block text-[#94A3B8] hover:text-[#00D9FF] transition-colors font-medium"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('tech-stack')}
                className="block text-[#94A3B8] hover:text-[#00D9FF] transition-colors font-medium"
              >
                Tech Stack
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="block text-[#94A3B8] hover:text-[#00D9FF] transition-colors font-medium"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block text-[#94A3B8] hover:text-[#00D9FF] transition-colors font-medium"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Connect Section */}
          <div>
            <h4 className="text-white font-bold mb-4 text-lg">Connect</h4>
            <div className="space-y-3">
              <a
                href="https://calendar.app.google/QHYhkQFQPLpQ7USr8"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-[#94A3B8] hover:text-[#00D9FF] transition-colors group font-medium"
              >
                <Calendar size={16} className="group-hover:scale-110 transition-transform" />
                <span>Book 30 Min Call</span>
              </a>
              <a
                href="mailto:hello@doyoueven.ai"
                className="flex items-center space-x-2 text-[#94A3B8] hover:text-[#00D9FF] transition-colors group font-medium"
              >
                <Mail size={16} className="group-hover:scale-110 transition-transform" />
                <span>Email</span>
              </a>
              <a
                href="https://www.linkedin.com/in/pesicuros/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-[#94A3B8] hover:text-[#00D9FF] transition-colors group font-medium"
              >
                <Linkedin size={16} className="group-hover:scale-110 transition-transform" />
                <span>LinkedIn</span>
              </a>
            </div>

            {/* CTA Button */}
            <div className="mt-6">
              <Button
                asChild
                size="sm"
                className="w-full bg-gradient-to-r from-[#00D9FF] to-[#3B82F6] text-white hover:shadow-lg hover:shadow-[#00D9FF]/50 hover:scale-105 transition-all duration-300 font-bold"
              >
                <a
                  href="https://calendar.app.google/QHYhkQFQPLpQ7USr8"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book Now
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#00D9FF]/20 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-[#94A3B8]">
            © {currentYear} DoYouEven.AI | <span className="text-[#00D9FF]">Uros Pesic</span>
          </p>
          <div className="flex space-x-6 text-sm text-[#94A3B8]">
            <a href="#" className="hover:text-[#00D9FF] transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-[#00D9FF] transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
