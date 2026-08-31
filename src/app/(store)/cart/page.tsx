"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart, formatRub } from "@/lib/cart";
import { normalizeMediaUrl } from "@/lib/media";

export default function CartPage() {
  const { items, updateQuantity, removeItem, clear, count, subtotal } =
    useCart();

  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-2xl font-semibold mb-6">Корзина ({count})</h1>

      {items.length === 0 ? (
        <div className="text-gray-600">
          <p>Корзина пуста.</p>
          <Link href="/catalog" className="underline mt-4 inline-block">
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <>
          <ul className="divide-y border-y">
            {items.map((item) => (
              <li
                key={`${item.id}-${item.size || ""}`}
                className="py-4 flex gap-4 items-center"
              >
                <div className="relative w-20 h-24 bg-gray-100 shrink-0 overflow-hidden">
                  <Image
                    src={normalizeMediaUrl(item.image)}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/product/${item.id}`}
                    className="font-medium hover:underline"
                  >
                    {item.title}
                  </Link>
                  <p className="text-sm text-gray-600 mt-1">
                    {item.price}
                    {item.size ? ` · размер ${item.size}` : ""}
                    {item.color ? ` · ${item.color}` : ""}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      className="w-7 h-7 border rounded"
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1, item.size)
                      }
                    >
                      −
                    </button>
                    <span className="text-sm w-6 text-center">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      className="w-7 h-7 border rounded"
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1, item.size)
                      }
                    >
                      +
                    </button>
                    <button
                      type="button"
                      className="ml-4 text-sm text-red-600 underline"
                      onClick={() => removeItem(item.id, item.size)}
                    >
                      Удалить
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-lg font-semibold">Итого: {formatRub(subtotal)}</p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={clear}
                className="rounded border px-4 py-2 text-sm"
              >
                Очистить
              </button>
              <Link
                href="/checkout"
                className="rounded bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-800"
              >
                Оформить заказ
              </Link>
            </div>
          </div>
        </>
      )}
    </main>
  );
}
