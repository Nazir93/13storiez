'use client';

import React, { useEffect, useState } from "react";

interface FiltersProps {
  categoryId: string | null; // ID выбранной категории
  onFilterChange: (filters: Record<string, string>) => void; // Callback для передачи выбранных фильтров
}

const Filters: React.FC<FiltersProps> = ({ categoryId, onFilterChange }) => {
  const [filters, setFilters] = useState<Record<string, string[]>>({}); // Доступные фильтры
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string>>({}); // Выбранные фильтры
  const [loading, setLoading] = useState<boolean>(false); // Флаг загрузки
  const [error, setError] = useState<string | null>(null); // Ошибка загрузки

  useEffect(() => {
    // Если категории нет, сбрасываем фильтры
    if (!categoryId) {
      setFilters({});
      setSelectedFilters({});
      return;
    }

    const fetchFilters = async () => {
      setLoading(true); // Устанавливаем флаг загрузки
      setError(null); // Сбрасываем ошибки перед запросом

      try {
        // Делаем запрос к API
        const response = await fetch(`/api/filters/${categoryId}`);
        if (!response.ok) {
          throw new Error(`Ошибка загрузки фильтров: ${response.status}`);
        }

        const data = await response.json();

        // Проверяем, что данные соответствуют ожидаемому формату
        if (typeof data !== "object" || Array.isArray(data)) {
          throw new Error("Некорректный формат данных фильтров");
        }

        setFilters(data); // Устанавливаем фильтры
      } catch (err) {
        console.error("Ошибка загрузки фильтров:", err);
        setError("Ошибка загрузки фильтров. Попробуйте позже.");
      } finally {
        setLoading(false); // Убираем флаг загрузки
      }
    };

    fetchFilters();
  }, [categoryId]);

  const handleFilterChange = (type: string, value: string) => {
    const updatedFilters = { ...selectedFilters, [type]: value }; // Обновляем выбранные фильтры
    setSelectedFilters(updatedFilters);
    onFilterChange(updatedFilters); // Передаем обновленные фильтры в родительский компонент
  };

  if (!categoryId) {
    return <p>Выберите категорию для отображения фильтров.</p>;
  }

  if (loading) {
    return <p>Загрузка фильтров...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  // Если фильтров нет
  if (Object.keys(filters).length === 0) {
    return <p className="text-gray-500">Фильтры для этой категории отсутствуют.</p>;
  }

  return (
    <div className="filters flex items-center gap-4 px-6 py-4 border-b border-gray-300 bg-white mt-16">
      {Object.keys(filters).map((type) => (
        <div key={type} className="filter-group">
          <label className="sr-only">{type}</label>
          <select
            className="appearance-none border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            onChange={(e) => handleFilterChange(type, e.target.value)}
          >
            <option value="">{type}</option>
            {filters[type].map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </div>
      ))}

      {/* Дополнительный фильтр сортировки */}
      <div className="filter-group">
        <label className="sr-only">Сортировка</label>
        <select
          className="appearance-none border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          onChange={(e) => console.log("Выбрана сортировка:", e.target.value)}
        >
          <option value="">По умолчанию</option>
          <option value="price-asc">Цена: по возрастанию</option>
          <option value="price-desc">Цена: по убыванию</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
