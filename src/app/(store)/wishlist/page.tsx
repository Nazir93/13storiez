"use client";

import Link from "next/link";
import Image from "next/image";
import { useWishlist } from "@/lib/wishlist";

export default function WishlistPage() {
  const { items, remove, clear, count } = useWishlist();

  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-2xl font-semibold mb-6">Избранное ({count})</h1>

      {items.length === 0 ? (
        <div className="text-gray-600">
          <p>Список избранного пуст.</p>
          <Link href="/catalog" className="underline mt-4 inline-block">
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <>
          <ul className="divide-y border-y">
            {items.map((item) => (
              <li key={item.id} className="py-4 flex gap-4 items-center">
                <div className="relative w-20 h-24 bg-gray-100 shrink-0 overflow-hidden">
                  <Image
                    src={item.image || "/images/placeholder.jpg"}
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
                  <p className="text-sm text-gray-600 mt-1">{item.price}</p>
                  <button
                    type="button"
                    className="mt-2 text-sm text-red-600 underline"
                    onClick={() => remove(item.id)}
                  >
                    Удалить
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={clear}
            className="mt-6 rounded border px-4 py-2 text-sm"
          >
            Очистить список
          </button>
        </>
      )}
    </main>
  );
}
