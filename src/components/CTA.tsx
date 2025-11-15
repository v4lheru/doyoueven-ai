import { useState } from 'react';
import { Mail, Linkedin, Send, CheckCircle2, Calendar, Sparkles } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function CTA() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitted(true);
      setIsSubmitting(false);
      setFormData({ name: '', email: '', company: '', message: '' });
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="contact"
      className="py-32 bg-gradient-to-br from-[#0A0E27] via-[#1E3A8A] to-[#0A0E27] relative overflow-hidden"
    >
      {/* Glowing Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-[600px] h-[600px] bg-[#00D9FF]/10 rounded-full blur-3xl top-0 left-1/4 animate-pulse"></div>
        <div className="absolute w-[600px] h-[600px] bg-[#3B82F6]/10 rounded-full blur-3xl bottom-0 right-1/4 animate-pulse delay-1000"></div>
        <div className="absolute w-[500px] h-[500px] bg-[#8B5CF6]/10 rounded-full blur-3xl top-1/2 left-1/2 animate-pulse delay-500"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <Badge variant="outline" className="border-[#00D9FF]/40 bg-[#00D9FF]/10 text-[#00D9FF] hover:bg-[#00D9FF]/20 px-4 py-2 text-sm font-semibold">
              <Sparkles className="w-4 h-4 mr-2" />
              Let's Connect
            </Badge>

            <div>
              <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
                Let's Build Something{' '}
                <span className="bg-gradient-to-r from-[#00D9FF] via-[#3B82F6] to-[#8B5CF6] text-transparent bg-clip-text">
                  Extraordinary
                </span>
              </h2>
              <p className="text-xl text-[#94A3B8] mt-6 leading-relaxed">
                Got a messy tech stack? Systems that don't talk? Automation that's more manual than
                automatic? <span className="text-[#00D9FF] font-semibold">Let's fix that.</span>
              </p>
            </div>

            {/* CTA Button */}
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-[#00D9FF] to-[#3B82F6] text-white hover:shadow-2xl hover:shadow-[#00D9FF]/50 hover:scale-105 transition-all duration-300 text-xl font-bold group animate-pulse"
            >
              <a
                href="https://calendar.app.google/QHYhkQFQPLpQ7USr8"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Calendar className="mr-2" size={24} />
                Book 30 Min With Me
              </a>
            </Button>

            <p className="text-sm text-[#94A3B8] flex items-center gap-2">
              <CheckCircle2 size={16} className="text-[#00D9FF]" />
              Free consultation - Let's discuss your automation challenges
            </p>

            {/* Contact Info */}
            <Card className="bg-gradient-to-br from-[#1E3A8A]/40 to-[#0A0E27]/60 border border-[#00D9FF]/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white text-lg">Connect With Me</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <a
                  href="mailto:hello@doyoueven.ai"
                  className="flex items-center space-x-3 text-[#94A3B8] hover:text-[#00D9FF] transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-[#00D9FF]/10 border border-[#00D9FF]/20 group-hover:bg-[#00D9FF]/20 transition-all">
                    <Mail size={20} className="group-hover:scale-110 transition-transform" />
                  </div>
                  <span className="font-medium">hello@doyoueven.ai</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/pesicuros/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 text-[#94A3B8] hover:text-[#00D9FF] transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-[#00D9FF]/10 border border-[#00D9FF]/20 group-hover:bg-[#00D9FF]/20 transition-all">
                    <Linkedin size={20} className="group-hover:scale-110 transition-transform" />
                  </div>
                  <span className="font-medium">linkedin.com/in/pesicuros</span>
                </a>
              </CardContent>
            </Card>
          </div>

          {/* Right Form */}
          <Card className="bg-gradient-to-br from-[#1E3A8A]/40 to-[#0A0E27]/60 border-2 border-[#00D9FF]/30 backdrop-blur-sm hover:border-[#00D9FF]/50 transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-white">Send a Message</CardTitle>
              <CardDescription className="text-[#94A3B8]">
                Or reach out directly via email or LinkedIn
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="flex justify-center mb-4">
                    <div className="p-4 rounded-full bg-[#00D9FF]/20 border border-[#00D9FF]/40">
                      <CheckCircle2 size={64} className="text-[#00D9FF] animate-bounce" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-[#94A3B8] mb-6">I'll get back to you as soon as possible.</p>
                  <Button
                    onClick={() => setIsSubmitted(false)}
                    variant="outline"
                    className="border-[#00D9FF] text-[#00D9FF] hover:bg-[#00D9FF]/10"
                  >
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#1E3A8A]/40 border border-[#00D9FF]/20 rounded-lg px-4 py-3 text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#00D9FF] focus:ring-2 focus:ring-[#00D9FF]/20 transition-all"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#1E3A8A]/40 border border-[#00D9FF]/20 rounded-lg px-4 py-3 text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#00D9FF] focus:ring-2 focus:ring-[#00D9FF]/20 transition-all"
                      placeholder="your.email@company.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-white mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full bg-[#1E3A8A]/40 border border-[#00D9FF]/20 rounded-lg px-4 py-3 text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#00D9FF] focus:ring-2 focus:ring-[#00D9FF]/20 transition-all"
                      placeholder="Your company (optional)"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">
                      What are you trying to automate? *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full bg-[#1E3A8A]/40 border border-[#00D9FF]/20 rounded-lg px-4 py-3 text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#00D9FF] focus:ring-2 focus:ring-[#00D9FF]/20 transition-all resize-none"
                      placeholder="Tell me about your automation challenges..."
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    size="lg"
                    className="w-full bg-gradient-to-r from-[#00D9FF] to-[#3B82F6] text-white hover:shadow-xl hover:shadow-[#00D9FF]/50 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-lg font-bold"
                  >
                    {isSubmitting ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send size={20} className="ml-2" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
