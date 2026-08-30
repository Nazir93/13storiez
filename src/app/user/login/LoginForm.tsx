"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import axios, { AxiosError } from "axios";
import { apiUrl } from "@/lib/api";

interface ErrorResponse {
  error: string;
}

type AuthMode = "login" | "register";

const LoginForm = () => {
  const router = useRouter();
  const [showEmailAuth, setShowEmailAuth] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>("login");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handlePhoneSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("Вход по телефону пока недоступен. Используйте эл. почту.");
  };

  const handleEmailSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setMessage(null);
    setSubmitting(true);

    const endpoint =
      authMode === "login" ? "/api/auth/login" : "/api/auth/register";

    try {
      const response = await axios.post(apiUrl(endpoint), {
        email: email.trim().toLowerCase(),
        password,
      });

      if (response.data.token) {
        localStorage.setItem("authToken", response.data.token);
      }

      setMessage(
        authMode === "login"
          ? "Вход выполнен успешно!"
          : "Регистрация успешна!"
      );
      setPassword("");

      setTimeout(() => {
        router.push("/dashboard");
      }, 800);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const axiosError = err as AxiosError<ErrorResponse>;
        setError(
          axiosError.response?.data?.error ||
            (authMode === "login"
              ? "Ошибка входа. Проверьте email и пароль."
              : "Ошибка регистрации. Попробуйте ещё раз.")
        );
      } else {
        setError("Неизвестная ошибка. Попробуйте ещё раз.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      {!showEmailAuth ? (
        <form
          onSubmit={handlePhoneSubmit}
          className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm"
        >
          <h2 className="text-2xl font-semibold text-center mb-6">
            Вход или регистрация
          </h2>

          {error && <div className="mb-4 text-sm text-red-600">{error}</div>}

          <div className="mb-4">
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-gray-700"
            >
              Номер телефона
            </label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 p-2 w-full border rounded-lg focus:ring focus:ring-indigo-300 focus:outline-none"
              placeholder="+7 XXX XXX XX XX"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring focus:ring-indigo-300"
          >
            Далее
          </button>

          <p className="mt-4 text-center text-sm text-gray-600">
            <button
              type="button"
              onClick={() => {
                setShowEmailAuth(true);
                setError(null);
              }}
              className="text-indigo-600 hover:underline"
            >
              Войти через эл. почту
            </button>
          </p>
        </form>
      ) : (
        <form
          onSubmit={handleEmailSubmit}
          className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm"
        >
          <h2 className="text-2xl font-semibold text-center mb-6">
            {authMode === "login" ? "Вход" : "Регистрация"}
          </h2>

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
              className="mt-1 p-2 w-full border rounded-lg focus:ring focus:ring-indigo-300 focus:outline-none"
              placeholder="Введите ваш email"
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
              className="mt-1 p-2 w-full border rounded-lg focus:ring focus:ring-indigo-300 focus:outline-none"
              placeholder="Введите ваш пароль"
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
            className="w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring focus:ring-indigo-300 disabled:opacity-60"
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
                  className="text-indigo-600 hover:underline"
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
                  className="text-indigo-600 hover:underline"
                >
                  Войти
                </button>
              </>
            )}
          </p>

          <p className="mt-4 text-center text-sm text-gray-600">
            <button
              type="button"
              onClick={() => {
                setShowEmailAuth(false);
                setError(null);
              }}
              className="text-indigo-600 hover:underline"
            >
              Войти по номеру телефона
            </button>
          </p>
        </form>
      )}
    </div>
  );
};

export default LoginForm;
