import { pgTable, text, serial, integer, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Categories for products
export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  image: text("image"), // URL to category image
});

// Products catalog
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  categoryId: integer("category_id").notNull(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  specifications: jsonb("specifications").$type<Record<string, string>>().default({}),
  priceRange: text("price_range"), // e.g. "₹500 - ₹1000"
  image: text("image"),
  inStock: boolean("in_stock").default(true),
});

// Services offered
export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(), // Lucide icon name
});

// Price Reference List
export const priceList = pgTable("price_list", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(), // Item or Service name
  category: text("category").notNull(), // e.g. "Wiring", "Switches", "Labor"
  price: text("price").notNull(), // e.g. "₹150"
  unit: text("unit").notNull(), // e.g. "per point", "each"
});

// Schemas
export const insertCategorySchema = createInsertSchema(categories);
export const insertProductSchema = createInsertSchema(products);
export const insertServiceSchema = createInsertSchema(services);
export const insertPriceItemSchema = createInsertSchema(priceList);

export type Category = typeof categories.$inferSelect;
export type Product = typeof products.$inferSelect;
export type Service = typeof services.$inferSelect;
export type PriceItem = typeof priceList.$inferSelect;
