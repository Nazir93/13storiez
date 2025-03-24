'use client';

const Footer = () => {
  return (
    <footer className="bg-white py-8 border-t">
      <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-gray-800">
        {/* Покупателям */}
        <div>
          <h3 className="text-lg font-bold mb-4">Покупателям</h3>
          <ul className="space-y-2">
            <li><a href="/delivery" className="hover:underline">Доставка</a></li>
            <li><a href="/return" className="hover:underline">Возврат</a></li>
            <li><a href="/faq" className="hover:underline">Вопросы и ответы</a></li>
            <li><a href="/reviews" className="hover:underline">Отзывы</a></li>
            <li><a href="/sustainability" className="hover:underline">Устойчивое развитие</a></li>
          </ul>
        </div>

        {/* О компании */}
        <div>
          <h3 className="text-lg font-bold mb-4">О компании</h3>
          <ul className="space-y-2">
            <li><a href="/stories" className="hover:underline">Истории</a></li>
            <li><a href="/careers" className="hover:underline">Карьера</a></li>
            <li><a href="/contacts" className="hover:underline">Контакты</a></li>
          </ul>
        </div>

        {/* Подписка */}
        <div>
          <h3 className="text-lg font-bold mb-4">Наши подписчики в курсе всех новинок и специальных предложений</h3>
          <form>
            <input
              type="email"
              placeholder="Введите ваш email"
              className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-1 focus:ring-gray-500"
            />
            <button
              type="submit"
              className="w-full bg-gray-100 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-200 transition"
            >
              Подписаться
            </button>
          </form>
          <div className="flex space-x-4 mt-4">
            <a href="/youtube" className="hover:underline">YouTube</a>
            <a href="/vk" className="hover:underline">ВКонтакте</a>
            <a href="/telegram" className="hover:underline">Telegram</a>
          </div>
        </div>
      </div>
      <div className="border-t mt-8 pt-4 text-center text-xs text-gray-600">
         ARSHAEVY, 2025
      </div>
    </footer>
  );
};

export default Footer;
