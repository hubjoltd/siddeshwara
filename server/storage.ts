import { db } from "./db";
import {
  categories, products, services, priceList,
  type Category, type Product, type Service, type PriceItem
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getCategories(): Promise<Category[]>;
  getProducts(categoryId?: number): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  getServices(): Promise<Service[]>;
  getPriceList(): Promise<PriceItem[]>;
  seedData(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories);
  }

  async getProducts(categoryId?: number): Promise<Product[]> {
    if (categoryId) {
      return await db.select().from(products).where(eq(products.categoryId, categoryId));
    }
    return await db.select().from(products);
  }

  async getProduct(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async getServices(): Promise<Service[]> {
    return await db.select().from(services);
  }

  async getPriceList(): Promise<PriceItem[]> {
    return await db.select().from(priceList);
  }

  async seedData(): Promise<void> {
    const existingcats = await this.getCategories();
    if (existingcats.length > 0) return;

    // Seed Categories - using reliable image service
    const cats = await db.insert(categories).values([
      { name: "Wiring & Cables", slug: "wiring", image: "https://picsum.photos/400/300?random=1" },
      { name: "Switches & Sockets", slug: "switches", image: "https://picsum.photos/400/300?random=2" },
      { name: "Lighting", slug: "lighting", image: "https://picsum.photos/400/300?random=3" },
      { name: "Fans & Cooling", slug: "fans", image: "https://picsum.photos/400/300?random=4" },
    ]).returning();

    // Seed Products with reliable images
    await db.insert(products).values([
      { 
        categoryId: cats[0].id, 
        name: "Finolex Copper Wire 2.5mm", 
        description: "Premium quality copper wiring for safe and reliable electrical connections.", 
        priceRange: "₹2,500 - ₹3,000",
        image: "https://picsum.photos/500/500?random=5",
        specifications: { "Length": "90m", "Material": "Pure Copper", "Rating": "1100V" }
      },
      { 
        categoryId: cats[0].id, 
        name: "Havells FRLS Cable 1.5mm", 
        description: "Fire resistant low smoke cable for enhanced safety.", 
        priceRange: "₹1,800 - ₹2,200",
        image: "https://picsum.photos/500/500?random=6",
        specifications: { "Length": "80m", "Type": "FRLS", "Rating": "1100V" }
      },
      { 
        categoryId: cats[1].id, 
        name: "Anchor Roma Switch 1-Way", 
        description: "Smooth and durable modular switch with long lifespan.", 
        priceRange: "₹45 - ₹60",
        image: "https://picsum.photos/500/500?random=7",
        specifications: { "Type": "1 Way", "Current": "6A", "Color": "White" }
      },
      { 
        categoryId: cats[1].id, 
        name: "Anchor Roma Socket 2-Pin", 
        description: "Safe and certified electrical socket for all devices.", 
        priceRange: "₹60 - ₹80",
        image: "https://picsum.photos/500/500?random=8",
        specifications: { "Type": "2-Pin", "Current": "6A", "Color": "White" }
      },
      { 
        categoryId: cats[2].id, 
        name: "Philips 9W LED Bulb Cool Day Light", 
        description: "Energy-efficient LED bulb with excellent brightness and long lifespan.", 
        priceRange: "₹90 - ₹110",
        image: "https://picsum.photos/500/500?random=9",
        specifications: { "Power": "9W", "Base": "B22", "Lumens": "900lm" },
        inStock: true
      },
      { 
        categoryId: cats[2].id, 
        name: "Orpat 5W LED Bulb Warm White", 
        description: "Perfect for ambient lighting with warm color temperature.", 
        priceRange: "₹65 - ₹85",
        image: "https://picsum.photos/500/500?random=10",
        specifications: { "Power": "5W", "Base": "B22", "CCT": "3000K" },
        inStock: true
      },
      { 
        categoryId: cats[2].id, 
        name: "Bajaj CFL 23W Energy Saver", 
        description: "Budget-friendly energy saving bulb with extended life.", 
        priceRange: "₹75 - ₹95",
        image: "https://picsum.photos/500/500?random=11",
        specifications: { "Power": "23W", "Base": "B22", "Life": "8000 hrs" },
        inStock: true
      },
      { 
        categoryId: cats[3].id, 
        name: "Crompton Aura 48-Inch Ceiling Fan", 
        description: "Powerful fan with low noise operation and elegant design.", 
        priceRange: "₹1,800 - ₹2,200",
        image: "https://picsum.photos/500/500?random=12",
        specifications: { "Size": "48 inches", "Blades": "3", "Speed": "5+Off" },
        inStock: true
      },
      { 
        categoryId: cats[3].id, 
        name: "Orient Electric Alto 1200mm Fan", 
        description: "High-speed fan suitable for large rooms with smooth operation.", 
        priceRange: "₹1,500 - ₹1,800",
        image: "https://picsum.photos/500/500?random=13",
        specifications: { "Size": "1200mm", "Type": "Ceiling", "Speed": "3-Speed" },
        inStock: true
      },
    ]);

    // Seed Services
    await db.insert(services).values([
      { name: "House Wiring", description: "Complete electrical wiring for new construction and house renovation projects.", icon: "Zap" },
      { name: "Fan Installation", description: "Professional installation of ceiling fans with perfect balance and safety.", icon: "Wind" },
      { name: "Switch & Socket Work", description: "Installation and replacement of switches, sockets, and circuit breakers.", icon: "Grid" },
      { name: "Lighting Installation", description: "Decorative and functional lighting setup for homes and commercial spaces.", icon: "Lightbulb" },
      { name: "Appliance Repair", description: "Repair services for fans, mixers, water pumps, and other electrical appliances.", icon: "Wrench" },
      { name: "Maintenance Service", description: "Regular maintenance and inspection of electrical systems for safety.", icon: "Hammer" },
    ]);

    // Seed Price List
    await db.insert(priceList).values([
      { name: "Fan Installation", category: "Labor", price: "₹200 - ₹300", unit: "per fan" },
      { name: "Tube Light Fitting", category: "Labor", price: "₹100 - ₹150", unit: "per light" },
      { name: "Switch Installation", category: "Labor", price: "₹150 - ₹200", unit: "per switch" },
      { name: "Socket Installation", category: "Labor", price: "₹150 - ₹200", unit: "per socket" },
      { name: "MCB Replacement", category: "Labor", price: "₹200 - ₹300", unit: "per unit" },
      { name: "Complete House Wiring", category: "Labor", price: "₹80 - ₹120", unit: "per sq ft" },
      { name: "1.5mm Wire Coil", category: "Material", price: "₹1,800 - ₹2,000", unit: "90m approx" },
      { name: "2.5mm Wire Coil", category: "Material", price: "₹2,800 - ₹3,200", unit: "90m approx" },
      { name: "Anchor Roma Switch", category: "Material", price: "₹45 - ₹65", unit: "each" },
      { name: "LED Bulb 9W", category: "Material", price: "₹90 - ₹120", unit: "each" },
    ]);
  }
}

export const storage = new DatabaseStorage();
