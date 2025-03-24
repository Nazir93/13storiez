'use client';

import React from 'react';
import ProductCard from './ProductCard';

const SearchModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  if (!isOpen) return null;

  const products = [
    {
      id: '1', // Уникальный идентификатор товара
      images: ['/images/1.jpg', '/images/2.jpg'],
      title: 'Пуховик Kamchatka',
      price: '39 000 ₽',
      colors: ['#F08080', '#C0C0C0'],
      isSale: true,
      oldPrice: '49 000 ₽',
    },
    {
      id: '2', // Уникальный идентификатор товара
      images: ['/images/2.jpg'],
      title: 'Пуховик Kamchatka',
      price: '29 000 ₽',
      oldPrice: '39 000 ₽',
      colors: ['#FFC0CB', '#D3D3D3'],
      isSale: true,
    },
    {
      id: '3', // Уникальный идентификатор товара
      images: ['/images/3.jpg'],
      title: 'Платье Bow из бархата',
      price: '31 000 ₽',
      colors: ['#000000'],
      isSale: false,
    },
  ];

  const popularSearches = ['Ботинки', 'Кофта', 'Пуховик', 'Платье'];
  const recentSearches = ['Ботинки', 'Кофта', 'Пуховик'];

  return (
    <div className="fixed inset-0 z-50 bg-white flex">
      {/* Левая часть - карточки товаров */}
      <div className="w-3/4 p-6">
        <h2 className="text-lg font-semibold mb-4">Вам могут понравиться</h2>
        <div className="grid grid-cols-3 gap-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id} // Передаем id в ProductCard
              images={product.images}
              title={product.title}
              price={product.price}
              oldPrice={product.oldPrice}
              colors={product.colors}
              isSale={product.isSale}
            />
          ))}
        </div>
      </div>

      {/* Правая часть - поиск и популярные запросы */}
      <div className="w-1/4 border-l border-gray-300 p-6">
        {/* Верхняя панель поиска */}
        <div className="flex items-center justify-between mb-6">
          <input
            type="text"
            placeholder="Поиск"
            className="w-full bg-gray-100 rounded px-4 py-2 focus:outline-none text-sm"
          />
          <button onClick={onClose} className="text-gray-700 ml-4 text-sm">
            Закрыть
          </button>
        </div>

        {/* Популярные запросы */}
        <div className="mb-6">
          <p className="text-sm font-semibold text-gray-500 mb-4">
            Популярные запросы:
          </p>
          <div className="flex space-x-3">
            {popularSearches.map((tag, index) => (
              <button
                key={index}
                className="px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded hover:bg-gray-200"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Недавние запросы */}
        <div className="mb-6">
          <p className="text-sm font-semibold text-gray-500 mb-2">
            Недавно искали:
          </p>
          <ul>
            {recentSearches.map((item, index) => (
              <li
                key={index}
                className="flex items-center justify-between py-2"
              >
                <span className="text-gray-700 text-sm">{item}</span>
                <span className="text-gray-400 text-xs">🕒</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Часто ищут */}
        <div>
          <p className="text-sm font-semibold text-gray-500 mb-2">
            Часто ищут:
          </p>
          <ul>
            {popularSearches.map((item, index) => (
              <li
                key={index}
                className="flex items-center justify-between py-2"
              >
                <span className="text-gray-700 text-sm">{item}</span>
                <span className="text-gray-400 text-xs">🔍</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
