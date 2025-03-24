'use client';

import React from "react";
import Image from "next/image";

const Loader: React.FC = () => {
  return (
    <div className="flex justify-center items-center h-screen bg-white">
      <div className="flex flex-col items-center">
        {/* Логотип с анимацией */}
        <Image
          src="/logo.png" // Укажите путь к вашему логотипу
          alt="Loading"
          width={64} // Указываем ширину логотипа
          height={64} // Указываем высоту логотипа
          className="animate-spin" // Анимация вращения
        />
        {/* Текст (опционально) */}
        <p className="mt-4 text-gray-600 text-sm">Загрузка...</p>
      </div>
    </div>
  );
};

export default Loader;
