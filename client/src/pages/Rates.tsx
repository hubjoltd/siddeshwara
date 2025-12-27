import { PageTransition } from "@/components/PageTransition";
import { usePriceList } from "@/hooks/use-electricals";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function Rates() {
  const { data: prices, isLoading } = usePriceList();
  const [search, setSearch] = useState("");

  const filteredPrices = prices?.filter(item => 
    item.name.toLowerCase().includes(search.toLowerCase()) || 
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-foreground mb-2">Reference Rates</h1>
          <p className="text-muted-foreground text-sm">
            Approximate pricing for common items and labor. <br/>
            <span className="text-primary font-medium">Prices may vary based on market rates.</span>
          </p>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input 
            placeholder="Search item or category..." 
            className="pl-9 bg-white dark:bg-card rounded-xl border-border shadow-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <Card className="overflow-hidden border-border/50 shadow-md bg-white dark:bg-card rounded-2xl">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead className="w-[180px] font-bold">Category</TableHead>
                  <TableHead className="font-bold">Item Name</TableHead>
                  <TableHead className="text-right font-bold">Est. Price</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  [1, 2, 3, 4, 5].map((i) => (
                    <TableRow key={i}>
                      <TableCell><div className="h-4 w-20 bg-muted animate-pulse rounded" /></TableCell>
                      <TableCell><div className="h-4 w-32 bg-muted animate-pulse rounded" /></TableCell>
                      <TableCell><div className="h-4 w-16 bg-muted animate-pulse rounded ml-auto" /></TableCell>
                    </TableRow>
                  ))
                ) : filteredPrices?.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center py-8 text-muted-foreground">
                      No rates found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredPrices?.map((item) => (
                    <TableRow key={item.id} className="hover:bg-muted/30 transition-colors">
                      <TableCell>
                        <Badge variant="outline" className="bg-secondary/5 text-secondary border-secondary/20 font-normal">
                          {item.category}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell className="text-right font-mono text-foreground/80">
                        {item.price} <span className="text-xs text-muted-foreground">/ {item.unit}</span>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </Card>
        
        <p className="text-xs text-muted-foreground text-center mt-6 italic">
          * Final pricing will be confirmed upon inspection or purchase.
        </p>
      </div>
    </PageTransition>
  );
}
