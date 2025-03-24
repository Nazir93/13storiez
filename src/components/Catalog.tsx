'use client';

import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import Loader from "./Loader"; // Ваш компонент Loader

// Интерфейс для продукта
interface Product {
  id: number;
  title: string;
  price: string;
  images: string[];
  videos: string[];
  colors: string[];
  sizes: string[];
}

interface CatalogProps {
  selectedCategoryId: number | null; // ID выбранной категории
  filters: Record<string, string>; // Фильтры
}

const Catalog: React.FC<CatalogProps> = ({ selectedCategoryId, filters }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        let url = selectedCategoryId
          ? `/api/products?categoryId=${selectedCategoryId}`
          : "/api/products";

        const filterParams = new URLSearchParams(
          Object.fromEntries(
            Object.entries(filters).filter(([, value]) => value)
          )
        ).toString();

        if (filterParams) {
          url += `&${filterParams}`;
        }

        console.log("URL для загрузки продуктов:", url);

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Ошибка при загрузке данных");
        }

        const data: Product[] = await response.json();

        const sanitizedData = data.map((product) => ({
          ...product,
          images: product.images || [],
          videos: product.videos || [],
          colors: product.colors || [],
          sizes: product.sizes || [],
        }));

        setProducts(sanitizedData);
      } catch (error) {
        console.error("Ошибка загрузки данных каталога:", error);
        setError("Не удалось загрузить данные. Попробуйте позже.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [selectedCategoryId, filters]);

  if (loading) {
    return <Loader />; // Отображение Loader
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  if (products.length === 0) {
    return <p className="text-center text-gray-500">Нет товаров, соответствующих вашему запросу.</p>;
  }

  return (
    <div className="container mx-auto px-4 py-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          id={String(product.id)}
          title={product.title}
          price={product.price}
          images={product.images}
          colors={product.colors}
        />
      ))}
    </div>
  );
};

export default Catalog;
