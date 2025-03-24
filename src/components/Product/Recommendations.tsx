'use client';

import React from "react";
import Image from "next/image";

interface StylistIdeaItem {
  image: string;
  title: string;
  price: string;
  colors: string[];
}

interface StylistIdeasProps {
  items?: StylistIdeaItem[]; // Массив идей
}

const StylistIdeas: React.FC<StylistIdeasProps> = ({ items }) => {
  if (!items || items.length === 0) {
    return <p className="text-gray-500">Нет доступных идей от стилистов.</p>;
  }

  return (
    <div className="stylist-ideas mt-6">
      <h2 className="text-lg font-semibold mb-4 text-black">Возможно вам понравится</h2>
      <div className="grid grid-cols-4 gap-4">
        {items.map((item, index) => (
          <div key={index} className="text-center">
            <div className="relative">
              {/* Используем компонент Image */}
              <Image
                src={item.image}
                alt={item.title}
                width={200} // Ширина изображения
                height={200} // Высота изображения
                className="object-cover"
              />
              <button
                className="absolute top-2 right-2 p-0"
                aria-label="Добавить в избранное"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 text-gray-700"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 21l7-6 7 6V3H5v18z"
                  />
                </svg>
              </button>
            </div>
            <p className="text-sm mt-2 text-gray-700">{item.title}</p>
            <p className="text-sm font-bold text-gray-900">{item.price}</p>
            <div className="flex justify-center mt-1 space-x-1">
              {item.colors.map((color, colorIndex) => (
                <span
                  key={colorIndex}
                  className="w-4 h-4 rounded-full border border-gray-400"
                  style={{ backgroundColor: color }}
                ></span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StylistIdeas;
