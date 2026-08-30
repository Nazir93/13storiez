"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  Bars2Icon,
  MagnifyingGlassIcon,
  BookmarkIcon,
  ShoppingCartIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import SearchModal from "./SearchModal";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";
import { useAuth } from "@/lib/auth";

type HeaderProps = {
  /** solid = white bar (catalog/auth). hero = transparent over media. */
  variant?: "hero" | "solid";
};

const Header = ({ variant = "hero" }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(variant === "solid");
  const router = useRouter();
  const pathname = usePathname();
  const { count: cartCount } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { user } = useAuth();

  const solid = variant === "solid" || isScrolled;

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
    if (variant === "solid") {
      setIsScrolled(true);
      return;
    }
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [variant]);

  const iconClass = `${
    solid ? "text-black" : "text-white"
  } transition-colors relative`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          solid ? "bg-white shadow-sm border-b border-gray-200" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button
              className={iconClass}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              type="button"
            >
              <Bars2Icon className="h-6 w-6" />
            </button>

            <nav
              className={`hidden md:flex items-center gap-6 ${
                solid ? "text-black" : "text-white"
              }`}
            >
              {navItems.map((item) => (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNavigation(item.path)}
                  className={`relative pb-2 text-xs ${
                    pathname === item.path
                      ? solid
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

          <Link
            href="/"
            className="absolute left-1/2 transform -translate-x-1/2"
            aria-label="ARSHAEVY home"
          >
            <Image
              src={solid ? "/logo-dark.png" : "/logo.png"}
              alt="ARSHAEVY"
              width={90}
              height={90}
              className="object-contain"
              priority
            />
          </Link>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsSearchModalOpen(true)}
              className={iconClass}
              aria-label="Search"
            >
              <MagnifyingGlassIcon className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => router.push("/wishlist")}
              className={iconClass}
              aria-label="Wishlist"
            >
              <BookmarkIcon className="h-6 w-6" />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] rounded-full min-w-4 h-4 px-1 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => router.push("/cart")}
              className={iconClass}
              aria-label="Cart"
            >
              <ShoppingCartIcon className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] rounded-full min-w-4 h-4 px-1 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() =>
                router.push(user ? "/dashboard" : "/user/login")
              }
              className={iconClass}
              aria-label="Account"
            >
              <UserIcon className="h-6 w-6" />
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white text-black px-4 py-4 border-t">
            {navItems.map((item) => (
              <button
                key={item.path}
                type="button"
                className="block w-full text-left py-2 text-sm"
                onClick={() => handleNavigation(item.path)}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
      />
    </>
  );
};

export default Header;
