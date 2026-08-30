"use client";

import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import Loader from "./Loader";
import { apiFetch, unwrapList } from "@/lib/api";

interface Product {
  id: number;
  title: string;
  price: string | number;
  oldPrice?: string | number;
  images: string[];
  videos: string[];
  colors: string[];
  sizes: string[];
}

interface CatalogProps {
  selectedCategory: string | null;
  filters: Record<string, string>;
}

const ALLOWED_FILTER_KEYS = new Set(["size", "color", "price", "sort"]);

const Catalog: React.FC<CatalogProps> = ({ selectedCategory, filters }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const query = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
          if (value && ALLOWED_FILTER_KEYS.has(key)) {
            query.set(key, value);
          }
        });

        if (selectedCategory) {
          query.set("category", selectedCategory);
        }

        const qs = query.toString();
        const path = qs ? `/api/products?${qs}` : "/api/products";

        const data = await apiFetch<
          Product[] | { items: Product[]; total?: number }
        >(path, { signal: controller.signal });

        const list = unwrapList(data).map((product) => ({
          ...product,
          images: product.images || [],
          videos: product.videos || [],
          colors: product.colors || [],
          sizes: product.sizes || [],
        }));

        setProducts(list);
        setTotal(
          !Array.isArray(data) && typeof data.total === "number"
            ? data.total
            : list.length
        );
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        setError("Не удалось загрузить данные. Попробуйте позже.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
    return () => controller.abort();
  }, [selectedCategory, filters]);

  if (loading) return <Loader compact />;
  if (error) return <p className="text-center text-red-500 p-8">{error}</p>;
  if (products.length === 0) {
    return (
      <p className="text-center text-gray-500 p-8">
        Нет товаров, соответствующих вашему запросу.
      </p>
    );
  }

  return (
    <div className="px-4 py-6">
      <p className="text-xs text-gray-500 mb-4 px-2">Найдено: {total}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={String(product.id)}
            title={product.title}
            price={String(product.price)}
            oldPrice={
              product.oldPrice != null ? String(product.oldPrice) : undefined
            }
            images={product.images}
            colors={product.colors}
          />
        ))}
      </div>
    </div>
  );
};

export default Catalog;
