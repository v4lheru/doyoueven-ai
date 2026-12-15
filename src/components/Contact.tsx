import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Calendar, MessageSquare } from "lucide-react";

export const Contact = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Ready to Automate Your Success?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Let's discuss how automation can transform your business operations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          <Card className="text-center hover:shadow-[0_0_30px_hsl(var(--primary)/0.2)] transition-all bg-card/50 backdrop-blur border-border/50">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Email Consultation</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Get detailed project proposals and estimates via email
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-[0_0_30px_hsl(var(--primary)/0.2)] transition-all bg-card/50 backdrop-blur border-border/50">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Schedule a Call</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Book a free 30-minute strategy session to discuss your needs
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-[0_0_30px_hsl(var(--primary)/0.2)] transition-all bg-card/50 backdrop-blur border-border/50">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Quick Chat</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Have a quick question? Reach out for immediate assistance
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Button 
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_30px_hsl(var(--primary)/0.3)] hover:shadow-[0_0_40px_hsl(var(--primary)/0.5)] transition-all"
          >
            <Mail className="mr-2 h-5 w-5" />
            Get In Touch
          </Button>
        </div>
      </div>
    </section>
  );
};
