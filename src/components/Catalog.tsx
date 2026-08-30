"use client";

import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import Loader from "./Loader";
import { apiFetch, unwrapList } from "@/lib/api";

interface Product {
  id: number;
  title: string;
  price: string;
  oldPrice?: string;
  images: string[];
  videos: string[];
  colors: string[];
  sizes: string[];
}

interface CatalogProps {
  selectedCategoryId: number | null;
  filters: Record<string, string>;
}

const Catalog: React.FC<CatalogProps> = ({ selectedCategoryId, filters }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const query = new URLSearchParams(
          Object.fromEntries(
            Object.entries(filters).filter(([, value]) => value)
          )
        );

        if (selectedCategoryId) {
          query.set("category", String(selectedCategoryId));
        }

        const qs = query.toString();
        const path = qs ? `/api/products?${qs}` : "/api/products";

        const data = await apiFetch<Product[] | { items: Product[] }>(path, {
          signal: controller.signal,
        });

        const list = unwrapList(data).map((product) => ({
          ...product,
          images: product.images || [],
          videos: product.videos || [],
          colors: product.colors || [],
          sizes: product.sizes || [],
        }));

        setProducts(list);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        setError("Не удалось загрузить данные. Попробуйте позже.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
    return () => controller.abort();
  }, [selectedCategoryId, filters]);

  if (loading) return <Loader />;
  if (error) return <p className="text-center text-red-500">{error}</p>;
  if (products.length === 0) {
    return (
      <p className="text-center text-gray-500">
        Нет товаров, соответствующих вашему запросу.
      </p>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          id={String(product.id)}
          title={product.title}
          price={String(product.price)}
          oldPrice={product.oldPrice ? String(product.oldPrice) : undefined}
          images={product.images}
          colors={product.colors}
        />
      ))}
    </div>
  );
};

export default Catalog;
