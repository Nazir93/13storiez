'use client';

import React from "react";

const StoreSection = () => {
  const regions = [
    {
      name: "Россия",
      image: "/images/dubai.jpg",
      link: "/stores/russia",
    },
    {
      name: "Дубай",
      image: "/images/russia.webp",
      link: "/stores/dubai",
    },
  ];

  return (
    <div className="text-black py-12 bg-white">
      <h2 className="text-3xl font-bold text-center mb-6">Магазины</h2>

      {/* Сетка регионов */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
        {regions.map((region, index) => (
          <a
            key={index}
            href={region.link}
            className="relative group block overflow-hidden shadow-md"
          >
            {/* Изображение региона */}
            <img
              src={region.image}
              alt={region.name}
              className="w-full h-80 object-cover"
            />
            {/* Название региона */}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <p className="text-white text-2xl font-bold">{region.name}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default StoreSection;
