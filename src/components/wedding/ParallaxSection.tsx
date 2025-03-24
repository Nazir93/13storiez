'use client';

import React from "react";

const ParallaxSection = () => {
  return (
    <div className="relative">
      {/* Верхнее изображение */}
      <a
        href="/gift-certificate"
        className="block relative h-screen bg-fixed bg-cover bg-center"
        style={{
          backgroundImage: "url('/wedding/parallax/parallax1.jpg')",
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <h2 className="text-white text-4xl font-bold">Заказ свадебного платья</h2>
        </div>
      </a>

      {/* Нижнее изображение */}
      <a
        href="/gifts"
        className="block relative h-screen bg-fixed bg-cover bg-center"
        style={{
          backgroundImage: "url('/wedding/parallax/parallax.jpg')",
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <h2 className="text-white text-4xl font-bold">Подарки</h2>
        </div>
      </a>

      {/* Стиль параллакса */}
      <style jsx>{`
        .bg-fixed {
          background-attachment: fixed;
        }
      `}</style>
    </div>
  );
};

export default ParallaxSection;
