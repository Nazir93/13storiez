import React from "react";

export interface ProductInfoProps {
  title: string;
  price: string;
  oldPrice?: string;
  colors?: string[]; // Сделано опциональным
  sizes?: string[]; // Сделано опциональным
  description?: string; // Сделано опциональным
  sku?: string; // Артикул, опционально
  modelParameters?: string; // Параметры модели, опционально
  temperatureRange?: string; // Температурный режим, опционально
  reviews?: { rating: number; comment: string }[]; // Отзывы, опционально
}

const ProductInfo: React.FC<ProductInfoProps> = ({
  title,
  price,
  oldPrice,
  colors = [], // Значение по умолчанию
  sizes = [], // Значение по умолчанию
  description = "Описание отсутствует.",
  sku = "Не указан",
  modelParameters = "Не указаны",
  temperatureRange = "Не указан",
  reviews = [], // Значение по умолчанию
}) => {
  return (
    <div className="product-info text-xs text-gray-700">
      {/* Статус распродажи */}
      {oldPrice && (
        <p className="text-red-400 uppercase font-bold tracking-widest mb-2">Sale</p>
      )}

      {/* Название товара */}
      <h1 className="text-base font-semibold mb-2">{title}</h1>

      {/* Цена */}
      <div className="mb-3">
        <span className="text-base font-bold">{price}</span>
        {oldPrice && (
          <span className="text-xs line-through text-gray-500 ml-2">{oldPrice}</span>
        )}
      </div>

      {/* Платежная информация */}
      <p className="text-xs text-gray-500 mb-3">в рассрочку по 7300 ₽</p>

      {/* Цветовые варианты */}
      <div className="mb-3">
        <p className="font-medium">Цвет</p>
        {colors.length > 0 ? (
          <div className="flex space-x-2 mt-1">
            {colors.map((color, index) => (
              <span
                key={index}
                className="w-5 h-5 rounded-full border border-gray-300"
                style={{ backgroundColor: color }}
              ></span>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">Цвета не указаны</p>
        )}
      </div>

      {/* Выбор размера */}
      <div className="mb-3">
        <label className="block font-medium mb-1">Выберите размер</label>
        {sizes.length > 0 ? (
          <select
            className="block w-full border border-gray-300 rounded-md p-2 text-xs focus:outline-none focus:ring focus:ring-brown-400"
          >
            {sizes.map((size, index) => (
              <option key={index} value={size}>
                {size}
              </option>
            ))}
          </select>
        ) : (
          <p className="text-gray-500">Размеры не указаны</p>
        )}
        <p className="text-gray-500 mt-1">Подберите свой точный размер</p>
      </div>

      {/* Описание товара */}
      <div className="mt-4">
        <p>{description}</p>
      </div>

      {/* Дополнительные параметры */}
      <div className="mt-4 space-y-1">
        <p>Артикул: {sku}</p>
        <p>Параметры модели: {modelParameters}</p>
        <p>Температурный режим: {temperatureRange}</p>
      </div>

      {/* Разделы */}
      <div className="mt-4 space-y-1">
        <button className="block text-brown-600 underline text-xs">
          Наличие в магазинах
        </button>
        <button className="block text-brown-600 underline text-xs">
          Обмеры изделия
        </button>
        <button className="block text-brown-600 underline text-xs">
          Состав и уход
        </button>
        <button className="block text-brown-600 underline text-xs">
          Отзывы
        </button>
      </div>

      {/* Рейтинг */}
      <div className="mt-4 flex items-center space-x-1">
        <p className="font-medium text-xs">Отзывы:</p>
        <span className="text-yellow-500 text-base">★★★★☆</span>
        <span className="text-gray-500 text-xs">(4.8)</span>
      </div>

      {/* Отзывы */}
      <div className="mt-4">
        <h3 className="text-sm font-bold mb-2">Отзывы:</h3>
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
