import { Link, useLocation } from "wouter";
import { Home, ShoppingBag, Wrench, IndianRupee, Phone } from "lucide-react";
import { motion } from "framer-motion";

export function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/products", label: "Shop", icon: ShoppingBag },
    { href: "/services", label: "Services", icon: Wrench },
    { href: "/rates", label: "Rates", icon: IndianRupee },
    { href: "/contact", label: "Contact", icon: Phone },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-border z-50 pb-safe">
      <div className="flex justify-around items-center px-2 py-3 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href} className="flex-1">
              <div className="flex flex-col items-center gap-1 cursor-pointer group relative">
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute -top-3 w-8 h-1 bg-primary rounded-full shadow-[0_0_10px_rgba(234,179,8,0.5)]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <item.icon
                  size={24}
                  className={`transition-colors duration-300 ${
                    isActive
                      ? "text-primary fill-primary/10"
                      : "text-muted-foreground group-hover:text-foreground"
                  }`}
                  strokeWidth={isActive ? 2.5 : 2}
                />
                <span
                  className={`text-[10px] font-medium transition-colors duration-300 ${
                    isActive ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {item.label}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
