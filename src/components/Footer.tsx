'use client';

import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-white py-8 border-t">
      <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-gray-800">
        <div>
          <h3 className="text-lg font-bold mb-4">Покупателям</h3>
          <ul className="space-y-2">
            <li><Link href="/delivery" className="hover:underline">Доставка</Link></li>
            <li><Link href="/return" className="hover:underline">Возврат</Link></li>
            <li><Link href="/faq" className="hover:underline">Вопросы и ответы</Link></li>
            <li><Link href="/reviews" className="hover:underline">Отзывы</Link></li>
            <li><Link href="/sustainability" className="hover:underline">Устойчивое развитие</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-4">О компании</h3>
          <ul className="space-y-2">
            <li><Link href="/stories" className="hover:underline">Истории</Link></li>
            <li><Link href="/careers" className="hover:underline">Карьера</Link></li>
            <li><Link href="/contacts" className="hover:underline">Контакты</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-4">
            Новинки и специальные предложения
          </h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <input
              type="email"
              placeholder="Введите ваш email"
              className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-1 focus:ring-gray-500"
              aria-label="Email для подписки"
            />
            <button
              type="submit"
              className="w-full bg-gray-100 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-200 transition"
            >
              Подписаться
            </button>
          </form>
          <div className="flex space-x-4 mt-4 text-gray-500 text-xs">
            <span>Соцсети — скоро</span>
          </div>
        </div>
      </div>
      <div className="border-t mt-8 pt-4 text-center text-xs text-gray-600">
        ARSHAEVY, {new Date().getFullYear()}
      </div>
    </footer>
  );
};

export default Footer;
