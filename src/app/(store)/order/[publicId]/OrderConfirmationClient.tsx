"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { apiFetch, ApiError } from "@/lib/api";
import { formatRub } from "@/lib/cart";

type Order = {
  publicId: string;
  status: string;
  total: number;
  itemCount: number;
  createdAt: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    comment?: string | null;
  };
  items: Array<{
    id: number;
    title: string;
    quantity: number;
    size?: string | null;
    unitPrice: number;
    lineTotal: number;
  }>;
};

const STATUS_LABEL: Record<string, string> = {
  pending: "Ожидает подтверждения",
  confirmed: "Подтверждён",
  paid: "Оплачен",
  shipped: "Отправлен",
  cancelled: "Отменён",
  completed: "Завершён",
};

export default function OrderConfirmationClient() {
  const params = useParams<{ publicId: string }>();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";

  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const publicId = params.publicId;
    if (!publicId || !email) {
      setError("Не хватает данных для просмотра заказа.");
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const run = async () => {
      try {
        const data = await apiFetch<Order>(
          `/api/orders/${publicId}?email=${encodeURIComponent(email)}`,
          { signal: controller.signal }
        );
        setOrder(data);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        setError(
          err instanceof ApiError ? err.message : "Не удалось загрузить заказ"
        );
      } finally {
        setLoading(false);
      }
    };

    run();
    return () => controller.abort();
  }, [params.publicId, email]);

  if (loading) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16">
        <p className="text-gray-500">Загрузка заказа...</p>
      </main>
    );
  }

  if (error || !order) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16">
        <h1 className="text-2xl font-semibold mb-4">Заказ</h1>
        <p className="text-red-600 mb-4">{error || "Заказ не найден"}</p>
        <Link href="/catalog" className="underline">
          В каталог
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-16">
      <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">
        Спасибо
      </p>
      <h1 className="text-2xl font-semibold mb-2">Заказ оформлен</h1>
      <p className="text-gray-600 mb-8">
        Номер: <span className="font-mono text-sm">{order.publicId}</span>
      </p>

      <div className="border rounded-lg p-5 space-y-3 text-sm mb-8">
        <p>
          <span className="text-gray-500">Статус:</span>{" "}
          {STATUS_LABEL[order.status] || order.status}
        </p>
        <p>
          <span className="text-gray-500">Получатель:</span> {order.customer.name}
        </p>
        <p>
          <span className="text-gray-500">Email:</span> {order.customer.email}
        </p>
        <p>
          <span className="text-gray-500">Телефон:</span> {order.customer.phone}
        </p>
        <p>
          <span className="text-gray-500">Адрес:</span> {order.customer.city},{" "}
          {order.customer.address}
        </p>
        {order.customer.comment && (
          <p>
            <span className="text-gray-500">Комментарий:</span>{" "}
            {order.customer.comment}
          </p>
        )}
      </div>

      <h2 className="font-semibold mb-3">Состав</h2>
      <ul className="divide-y border-y mb-6">
        {order.items.map((item) => (
          <li key={item.id} className="py-3 flex justify-between gap-3 text-sm">
            <span>
              {item.title}
              {item.size ? `, ${item.size}` : ""} × {item.quantity}
            </span>
            <span>{formatRub(item.lineTotal)}</span>
          </li>
        ))}
      </ul>

      <p className="text-lg font-semibold mb-8">
        Итого: {formatRub(order.total)}
      </p>

      <div className="flex flex-wrap gap-4 text-sm">
        <Link href="/catalog" className="underline">
          Продолжить покупки
        </Link>
        <Link href="/dashboard" className="underline">
          Личный кабинет
        </Link>
      </div>
    </main>
  );
}
