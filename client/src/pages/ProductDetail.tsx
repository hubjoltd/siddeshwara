import { useState } from "react";
import { useProduct } from "@/hooks/use-electricals";
import { PageTransition } from "@/components/PageTransition";
import { useLocation } from "wouter";
import { ArrowLeft, Phone, MessageCircle, Mail, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { motion } from "framer-motion";

export default function ProductDetail() {
  const [, setLocation] = useLocation();
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  // Get product ID from URL
  const url = new URL(window.location.href);
  const productId = parseInt(url.searchParams.get("id") || "0");
  
  const { data: product, isLoading } = useProduct(productId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    // Simulate form submission (in real app, send to backend)
    console.log("Enquiry submitted:", formData);
    
    // Show success message
    const message = `Hi, I'm interested in ${product?.name}. Name: ${formData.name}, Phone: ${formData.phone}, Email: ${formData.email}. ${formData.message}`;
    const encoded = encodeURIComponent(message);
    
    // Open WhatsApp with prefilled message
    window.open(`https://wa.me/919876543210?text=${encoded}`, "_blank");
    
    setFormData({ name: "", phone: "", email: "", message: "" });
    setEnquiryOpen(false);
    setSubmitting(false);
  };

  if (isLoading) {
    return (
      <PageTransition>
        <div className="container mx-auto px-4 py-6">
          <div className="h-96 bg-muted animate-pulse rounded-2xl" />
        </div>
      </PageTransition>
    );
  }

  if (!product) {
    return (
      <PageTransition>
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-muted-foreground">Product not found</p>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="container mx-auto px-4 py-6 pb-32">
        {/* Back Button */}
        <button
          onClick={() => setLocation("/products")}
          className="mb-6 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Products</span>
        </button>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl bg-muted"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4">
              {product.inStock ? (
                <div className="bg-green-500/90 backdrop-blur text-white px-3 py-1 rounded-full flex items-center gap-2 shadow-lg font-bold text-sm">
                  <CheckCircle2 size={16} /> IN STOCK
                </div>
              ) : (
                <div className="bg-red-500/90 backdrop-blur text-white px-3 py-1 rounded-full flex items-center gap-2 shadow-lg font-bold text-sm">
                  <XCircle size={16} /> OUT OF STOCK
                </div>
              )}
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="flex flex-col"
          >
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-3 text-foreground">
              {product.name}
            </h1>

            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              {product.description}
            </p>

            {/* Price */}
            <div className="mb-8 p-4 rounded-2xl bg-primary/10 border border-primary/20">
              <p className="text-muted-foreground text-sm mb-1">Price Range</p>
              <p className="text-3xl font-bold text-primary font-display">
                {product.priceRange || "Contact for Quote"}
              </p>
            </div>

            {/* Specifications */}
            {product.specifications && Object.keys(product.specifications).length > 0 && (
              <Card className="p-6 mb-8 border-0 shadow-lg bg-card rounded-2xl">
                <h3 className="font-display font-bold text-lg mb-4">Specifications</h3>
                <div className="space-y-3">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
                      <span className="text-muted-foreground font-medium">{key}</span>
                      <span className="font-bold text-foreground">{String(value)}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="space-y-3 mt-auto">
              {/* Call Button */}
              <a href="tel:+919876543210" className="block w-full">
                <Button className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 text-lg">
                  <Phone className="w-5 h-5" />
                  Call Now
                </Button>
              </a>

              {/* Enquiry Form Button */}
              <Dialog open={enquiryOpen} onOpenChange={setEnquiryOpen}>
                <DialogTrigger asChild>
                  <Button className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 text-lg">
                    <Mail className="w-5 h-5" />
                    Send Enquiry
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Send Enquiry for {product.name}</DialogTitle>
                  </DialogHeader>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Your Name</label>
                      <Input
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="rounded-lg h-10 bg-card border-border"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">Phone Number</label>
                      <Input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                        className="rounded-lg h-10 bg-card border-border"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">Email</label>
                      <Input
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="rounded-lg h-10 bg-card border-border"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1">Message</label>
                      <Textarea
                        placeholder="Tell us more about your requirements..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="rounded-lg bg-card border-border min-h-24"
                      />
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setEnquiryOpen(false)}
                        className="flex-1 rounded-lg"
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        disabled={submitting}
                        className="flex-1 rounded-lg bg-primary hover:bg-primary/90"
                      >
                        {submitting ? "Sending..." : "Send via WhatsApp"}
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>

              {/* WhatsApp Direct */}
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="block w-full">
                <Button variant="outline" className="w-full h-14 border-green-500/30 hover:bg-green-50 dark:hover:bg-green-950/30 text-foreground font-bold rounded-xl flex items-center justify-center gap-2 text-lg">
                  <MessageCircle className="w-5 h-5 text-green-500" />
                  Chat on WhatsApp
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
