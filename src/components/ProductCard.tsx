'use client';

import React from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface ProductCardProps {
  id: string;
  images: string[];
  title: string;
  price: string;
  colors?: string[];
  oldPrice?: string;
  isSale?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  images,
  title,
  price,
  oldPrice,
  colors = [],
  isSale = false,
}) => {
  const router = useRouter();

  const handleCardClick = () => {
    router.push(`/product/${String(id)}`); // Приводим id к строке
  };

  // Нормализуем пути изображений
  const normalizeImagePath = (path: string) => {
    return path.startsWith('/') ? path : `/${path}`;
  };

  return (
    <div
      className="bg-white overflow-hidden cursor-pointer shadow-md rounded-lg"
      onClick={handleCardClick}
    >
      {/* Изображение */}
      <div className="relative">
        <Image
          src={images.length > 0 ? normalizeImagePath(images[0]) : '/images/placeholder.jpg'}
          alt={title}
          width={500}
          height={300}
          className="w-full h-full object-cover"
          priority
        />

        {(isSale || (oldPrice && +oldPrice > +price)) && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
            Sale
          </span>
        )}

        {/* Иконка закладки */}
        <button
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 bg-white p-1 rounded-full shadow"
          aria-label="Добавить в избранное"
          onClick={(e) => {
            e.stopPropagation(); // Останавливаем всплытие клика
            alert("Добавлено в избранное");
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
          </svg>
        </button>
      </div>

      {/* Информация о товаре */}
      <div className="p-4">
        {/* Название продукта */}
        <h3 className="text-sm font-medium text-gray-800 truncate">{title}</h3>

        {/* Цена */}
        <div className="flex items-center space-x-2 mt-1">
          <p className="text-sm text-gray-900 font-bold">{price}</p>
          {oldPrice && +oldPrice > +price && (
            <>
              <p className="text-sm line-through text-gray-500">{oldPrice}</p>
              <p className="text-xs text-red-500">
                -{Math.round(((+oldPrice - +price) / +oldPrice) * 100)}%
              </p>
            </>
          )}
        </div>

        {/* Цветовые кружки */}
        {colors.length > 0 ? (
          <div className="flex items-center space-x-2 mt-2">
            {colors.map((color, index) => (
              <span
                key={index}
                className="w-4 h-4 rounded-full border border-gray-300"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        ) : (
          <p className="text-xs text-gray-500 mt-2">Цвета не указаны</p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
