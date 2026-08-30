"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import Link from "next/link";

const LOGIN_PATH = "/user/login";

const Dashboard = () => {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.replace(LOGIN_PATH);
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Проверка авторизации...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl p-8">
      <h1 className="text-2xl font-semibold">Личный кабинет</h1>
      <p className="mt-2 text-gray-600">Вы вошли как {user.email}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/cart"
          className="rounded bg-gray-100 px-4 py-2 text-sm hover:bg-gray-200"
        >
          Корзина
        </Link>
        <Link
          href="/wishlist"
          className="rounded bg-gray-100 px-4 py-2 text-sm hover:bg-gray-200"
        >
          Избранное
        </Link>
        <Link
          href="/catalog"
          className="rounded bg-gray-100 px-4 py-2 text-sm hover:bg-gray-200"
        >
          Каталог
        </Link>
      </div>
      <button
        type="button"
        className="mt-8 rounded bg-gray-900 px-4 py-2 text-white"
        onClick={async () => {
          await logout();
          router.push(LOGIN_PATH);
        }}
      >
        Выйти
      </button>
    </div>
  );
};

export default Dashboard;
