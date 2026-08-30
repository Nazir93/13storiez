"use client";

import React, { useEffect, useState, useDeferredValue, startTransition } from "react";
import ProductCard from "./ProductCard";
import { apiFetch, unwrapList } from "@/lib/api";

type SearchProduct = {
  id: number | string;
  title: string;
  price: string | number;
  oldPrice?: string | number;
  images?: string[];
  colors?: string[];
};

const popularSearches = ["Ботинки", "Кофта", "Пуховик", "Платье"];

const SearchModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [products, setProducts] = useState<SearchProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const controller = new AbortController();
    const q = deferredQuery.trim();

    const run = async () => {
      setLoading(true);
      setError(null);
      try {
        const path = q
          ? `/api/products?q=${encodeURIComponent(q)}&limit=12`
          : `/api/products?limit=12`;
        const data = await apiFetch<SearchProduct[] | { items: SearchProduct[] }>(
          path,
          { signal: controller.signal }
        );
        startTransition(() => {
          setProducts(unwrapList(data));
        });
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        setError("Не удалось загрузить результаты поиска");
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(run, 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [deferredQuery, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col md:flex-row">
      <div className="w-full md:w-3/4 p-6 overflow-y-auto">
        <h2 className="text-lg font-semibold mb-4">
          {query.trim() ? "Результаты поиска" : "Вам могут понравиться"}
        </h2>
        {loading && <p className="text-sm text-gray-500 mb-4">Поиск...</p>}
        {error && <p className="text-sm text-red-500 mb-4">{error}</p>}
        {!loading && !error && products.length === 0 && (
          <p className="text-sm text-gray-500">Ничего не найдено</p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => (
            <ProductCard
              key={String(product.id)}
              id={String(product.id)}
              images={product.images || []}
              title={product.title}
              price={String(product.price)}
              oldPrice={
                product.oldPrice != null ? String(product.oldPrice) : undefined
              }
              colors={product.colors || []}
            />
          ))}
        </div>
      </div>

      <div className="w-full md:w-1/4 border-t md:border-t-0 md:border-l border-gray-300 p-6">
        <div className="flex items-center justify-between mb-6 gap-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск"
            autoFocus
            className="w-full bg-gray-100 rounded px-4 py-2 focus:outline-none text-sm"
          />
          <button
            type="button"
            onClick={onClose}
            className="text-gray-700 text-sm whitespace-nowrap"
          >
            Закрыть
          </button>
        </div>

        <div className="mb-6">
          <h3 className="text-sm font-semibold mb-2">Популярные запросы</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            {popularSearches.map((term) => (
              <li key={term}>
                <button
                  type="button"
                  className="hover:underline"
                  onClick={() => setQuery(term)}
                >
                  {term}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
