'use client';

import React, { useEffect, useState } from "react";

interface MenuItem {
  id: number;
  label: string;
  type?: string; // 'category' или 'subcategory'
}

interface MenuData {
  mainMenu: MenuItem[];
  secondaryMenu: MenuItem[];
}

const Menu = ({ onCategorySelect }: { onCategorySelect: (categoryId: number) => void }) => {
  const [menuData, setMenuData] = useState<MenuData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        const response = await fetch("/api/menu");
        if (!response.ok) {
          throw new Error(`Ошибка: ${response.status}`);
        }
        const data: MenuData = await response.json();
        console.log("Данные меню:", data); // Отладочный вывод
        setMenuData(data);
      } catch (err) {
        console.error("Ошибка загрузки меню:", err);
        setError("Ошибка загрузки данных меню.");
      } finally {
        setLoading(false);
      }
    };

    fetchMenuData();
  }, []);

  if (loading) {
    return <p>Загрузка меню...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  if (!menuData) {
    return <p>Данные меню отсутствуют</p>;
  }

  return (
    <aside className="w-80 bg-white p-6 border-r border-white">
      <ul className="space-y-4">
        {/* Основное меню */}
        {menuData.mainMenu.map((item) => (
          <li
            key={item.id}
            onClick={() => {
              console.log("Выбранная категория:", item.id); // Отладочный вывод
              onCategorySelect(item.id);
            }}
            className={`${
              item.type === "category"
                ? "font-medium text-base text-gray-900"
                : "text-sm text-gray-700"
            } cursor-pointer hover:text-red-600`}
          >
            {item.label}
          </li>
        ))}
      </ul>

      <hr className="my-6 border-white" />

      <ul className="space-y-4">
        {/* Второстепенное меню */}
        {menuData.secondaryMenu.map((item) => (
          <li key={item.id} className="text-sm text-gray-700 cursor-pointer hover:text-red-600">
            {item.label}
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Menu;
