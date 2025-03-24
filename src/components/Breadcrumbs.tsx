"use client";

import React from "react";
import { usePathname } from "next/navigation";

const Breadcrumbs = () => {
  const pathname = usePathname(); // Получаем текущий путь, например: "/category/product-name"

  // Разбиваем путь на части
  const pathSegments = pathname.split("/").filter((segment) => segment);

  return (
    <nav className="text-sm text-gray-600 mt-4 ml-4">
      {/* Генерация "крошек" */}
      {pathSegments.map((segment, index) => {
        const isLast = index === pathSegments.length - 1; // Последний элемент

        return (
          <span key={index}>
            {!isLast ? (
              <a
                href={`/${pathSegments.slice(0, index + 1).join("/")}`} // Создаем ссылку на предыдущие страницы
                className="hover:text-gray-800 cursor-pointer"
              >
                {decodeURIComponent(segment)} {/* Расшифровка текста из URL */}
              </a>
            ) : (
              <span className="text-gray-800 font-semibold">
                {decodeURIComponent(segment)} {/* Последний сегмент пути */}
              </span>
            )}
            {!isLast && <span className="mx-2 text-gray-400">/</span>} {/* Разделитель */}
          </span>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;
