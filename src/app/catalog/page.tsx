'use client';

import React, { useState } from "react";
import Headerr from "@/components/Headerr";
import Menu from "@/components/Menu";
import Catalog from "@/components/Catalog";
import Filters from "@/components/Filters";

const CatalogPage = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null); // ID категории
  const [filters, setFilters] = useState<Record<string, string>>({}); // Храним выбранные фильтры

  const handleCategorySelect = (categoryId: number) => {
    console.log("Выбранная категория:", categoryId);
    setSelectedCategoryId(categoryId);
    setFilters({}); // Сбрасываем фильтры при смене категории
  };

  const handleFilterChange = (updatedFilters: Record<string, string>) => {
    console.log("Обновленные фильтры:", updatedFilters);
    setFilters(updatedFilters); // Обновляем состояние фильтров
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Верхний хедер */}
      <Headerr />

      {/* Основной контент */}
      <div className="flex flex-row flex-grow">
        {/* Меню категорий */}
        <Menu onCategorySelect={handleCategorySelect} />

        {/* Основной контент: фильтры + каталог */}
        <div className="flex-grow">
          {/* Компонент фильтров */}
          <Filters
            categoryId={selectedCategoryId ? selectedCategoryId.toString() : null} // Преобразуем в строку для Filters
            onFilterChange={handleFilterChange}
          />

          {/* Компонент каталога */}
          <Catalog
            selectedCategoryId={selectedCategoryId} // Передаем как число
            filters={filters}
          />
        </div>
      </div>
    </div>
  );
};

export default CatalogPage;
