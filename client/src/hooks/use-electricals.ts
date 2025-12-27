import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

// Categories
export function useCategories() {
  return useQuery({
    queryKey: [api.categories.list.path],
    queryFn: async () => {
      const res = await fetch(api.categories.list.path);
      if (!res.ok) throw new Error("Failed to fetch categories");
      return api.categories.list.responses[200].parse(await res.json());
    },
  });
}

// Products
export function useProducts(categoryId?: string) {
  return useQuery({
    queryKey: [api.products.list.path, categoryId],
    queryFn: async () => {
      const url = categoryId 
        ? buildUrl(api.products.list.path) + `?categoryId=${categoryId}` 
        : api.products.list.path;
      
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch products");
      return api.products.list.responses[200].parse(await res.json());
    },
  });
}

export function useProduct(id: number) {
  return useQuery({
    queryKey: [api.products.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.products.get.path, { id });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch product");
      return api.products.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

// Services
export function useServices() {
  return useQuery({
    queryKey: [api.services.list.path],
    queryFn: async () => {
      const res = await fetch(api.services.list.path);
      if (!res.ok) throw new Error("Failed to fetch services");
      return api.services.list.responses[200].parse(await res.json());
    },
  });
}

// Price List
export function usePriceList() {
  return useQuery({
    queryKey: [api.priceList.list.path],
    queryFn: async () => {
      const res = await fetch(api.priceList.list.path);
      if (!res.ok) throw new Error("Failed to fetch price list");
      return api.priceList.list.responses[200].parse(await res.json());
    },
  });
}
