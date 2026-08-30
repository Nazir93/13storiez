"use client";

import React, { useState } from "react";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";

export interface ProductInfoProps {
  id: string | number;
  title: string;
  price: string;
  oldPrice?: string;
  colors?: string[];
  sizes?: string[];
  description?: string;
  sku?: string;
  modelParameters?: string;
  temperatureRange?: string;
  reviews?: { rating: number; comment: string }[];
  image?: string;
}

const ProductInfo: React.FC<ProductInfoProps> = ({
  id,
  title,
  price,
  oldPrice,
  colors = [],
  sizes = [],
  description = "Описание отсутствует.",
  sku = "Не указан",
  modelParameters = "Не указаны",
  temperatureRange = "Не указан",
  reviews = [],
  image,
}) => {
  const { addItem } = useCart();
  const { has, toggle } = useWishlist();
  const [selectedSize, setSelectedSize] = useState(sizes[0] || "");
  const [selectedColor, setSelectedColor] = useState(colors[0] || "");
  const [added, setAdded] = useState(false);
  const inWishlist = has(String(id));

  const handleAddToCart = () => {
    addItem({
      id: String(id),
      title,
      price: String(price),
      image,
      size: selectedSize || undefined,
      color: selectedColor || undefined,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="product-info text-xs text-gray-700">
      {oldPrice && (
        <p className="text-red-400 uppercase font-bold tracking-widest mb-2">
          Sale
        </p>
      )}

      <h1 className="text-base font-semibold mb-2">{title}</h1>

      <div className="mb-3">
        <span className="text-base font-bold">{price}</span>
        {oldPrice && (
          <span className="text-xs line-through text-gray-500 ml-2">
            {oldPrice}
          </span>
        )}
      </div>

      <div className="mb-3">
        <p className="font-medium">Цвет</p>
        {colors.length > 0 ? (
          <div className="flex space-x-2 mt-1">
            {colors.map((color) => (
              <button
                key={color}
                type="button"
                aria-label={`Цвет ${color}`}
                onClick={() => setSelectedColor(color)}
                className={`w-5 h-5 rounded-full border ${
                  selectedColor === color
                    ? "border-black ring-1 ring-black"
                    : "border-gray-300"
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        ) : (
          <p className="text-gray-500">Цвета не указаны</p>
        )}
      </div>

      <div className="mb-3">
        <label className="block font-medium mb-1" htmlFor="size-select">
          Выберите размер
        </label>
        {sizes.length > 0 ? (
          <select
            id="size-select"
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
            className="block w-full border border-gray-300 rounded-md p-2 text-xs focus:outline-none focus:ring focus:ring-gray-400"
          >
            {sizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        ) : (
          <p className="text-gray-500">Размеры не указаны</p>
        )}
      </div>

      <div className="flex gap-2 mb-4">
        <button
          type="button"
          onClick={handleAddToCart}
          className="flex-1 bg-gray-900 text-white py-2.5 rounded-md text-xs font-semibold hover:bg-gray-800"
        >
          {added ? "Добавлено" : "В корзину"}
        </button>
        <button
          type="button"
          onClick={() =>
            toggle({
              id: String(id),
              title,
              price: String(price),
              image,
            })
          }
          className="px-3 border border-gray-300 rounded-md text-xs hover:bg-gray-50"
          aria-label="Wishlist"
        >
          {inWishlist ? "В избранном" : "В избранное"}
        </button>
      </div>

      <div className="mt-4">
        <p>{description}</p>
      </div>

      <div className="mt-4 space-y-1">
        <p>Артикул: {sku}</p>
        <p>Параметры модели: {modelParameters}</p>
        <p>Температурный режим: {temperatureRange}</p>
      </div>

      <div className="mt-4">
        <h3 className="text-sm font-bold mb-2">Отзывы</h3>
        {reviews.length > 0 ? (
          reviews.map((review, index) => (
            <div key={index} className="mb-2">
              <p className="font-medium">Рейтинг: {review.rating} ★</p>
              <p className="text-gray-600">{review.comment}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500">Отзывов пока нет.</p>
        )}
      </div>
    </div>
  );
};

export default ProductInfo;
