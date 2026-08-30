"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiUrl } from "@/lib/api";

const LOGIN_PATH = "/user/login";

const Dashboard = () => {
  const router = useRouter();
  const [status, setStatus] = useState<"checking" | "ok" | "error">(
    "checking"
  );
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("authToken");

      if (!token) {
        router.replace(LOGIN_PATH);
        return;
      }

      try {
        const response = await fetch(apiUrl("/api/auth/protected"), {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Неверный токен");
        }

        const data = await response.json();
        setUserEmail(data.user?.email ?? null);
        setStatus("ok");
      } catch {
        localStorage.removeItem("authToken");
        setStatus("error");
        router.replace(LOGIN_PATH);
      }
    };

    checkAuth();
  }, [router]);

  if (status !== "ok") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Проверка авторизации...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl p-8">
      <h1 className="text-2xl font-semibold">Личный кабинет</h1>
      {userEmail && (
        <p className="mt-2 text-gray-600">Вы вошли как {userEmail}</p>
      )}
      <p className="mt-4 text-gray-700">
        Здесь будет отображаться информация для авторизованных пользователей.
      </p>
      <button
        type="button"
        className="mt-6 rounded bg-gray-900 px-4 py-2 text-white"
        onClick={() => {
          localStorage.removeItem("authToken");
          router.push(LOGIN_PATH);
        }}
      >
        Выйти
      </button>
    </div>
  );
};

export default Dashboard;
