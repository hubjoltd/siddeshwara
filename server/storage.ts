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

    // Seed Categories
    const cats = await db.insert(categories).values([
      { name: "Wiring & Cables", slug: "wiring", image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=800&q=80" },
      { name: "Switches & Sockets", slug: "switches", image: "https://images.unsplash.com/photo-1556218776-5c54d2417d45?w=800&q=80" },
      { name: "Lighting", slug: "lighting", image: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800&q=80" },
      { name: "Fans & Cooling", slug: "fans", image: "https://images.unsplash.com/photo-1617342610738-95f36e47265f?w=800&q=80" },
    ]).returning();

    // Seed Products
    await db.insert(products).values([
      { 
        categoryId: cats[0].id, 
        name: "Finolex 2.5mm Wire", 
        description: "High quality copper wire for domestic wiring.", 
        priceRange: "₹2500 - ₹3000",
        image: "https://images.unsplash.com/photo-1544724569-5f546fd6dd2d?w=800&q=80",
        specifications: { "Length": "90m", "Material": "Copper", "Rating": "1100V" }
      },
      { 
        categoryId: cats[1].id, 
        name: "Anchor Roma Switch", 
        description: "Modular switch with smooth operation.", 
        priceRange: "₹45 - ₹60",
        image: "https://images.unsplash.com/photo-1561085023-e18987103288?w=800&q=80",
        specifications: { "Type": "1 Way", "Current": "6A", "Color": "White" }
      },
      { 
        categoryId: cats[2].id, 
        name: "Philips 9W LED Bulb", 
        description: "Energy efficient cool day light.", 
        priceRange: "₹90 - ₹110",
        image: "https://images.unsplash.com/photo-1567645064434-72750014e058?w=800&q=80",
        specifications: { "Power": "9W", "Base": "B22", "Lumens": "900lm" }
      }
    ]);

    // Seed Services
    await db.insert(services).values([
      { name: "House Wiring", description: "Complete electrical wiring for new and old houses.", icon: "Zap" },
      { name: "Appliance Repair", description: "Repair services for fans, mixers, and motors.", icon: "Wrench" },
      { name: "Inverter Installation", description: "Setup and maintenance of UPS and inverters.", icon: "Battery" },
      { name: "Lighting Setup", description: "Decorative and functional lighting installation.", icon: "Lightbulb" },
    ]);

    // Seed Price List
    await db.insert(priceList).values([
      { name: "Fan Installation", category: "Labor", price: "₹150", unit: "per fan" },
      { name: "Tube Light Fitting", category: "Labor", price: "₹100", unit: "per light" },
      { name: "MCB Replacement", category: "Labor", price: "₹200", unit: "per unit" },
      { name: "1.5mm Wire Coil", category: "Material", price: "₹1800", unit: "approx" },
    ]);
  }
}

export const storage = new DatabaseStorage();
