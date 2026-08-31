"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart, formatRub, parsePrice } from "@/lib/cart";
import { useAuth } from "@/lib/auth";
import { apiFetch, ApiError } from "@/lib/api";

type OrderResponse = {
  publicId: string;
  total: number;
  customer: { email: string };
};

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clear, count, subtotal } = useCart();
  const { user } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user?.email) setEmail(user.email);
  }, [user?.email]);

  const canSubmit = useMemo(
    () =>
      items.length > 0 &&
      name.trim().length >= 2 &&
      email.includes("@") &&
      phone.trim().length >= 5 &&
      city.trim().length >= 2 &&
      address.trim().length >= 5 &&
      !submitting,
    [items.length, name, email, phone, city, address, submitting]
  );

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-xl px-4 py-16">
        <h1 className="text-2xl font-semibold mb-4">Оформление заказа</h1>
        <p className="text-gray-600">Корзина пуста.</p>
        <Link href="/catalog" className="underline mt-4 inline-block">
          В каталог
        </Link>
      </main>
    );
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const invalid = items.some((item) => !Number.isFinite(Number(item.id)));
      if (invalid) {
        throw new Error(
          "В корзине есть товары без корректного ID. Удалите их и добавьте снова из каталога."
        );
      }

      const order = await apiFetch<OrderResponse>("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          customer: {
            name: name.trim(),
            email: email.trim().toLowerCase(),
            phone: phone.trim(),
            city: city.trim(),
            address: address.trim(),
            comment: comment.trim() || null,
          },
          items: items.map((item) => ({
            productId: Number(item.id),
            quantity: item.quantity,
            size: item.size || null,
            color: item.color || null,
          })),
        }),
      });

      clear();
      const params = new URLSearchParams({ email: order.customer.email });
      router.push(`/order/${order.publicId}?${params.toString()}`);
    } catch (err) {
      if (err instanceof ApiError) setError(err.message);
      else if (err instanceof Error) setError(err.message);
      else setError("Не удалось оформить заказ. Попробуйте ещё раз.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-2xl font-semibold mb-2">Оформление заказа</h1>
      <p className="text-sm text-gray-500 mb-8">
        {count} поз. · ориентировочно {formatRub(subtotal)} (итог пересчитает
        сервер по актуальным ценам)
      </p>

      <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <label className="block text-sm">
            <span className="block mb-1 text-gray-700">Имя *</span>
            <input
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-800"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              required
              minLength={2}
            />
          </label>
          <label className="block text-sm">
            <span className="block mb-1 text-gray-700">Email *</span>
            <input
              type="email"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-800"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </label>
          <label className="block text-sm">
            <span className="block mb-1 text-gray-700">Телефон *</span>
            <input
              type="tel"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-800"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              autoComplete="tel"
              required
              placeholder="+7 ..."
            />
          </label>
          <label className="block text-sm">
            <span className="block mb-1 text-gray-700">Город *</span>
            <input
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-800"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              autoComplete="address-level2"
              required
            />
          </label>
          <label className="block text-sm">
            <span className="block mb-1 text-gray-700">Адрес доставки *</span>
            <input
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-800"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              autoComplete="street-address"
              required
            />
          </label>
          <label className="block text-sm">
            <span className="block mb-1 text-gray-700">Комментарий</span>
            <textarea
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm min-h-24 focus:outline-none focus:ring-1 focus:ring-gray-800"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              maxLength={1000}
            />
          </label>
        </div>

        <aside className="border rounded-lg p-5 h-fit bg-gray-50">
          <h2 className="font-semibold mb-4">Ваш заказ</h2>
          <ul className="space-y-3 text-sm mb-4">
            {items.map((item) => (
              <li
                key={`${item.id}-${item.size || ""}`}
                className="flex justify-between gap-3"
              >
                <span className="text-gray-700">
                  {item.title}
                  {item.size ? `, ${item.size}` : ""} × {item.quantity}
                </span>
                <span className="shrink-0">
                  {formatRub(parsePrice(item.price) * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <p className="font-semibold text-lg mb-4">
            Итого: {formatRub(subtotal)}
          </p>
          <p className="text-xs text-gray-500 mb-4">
            Онлайн-оплата будет подключена позже. Сейчас заказ создаётся со
            статусом «ожидает подтверждения».
          </p>
          {error && <p className="text-sm text-red-600 mb-3">{error}</p>}
          <button
            type="submit"
            disabled={!canSubmit}
            className="w-full rounded bg-gray-900 text-white py-2.5 text-sm font-medium disabled:opacity-50"
          >
            {submitting ? "Отправка..." : "Подтвердить заказ"}
          </button>
          <Link
            href="/cart"
            className="block text-center text-sm underline mt-3 text-gray-600"
          >
            Вернуться в корзину
          </Link>
        </aside>
      </form>
    </main>
  );
}
