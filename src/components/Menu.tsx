"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";

interface MenuItem {
  id: string | number;
  label: string;
  type?: string;
  category?: string;
  href?: string;
}

interface MenuData {
  mainMenu: MenuItem[];
  secondaryMenu: MenuItem[];
}

const Menu = ({
  onCategorySelect,
  selectedCategory,
}: {
  onCategorySelect: (category: string) => void;
  selectedCategory?: string | null;
}) => {
  const [menuData, setMenuData] = useState<MenuData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const fetchMenuData = async () => {
      try {
        const data = await apiFetch<MenuData>("/api/menu", {
          signal: controller.signal,
        });
        setMenuData(data);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        setError("Ошибка загрузки данных меню.");
      } finally {
        setLoading(false);
      }
    };

    fetchMenuData();
    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <aside className="w-72 shrink-0 bg-white p-6 border-r pt-20">
        <p className="text-sm text-gray-500">Загрузка меню...</p>
      </aside>
    );
  }

  if (error || !menuData) {
    return (
      <aside className="w-72 shrink-0 bg-white p-6 border-r pt-20">
        <p className="text-sm text-red-500">
          {error || "Данные меню отсутствуют"}
        </p>
      </aside>
    );
  }

  return (
    <aside className="w-72 shrink-0 bg-white p-6 border-r pt-20 hidden md:block">
      <ul className="space-y-3">
        <li>
          <button
            type="button"
            onClick={() => onCategorySelect("")}
            className={`text-sm ${
              !selectedCategory
                ? "font-semibold text-black"
                : "text-gray-700 hover:text-black"
            }`}
          >
            Все товары
          </button>
        </li>
        {menuData.mainMenu.map((item) => {
          const categoryKey = String(item.category || item.id);
          const active = selectedCategory === categoryKey;
          return (
            <li key={String(item.id)}>
              <button
                type="button"
                onClick={() => onCategorySelect(categoryKey)}
                className={`text-left w-full ${
                  item.type === "category" ? "text-base" : "text-sm"
                } ${
                  active
                    ? "font-semibold text-black"
                    : "text-gray-700 hover:text-black"
                }`}
              >
                {item.label}
              </button>
            </li>
          );
        })}
      </ul>

      <hr className="my-6 border-gray-200" />

      <ul className="space-y-3">
        {menuData.secondaryMenu.map((item) => (
          <li key={String(item.id)}>
            {item.href ? (
              <Link
                href={item.href}
                className="text-sm text-gray-700 hover:text-black"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-sm text-gray-500">{item.label}</span>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Menu;
