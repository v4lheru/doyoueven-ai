import { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0A0E27]/95 backdrop-blur-xl shadow-lg border-b border-[#00D9FF]/20' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('hero')}
            className="group flex items-center space-x-3 hover:opacity-80 transition-opacity"
          >
            <img
              src="/logo-with-text.png"
              alt="DoYouEven.AI Logo"
              className="h-10 w-auto object-contain"
            />
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('services')}
              className="text-white hover:text-[#00D9FF] transition-colors relative group font-medium"
            >
              Services
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#00D9FF] to-[#3B82F6] group-hover:w-full transition-all duration-300"></span>
            </button>
            <button
              onClick={() => scrollToSection('tech-stack')}
              className="text-white hover:text-[#00D9FF] transition-colors relative group font-medium"
            >
              Tech Stack
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#00D9FF] to-[#3B82F6] group-hover:w-full transition-all duration-300"></span>
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-white hover:text-[#00D9FF] transition-colors relative group font-medium"
            >
              About
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#00D9FF] to-[#3B82F6] group-hover:w-full transition-all duration-300"></span>
            </button>
            <Button
              asChild
              className="bg-gradient-to-r from-[#00D9FF] to-[#3B82F6] text-white hover:shadow-lg hover:shadow-[#00D9FF]/50 hover:scale-105 transition-all duration-300 font-bold"
            >
              <a
                href="https://calendar.app.google/QHYhkQFQPLpQ7USr8"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book 30 Min
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-2 hover:bg-[#00D9FF]/10 rounded-lg transition-colors"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0A0E27]/98 backdrop-blur-xl border-t border-[#00D9FF]/20 shadow-2xl">
          <div className="px-6 py-6 space-y-4">
            <button
              onClick={() => scrollToSection('services')}
              className="block w-full text-left text-white hover:text-[#00D9FF] hover:bg-[#00D9FF]/10 transition-all py-3 px-4 rounded-lg font-medium"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('tech-stack')}
              className="block w-full text-left text-white hover:text-[#00D9FF] hover:bg-[#00D9FF]/10 transition-all py-3 px-4 rounded-lg font-medium"
            >
              Tech Stack
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left text-white hover:text-[#00D9FF] hover:bg-[#00D9FF]/10 transition-all py-3 px-4 rounded-lg font-medium"
            >
              About
            </button>
            <Button
              asChild
              className="w-full bg-gradient-to-r from-[#00D9FF] to-[#3B82F6] text-white hover:shadow-lg hover:shadow-[#00D9FF]/50 transition-all duration-300 font-bold"
              size="lg"
            >
              <a
                href="https://calendar.app.google/QHYhkQFQPLpQ7USr8"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book 30 Min
              </a>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
