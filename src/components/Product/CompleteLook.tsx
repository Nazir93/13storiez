'use client';

import React, { useEffect, useState } from "react";
import Image from "next/image";

interface CompleteLookItem {
  id: number;
  images: string[]; // Массив изображений
  title: string;
  price: string;
  colors: string[];
}

interface CompleteLookProps {
  productId: number; // ID основного продукта
}

const CompleteLook: React.FC<CompleteLookProps> = ({ productId }) => {
  const [items, setItems] = useState<CompleteLookItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCompleteLook = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/products/${productId}/complete-look`);
        if (!response.ok) {
          throw new Error("Не удалось загрузить данные для Complete Look");
        }
        const data: CompleteLookItem[] = await response.json();
        setItems(data);
      } catch (err) {
        setError("Ошибка загрузки данных");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompleteLook();
  }, [productId]);

  if (loading) {
    return <p>Загрузка...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  if (!items || items.length === 0) {
    return <p className="text-gray-500">Нет связанных товаров.</p>;
  }

  return (
    <div className="complete-look mt-6">
      <h2 className="text-lg font-semibold mb-4 text-black">Весь образ на фото</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow rounded-lg overflow-hidden text-center"
          >
            <Image
              src={item.images[0]?.startsWith("/") ? item.images[0] : `/${item.images[0]}`}
              alt={item.title}
              width={250}
              height={300}
              className="w-full h-auto object-cover"
            />
            <div className="p-4">
              <h3 className="text-sm font-medium text-gray-900">{item.title}</h3>
              <p className="text-sm font-bold text-gray-900 mt-1">{item.price}</p>
              <div className="flex justify-center mt-2 space-x-2">
                {item.colors.map((color, index) => (
                  <span
                    key={index}
                    className="w-4 h-4 rounded-full border border-gray-300"
                    style={{ backgroundColor: color }}
                  ></span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompleteLook;
