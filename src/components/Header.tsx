'use client';

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import {
  Bars2Icon,
  MagnifyingGlassIcon,
  BookmarkIcon,
  ShoppingCartIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import SearchModal from "./SearchModal"; // Импортируем SearchModal

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false); // Состояние для модального окна
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const handleNavigation = (path: string) => {
    router.push(path);
    setIsMenuOpen(false);
  };

  const navItems = [
    { label: "Burkini swim", path: "/burkini" },
    { label: "Wedding buro", path: "/wedding" },
    { label: "Home", path: "/" },
    { label: "Menu", path: "/catalog" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          {/* Гамбургер меню и навигация */}
          <div className="flex items-center gap-8">
            <button
              className={`${
                isScrolled ? "text-black" : "text-white"
              } transition-colors`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <Bars2Icon className="h-6 w-6" />
            </button>

            {/* Навигация */}
            <nav
              className={`flex items-center gap-6 ${
                isScrolled ? "text-black" : "text-white"
              }`}
            >
              {navItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => handleNavigation(item.path)}
                  className={`relative pb-2 text-xs ${
                    pathname === item.path
                      ? isScrolled
                        ? "border-b-2 border-black"
                        : "border-b-2 border-white"
                      : "border-b-2 border-transparent"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Логотип */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <Image
              src={isScrolled ? "/logo-dark.png" : "/logo.png"} // Меняем логотип
              alt="Logo"
              width={90}
              height={90}
              className="object-contain"
            />
          </div>

          {/* Иконки справа */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSearchModalOpen(true)} // Открываем модальное окно
              className={`${
                isScrolled ? "text-black" : "text-white"
              } transition-colors`}
              aria-label="Search"
            >
              <MagnifyingGlassIcon className="h-6 w-6" />
            </button>
            <button
              className={`${
                isScrolled ? "text-black" : "text-white"
              } transition-colors`}
            >
              <BookmarkIcon className="h-6 w-6" />
            </button>
            <button
              className={`${
                isScrolled ? "text-black" : "text-white"
              } transition-colors`}
            >
              <ShoppingCartIcon className="h-6 w-6" />
            </button>
            <button
              className={`${
                isScrolled ? "text-black" : "text-white"
              } transition-colors`}
            >
              <UserIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Модальное окно поиска */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)} // Закрываем модальное окно
      />
    </>
  );
};

export default Header;
