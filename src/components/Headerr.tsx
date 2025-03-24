'use client';

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Bars2Icon,
  MagnifyingGlassIcon,
  BookmarkIcon,
  ShoppingCartIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import SearchModal from "./SearchModal"; // Импортируем модальное окно поиска
import { useRouter } from "next/navigation"; // Импортируем useRouter для навигации

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false); // Состояние для модального окна поиска
  const router = useRouter(); // Инициализируем useRouter

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-white border-b border-gray-300 h-16 flex items-center">
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Гамбургер меню */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            className="text-black"
          >
            <Bars2Icon className="h-6 w-6" />
          </button>

          {/* Логотип */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <Link href="/">
              <Image
                src="/logo-dark.png" // Черный логотип
                alt="Logo"
                width={90}
                height={90}
                className="object-contain"
              />
            </Link>
          </div>

          {/* Иконки справа */}
          <div className="flex items-center gap-4">
            <button
              className="text-black transition-colors"
              onClick={() => setIsSearchOpen(true)} // Открываем модальное окно поиска
            >
              <MagnifyingGlassIcon className="h-6 w-6" />
            </button>
            <button className="text-black transition-colors">
              <BookmarkIcon className="h-6 w-6" />
            </button>
            <button className="text-black transition-colors">
              <ShoppingCartIcon className="h-6 w-6" />
            </button>
            <button
              className="text-black transition-colors"
              onClick={() => router.push("/user/login")} // Переход на страницу входа
            >
              <UserIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Модальное окно поиска */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)} // Закрываем модальное окно
      />
    </>
  );
};

export default Header;

