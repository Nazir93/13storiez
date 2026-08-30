"use client";

import React, { useEffect, useState } from "react";
import { apiFetch, ApiError } from "@/lib/api";

interface FiltersProps {
  categoryId: string | null;
  onFilterChange: (filters: Record<string, string>) => void;
}

const FILTER_KEY_MAP: Record<string, string> = {
  размер: "size",
  size: "size",
  sizes: "size",
  цвет: "color",
  color: "color",
  colors: "color",
  цена: "price",
  price: "price",
};

const Filters: React.FC<FiltersProps> = ({ categoryId, onFilterChange }) => {
  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string>>(
    {}
  );
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!categoryId) {
      setFilters({});
      setSelectedFilters({});
      setSort("");
      return;
    }

    const controller = new AbortController();

    const fetchFilters = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await apiFetch<Record<string, string[]>>(
          `/api/filters/${encodeURIComponent(categoryId)}`,
          { signal: controller.signal }
        );

        if (typeof data !== "object" || Array.isArray(data) || data == null) {
          throw new Error("Некорректный формат данных фильтров");
        }

        const normalized: Record<string, string[]> = {};
        Object.entries(data).forEach(([rawKey, values]) => {
          const key = FILTER_KEY_MAP[rawKey.toLowerCase()] || rawKey;
          normalized[key] = values;
        });
        setFilters(normalized);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        if (err instanceof ApiError && err.status === 404) {
          setFilters({});
          return;
        }
        setError("Ошибка загрузки фильтров. Попробуйте позже.");
      } finally {
        setLoading(false);
      }
    };

    fetchFilters();
    return () => controller.abort();
  }, [categoryId]);

  const emitChange = (
    nextSelected: Record<string, string>,
    nextSort: string
  ) => {
    const payload = { ...nextSelected };
    if (nextSort) payload.sort = nextSort;
    onFilterChange(payload);
  };

  const handleFilterChange = (type: string, value: string) => {
    const key = FILTER_KEY_MAP[type.toLowerCase()] || type;
    const updated = { ...selectedFilters };
    if (!value) delete updated[key];
    else updated[key] = value;
    setSelectedFilters(updated);
    emitChange(updated, sort);
  };

  if (!categoryId) {
    return (
      <div className="px-6 py-4 border-b border-gray-200 text-sm text-gray-500">
        Выберите категорию для отображения фильтров.
      </div>
    );
  }

  if (loading) {
    return (
      <div className="px-6 py-4 border-b border-gray-200 text-sm text-gray-500">
        Загрузка фильтров...
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-6 py-4 border-b border-gray-200 text-sm text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="filters flex flex-wrap items-center gap-4 px-6 py-4 border-b border-gray-200 bg-white">
      {Object.keys(filters).length === 0 && (
        <p className="text-sm text-gray-500">
          Фильтры для этой категории отсутствуют.
        </p>
      )}

      {Object.keys(filters).map((type) => (
        <div key={type} className="filter-group">
          <label className="sr-only">{type}</label>
          <select
            className="appearance-none border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
            value={selectedFilters[type] || ""}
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

      <div className="filter-group">
        <label className="sr-only">Сортировка</label>
        <select
          className="appearance-none border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
          value={sort}
          onChange={(e) => {
            const next = e.target.value;
            setSort(next);
            emitChange(selectedFilters, next);
          }}
        >
          <option value="">По умолчанию</option>
          <option value="price-asc">Цена: по возрастанию</option>
          <option value="price-desc">Цена: по убыванию</option>
          <option value="newest">Сначала новые</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
