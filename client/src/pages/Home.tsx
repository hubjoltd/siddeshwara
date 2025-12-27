import { PageTransition } from "@/components/PageTransition";
import { useCategories } from "@/hooks/use-electricals";
import { Link } from "wouter";
import { ArrowRight, Star, Zap, ShieldCheck, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { data: categories, isLoading } = useCategories();

  return (
    <PageTransition>
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-foreground text-white rounded-b-[2.5rem] shadow-2xl mb-8">
        <div className="absolute inset-0 z-0 opacity-40">
           {/* electrical store shop interior */}
          <img 
            src="https://images.unsplash.com/photo-1558402529-d2638a7023e9?q=80&w=2070&auto=format&fit=crop" 
            alt="Electrical Shop"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        </div>

        <div className="relative z-10 px-6 py-12 pt-16 flex flex-col items-center text-center">
          <div className="bg-primary/20 backdrop-blur-sm border border-primary/30 p-3 rounded-full mb-4">
            <Zap className="w-8 h-8 text-primary fill-primary" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-display font-extrabold mb-3 tracking-tight">
            Siddeshwara <span className="text-primary">Electricals</span>
          </h1>
          <p className="text-gray-300 text-lg mb-8 max-w-xs mx-auto leading-relaxed">
            Your trusted partner for all electrical needs, components, and services.
          </p>
          
          <div className="flex gap-4 w-full justify-center">
            <Link href="/products">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl shadow-lg shadow-primary/25">
                Browse Shop
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="bg-white/10 hover:bg-white/20 border-white/20 text-white backdrop-blur rounded-xl">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Features Stats */}
        <div className="grid grid-cols-2 gap-4 mb-10">
          <div className="bg-white dark:bg-card p-4 rounded-2xl shadow-sm border border-border/50 flex flex-col items-center text-center">
            <ShieldCheck className="w-8 h-8 text-secondary mb-2" />
            <h3 className="font-bold text-foreground">Quality Parts</h3>
            <p className="text-xs text-muted-foreground">Certified products</p>
          </div>
          <div className="bg-white dark:bg-card p-4 rounded-2xl shadow-sm border border-border/50 flex flex-col items-center text-center">
            <Phone className="w-8 h-8 text-primary mb-2" />
            <h3 className="font-bold text-foreground">24/7 Support</h3>
            <p className="text-xs text-muted-foreground">Always available</p>
          </div>
        </div>

        {/* Categories Section */}
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-2xl font-bold font-display">Categories</h2>
            <p className="text-muted-foreground text-sm">Find what you need</p>
          </div>
          <Link href="/products" className="text-primary text-sm font-semibold flex items-center hover:underline">
            View All <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 bg-muted animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories?.slice(0, 6).map((cat) => (
              <Link key={cat.id} href={`/products?category=${cat.id}`}>
                <div className="group relative overflow-hidden rounded-2xl aspect-[4/3] bg-card border border-border shadow-sm cursor-pointer">
                  {cat.image ? (
                    <img 
                      src={cat.image} 
                      alt={cat.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full bg-secondary/5 flex items-center justify-center">
                      <Zap className="w-8 h-8 text-secondary/30" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-0 left-0 p-3">
                    <h3 className="text-white font-bold text-sm md:text-base leading-tight">{cat.name}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-12 mb-6 bg-gradient-to-r from-secondary to-blue-600 rounded-3xl p-6 text-white shadow-lg shadow-blue-500/25 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl font-bold font-display mb-2">Need Installation?</h2>
            <p className="text-blue-100 mb-6 text-sm max-w-xs">Our expert electricians are ready to help with installation and repairs.</p>
            <Link href="/services">
              <Button className="bg-white text-secondary hover:bg-blue-50 border-0 font-bold rounded-xl shadow-md">
                View Services
              </Button>
            </Link>
          </div>
          <Zap className="absolute -right-4 -bottom-4 w-32 h-32 text-white/10 rotate-12" />
        </div>
      </div>
    </PageTransition>
  );
}
