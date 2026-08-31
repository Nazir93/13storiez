import { Suspense } from "react";
import OrderConfirmationClient from "./OrderConfirmationClient";

export default function OrderPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-2xl px-4 py-16">
          <p className="text-gray-500">Загрузка заказа...</p>
        </main>
      }
    >
      <OrderConfirmationClient />
    </Suspense>
  );
}
