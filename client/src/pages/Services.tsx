import { PageTransition } from "@/components/PageTransition";
import { useServices } from "@/hooks/use-electricals";
import * as Icons from "lucide-react";
import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

// Dynamic icon renderer
const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  const Icon = (Icons as unknown as Record<string, LucideIcon>)[name];
  return Icon ? <Icon className={className} /> : <Icons.HelpCircle className={className} />;
};

export default function Services() {
  const { data: services, isLoading } = useServices();

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-8">
        <div className="text-center max-w-lg mx-auto mb-10">
          <h1 className="text-3xl font-display font-bold mb-3">Professional Services</h1>
          <p className="text-muted-foreground">
            From installation to maintenance, our expert electricians handle it all with safety and precision.
          </p>
        </div>

        {isLoading ? (
          <div className="grid gap-4">
            {[1, 2, 3].map(i => <div key={i} className="h-24 bg-muted animate-pulse rounded-xl" />)}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {services?.map((service, index) => (
              <Card key={service.id} className="p-6 flex items-start gap-4 border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-card rounded-2xl group">
                <div className={`
                  shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center
                  bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20
                  group-hover:scale-110 transition-transform duration-300
                `}>
                  <DynamicIcon name={service.icon} className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-display mb-1 group-hover:text-primary transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        )}
        
        <div className="mt-12 p-6 bg-secondary/10 rounded-2xl border border-secondary/20 text-center">
          <h3 className="font-bold text-lg text-secondary-foreground mb-2">Need a custom quote?</h3>
          <p className="text-sm text-muted-foreground mb-4">We handle large commercial projects and home renovations.</p>
          <a href="/contact" className="inline-block px-6 py-2.5 bg-secondary text-white font-semibold rounded-xl hover:bg-secondary/90 transition-colors">
            Contact Us
          </a>
        </div>
      </div>
    </PageTransition>
  );
}
