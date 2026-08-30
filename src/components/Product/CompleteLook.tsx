"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { apiFetch, ApiError } from "@/lib/api";
import { normalizeMediaUrl } from "@/lib/media";

interface CompleteLookItem {
  id: number;
  images: string[];
  title: string;
  price: string | number;
  colors: string[];
}

interface CompleteLookProps {
  productId: number;
}

const CompleteLook: React.FC<CompleteLookProps> = ({ productId }) => {
  const [items, setItems] = useState<CompleteLookItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchCompleteLook = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await apiFetch<CompleteLookItem[]>(
          `/api/products/${productId}/complete-look`,
          { signal: controller.signal }
        );
        setItems(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        if (err instanceof ApiError && err.status === 404) {
          setItems([]);
          return;
        }
        setError("Ошибка загрузки данных");
      } finally {
        setLoading(false);
      }
    };

    fetchCompleteLook();
    return () => controller.abort();
  }, [productId]);

  if (loading) return <p className="text-sm text-gray-500">Загрузка...</p>;
  if (error) return <p className="text-sm text-red-500">{error}</p>;
  if (!items.length) {
    return <p className="text-sm text-gray-500">Нет связанных товаров.</p>;
  }

  return (
    <div className="complete-look mt-6">
      <h2 className="text-lg font-semibold mb-4 text-black">Весь образ на фото</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/product/${item.id}`}
            className="bg-white shadow rounded-lg overflow-hidden text-center block"
          >
            <Image
              src={normalizeMediaUrl(item.images?.[0])}
              alt={item.title}
              width={250}
              height={300}
              className="w-full h-auto object-cover"
            />
            <div className="p-4">
              <h3 className="text-sm font-medium text-gray-900">{item.title}</h3>
              <p className="text-sm font-bold text-gray-900 mt-1">
                {String(item.price)}
              </p>
              <div className="flex justify-center mt-2 space-x-2">
                {(item.colors || []).map((color, index) => (
                  <span
                    key={`${color}-${index}`}
                    className="w-4 h-4 rounded-full border border-gray-300"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CompleteLook;
