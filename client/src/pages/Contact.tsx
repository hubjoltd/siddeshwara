import { PageTransition } from "@/components/PageTransition";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Contact() {
  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-8 pb-32">
        <h1 className="text-3xl font-display font-bold mb-6 text-center">Get in Touch</h1>

        <div className="grid gap-6 max-w-2xl mx-auto">
          {/* Quick Action Buttons */}
          <div className="grid gap-4 md:grid-cols-3">
            <a href="tel:+919876543210" className="block w-full">
              <Button className="w-full h-auto py-6 flex flex-col items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl shadow-lg shadow-blue-500/20">
                <Phone className="w-8 h-8" />
                <span className="font-bold text-lg">Call Now</span>
              </Button>
            </a>
            
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="block w-full">
              <Button className="w-full h-auto py-6 flex flex-col items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-2xl shadow-lg shadow-green-500/20">
                <MessageCircle className="w-8 h-8" />
                <span className="font-bold text-lg">WhatsApp</span>
              </Button>
            </a>
            
            <a href="mailto:info@siddeshwara.com" className="block w-full">
              <Button className="w-full h-auto py-6 flex flex-col items-center gap-2 bg-slate-700 hover:bg-slate-800 text-white rounded-2xl shadow-lg shadow-slate-500/20">
                <Mail className="w-8 h-8" />
                <span className="font-bold text-lg">Email</span>
              </Button>
            </a>
          </div>

          {/* Info Card */}
          <Card className="p-6 border-0 shadow-lg bg-card rounded-3xl mt-4">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="text-primary w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg font-display">Visit Our Shop</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    #123, Main Market Road, <br/>
                    Near Bus Stand, Bengaluru - 560001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Clock className="text-primary w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg font-display">Opening Hours</h3>
                  <div className="text-muted-foreground grid grid-cols-2 gap-x-8 gap-y-1 text-sm mt-1">
                    <span>Mon - Sat:</span>
                    <span className="font-medium text-foreground">9:00 AM - 9:00 PM</span>
                    <span>Sunday:</span>
                    <span className="font-medium text-foreground">10:00 AM - 2:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Map */}
          <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white dark:border-card h-64 md:h-80 bg-muted">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.989710328766!2d77.5945627!3d12.9715987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1709900000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>

          {/* Privacy Policy Link */}
          <div className="text-center mt-12 pt-6 border-t border-border/50">
            <p className="text-sm text-muted-foreground mb-3">
              We respect your privacy
            </p>
            <a 
              href="/privacy"
              className="text-primary hover:underline font-medium transition-colors"
              data-testid="link-privacy-policy"
            >
              Read Our Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
