import { Product } from "@shared/schema";
import { motion } from "framer-motion";
import { Tag, CheckCircle2, XCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [, setLocation] = useLocation();

  const handleClick = () => {
    setLocation(`/product?id=${product.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      onClick={handleClick}
      className="cursor-pointer"
    >
      <Card className="h-full overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col group bg-card">
        <div className="relative aspect-square overflow-hidden bg-muted">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-secondary/5">
              <Tag className="w-12 h-12 text-secondary/20" />
            </div>
          )}
          <div className="absolute top-2 right-2">
            {product.inStock ? (
              <div className="bg-green-500/90 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-sm">
                <CheckCircle2 size={12} /> IN STOCK
              </div>
            ) : (
              <div className="bg-red-500/90 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-sm">
                <XCircle size={12} /> OUT OF STOCK
              </div>
            )}
          </div>
        </div>

        <div className="p-4 flex flex-col flex-grow">
          <h3 className="font-display font-bold text-lg leading-tight mb-2 text-foreground line-clamp-2">
            {product.name}
          </h3>
          
          <p className="text-muted-foreground text-sm line-clamp-2 mb-3 flex-grow">
            {product.description}
          </p>

          <div className="mt-auto space-y-3">
            <div className="flex flex-wrap gap-1">
              {product.specifications &&
                Object.entries(product.specifications).slice(0, 2).map(([key, value]) => (
                  <span
                    key={key}
                    className="text-[10px] bg-muted px-2 py-1 rounded-md text-muted-foreground font-medium"
                  >
                    {key}: {String(value)}
                  </span>
                ))}
            </div>
            
            <div className="flex items-center justify-between pt-2 border-t border-border/50">
              <span className="text-sm font-medium text-muted-foreground">Price</span>
              <span className="text-lg font-bold text-primary font-display">
                {product.priceRange || "Contact for Price"}
              </span>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
