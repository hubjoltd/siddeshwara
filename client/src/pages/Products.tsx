import { useState } from "react";
import { useCategories, useProducts } from "@/hooks/use-electricals";
import { PageTransition } from "@/components/PageTransition";
import { ProductCard } from "@/components/ProductCard";
import { Search, Filter, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export default function Products() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
  
  const { data: categories } = useCategories();
  const { data: products, isLoading } = useProducts(selectedCategory);

  const filteredProducts = products?.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col gap-6">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground">Our Products</h1>
            <p className="text-muted-foreground">High quality electrical components</p>
          </div>

          <div className="flex gap-2">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input 
                placeholder="Search products..." 
                className="pl-9 bg-card border-border shadow-sm rounded-xl h-11"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="h-11 w-11 rounded-xl border-border bg-card shadow-sm shrink-0">
                  <SlidersHorizontal className="w-5 h-5 text-muted-foreground" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="py-6 space-y-4">
                  <div>
                    <h3 className="text-sm font-medium mb-3">Categories</h3>
                    <div className="flex flex-wrap gap-2">
                      <Button 
                        variant={selectedCategory === undefined ? "default" : "outline"} 
                        size="sm"
                        onClick={() => setSelectedCategory(undefined)}
                        className="rounded-full"
                      >
                        All
                      </Button>
                      {categories?.map(cat => (
                        <Button 
                          key={cat.id}
                          variant={selectedCategory === String(cat.id) ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedCategory(String(cat.id))}
                          className="rounded-full"
                        >
                          {cat.name}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Horizontal Category Scroll */}
          <ScrollArea className="w-full whitespace-nowrap pb-2 -mx-4 px-4">
            <div className="flex gap-2">
              <Button 
                variant={selectedCategory === undefined ? "default" : "secondary"} 
                className={`rounded-full px-6 transition-all ${selectedCategory === undefined ? 'shadow-md shadow-primary/20' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
                onClick={() => setSelectedCategory(undefined)}
              >
                All Items
              </Button>
              {categories?.map((cat) => (
                <Button
                  key={cat.id}
                  variant={selectedCategory === String(cat.id) ? "default" : "secondary"}
                  className={`rounded-full px-6 transition-all ${selectedCategory === String(cat.id) ? 'shadow-md shadow-primary/20' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
                  onClick={() => setSelectedCategory(String(cat.id))}
                >
                  {cat.name}
                </Button>
              ))}
            </div>
            <ScrollBar orientation="horizontal" className="hidden" />
          </ScrollArea>

          {/* Products Grid */}
          {isLoading ? (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
               {[1, 2, 3, 4, 5, 6].map((n) => (
                 <div key={n} className="h-80 bg-muted animate-pulse rounded-2xl" />
               ))}
             </div>
          ) : filteredProducts?.length === 0 ? (
            <div className="text-center py-20">
              <div className="bg-muted w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-10 h-10 text-muted-foreground/50" />
              </div>
              <h3 className="font-bold text-lg">No products found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts?.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
