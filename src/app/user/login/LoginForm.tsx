"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch, ApiError } from "@/lib/api";
import { useAuth } from "@/lib/auth";

type AuthMode = "login" | "register";

const LoginForm = () => {
  const router = useRouter();
  const { refresh } = useAuth();
  const [authMode, setAuthMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleEmailSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setMessage(null);
    setSubmitting(true);

    const endpoint =
      authMode === "login" ? "/api/auth/login" : "/api/auth/register";

    try {
      await apiFetch(endpoint, {
        method: "POST",
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      await refresh();
      setMessage(
        authMode === "login" ? "Вход выполнен успешно!" : "Регистрация успешна!"
      );
      setPassword("");
      router.push("/dashboard");
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("Неизвестная ошибка. Попробуйте ещё раз.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleEmailSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm"
      >
        <h2 className="text-2xl font-semibold text-center mb-2">
          {authMode === "login" ? "Вход" : "Регистрация"}
        </h2>
        <p className="text-center text-sm text-gray-500 mb-6">
          Вход по телефону скоро появится
        </p>

        {message && (
          <div className="mb-4 text-sm text-green-600">{message}</div>
        )}
        {error && <div className="mb-4 text-sm text-red-600">{error}</div>}

        <div className="mb-4">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700"
          >
            E-mail
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 p-2 w-full border rounded-lg focus:ring focus:ring-gray-300 focus:outline-none"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
        </div>

        <div className="mb-6">
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-700"
          >
            Пароль
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 p-2 w-full border rounded-lg focus:ring focus:ring-gray-300 focus:outline-none"
            placeholder={
              authMode === "register"
                ? "Минимум 8 символов, буква и цифра"
                : "Введите пароль"
            }
            autoComplete={
              authMode === "login" ? "current-password" : "new-password"
            }
            minLength={8}
            required
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-2 px-4 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 disabled:opacity-60"
        >
          {submitting
            ? "Отправка..."
            : authMode === "login"
              ? "Войти"
              : "Зарегистрироваться"}
        </button>

        <p className="mt-4 text-center text-sm text-gray-600">
          {authMode === "login" ? (
            <>
              Нет аккаунта?{" "}
              <button
                type="button"
                onClick={() => {
                  setAuthMode("register");
                  setError(null);
                  setMessage(null);
                }}
                className="text-gray-900 underline"
              >
                Зарегистрироваться
              </button>
            </>
          ) : (
            <>
              Уже есть аккаунт?{" "}
              <button
                type="button"
                onClick={() => {
                  setAuthMode("login");
                  setError(null);
                  setMessage(null);
                }}
                className="text-gray-900 underline"
              >
                Войти
              </button>
            </>
          )}
        </p>
      </form>
    </div>
  );
};

export default LoginForm;
