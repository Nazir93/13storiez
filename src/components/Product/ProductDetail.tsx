'use client';

import React, { useEffect, useState } from 'react';
import ProductGallery from '@/components/Product/ProductGallery';
import ProductInfo from '@/components/Product/ProductInfo';
import CompleteLook from '@/components/Product/CompleteLook';
import StylistIdeas from '@/components/Product/StylistIdeas'; // Компонент для отображения идей стилиста

interface StylistIdeaItem {
  id: number;
  image: string;
  title: string;
  price: string;
  colors: string[];
}

interface ProductData {
  id: number;
  title: string;
  price: string;
  old_price?: string | null;
  description: string;
  colors: string[];
  sizes: string[];
  images: string[];
  videos: string[];
  is_visible: boolean;
  sku: string | null;
  modelParameters: string | null;
  temperatureRange: string | null;
  reviews: { rating: number; comment: string }[];
}

interface ProductDetailsProps {
  productData: ProductData;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ productData }) => {
  const [stylistIdeas, setStylistIdeas] = useState<StylistIdeaItem[] | null>(null);
  const [ideasLoading, setIdeasLoading] = useState<boolean>(false);
  const [ideasError, setIdeasError] = useState<string | null>(null);

  if (!productData) {
    return <div className="text-center text-red-500">Данные о продукте недоступны.</div>;
  }

  useEffect(() => {
    const fetchStylistIdeas = async () => {
      setIdeasLoading(true);
      setIdeasError(null);
      try {
        console.log('Запрашиваем идеи для product_id:', productData.id);
        const res = await fetch(`http://localhost:5000/api/stylist-ideas/${productData.id}/ideas`);
        if (!res.ok) {
          throw new Error(`Ошибка HTTP: ${res.status}`);
        }
        const data = await res.json();
        console.log('Идеи стилиста:', data);
        setStylistIdeas(data);
      } catch (error: unknown) {
        if (error instanceof Error) {
          console.error('Ошибка при загрузке идей стилиста:', error.message);
          setIdeasError(error.message);
        } else {
          setIdeasError('Неизвестная ошибка');
        }
      } finally {
        setIdeasLoading(false);
      }
    };

    fetchStylistIdeas();
  }, [productData.id]);

  return (
    <div className="bg-white">
      {/* Галерея + Информация */}
      <div className="flex flex-col md:flex-row gap-8 p-6">
        <div className="w-full md:w-1/2">
          <ProductGallery images={productData.images} videos={productData.videos} />
        </div>
        <div className="w-full md:w-1/2">
          <ProductInfo
            title={productData.title}
            price={productData.price}
            oldPrice={productData.old_price ?? undefined}
            colors={productData.colors}
            sizes={productData.sizes}
            description={productData.description}
            sku={productData.sku || 'Не указан'}
            modelParameters={productData.modelParameters || 'Не указаны'}
            temperatureRange={productData.temperatureRange || 'Не указан'}
            reviews={productData.reviews}
          />
        </div>
      </div>

      {/* Блок CompleteLook */}
      <div className="mt-12 px-6">
        <h2 className="text-xl font-semibold mb-6">Идеи образа от стилиста</h2>
        <CompleteLook productId={productData.id} />

        {/* Блок StylistIdeas */}
        {ideasLoading && <p>Загрузка идей от стилистов...</p>}
        {ideasError && <p className="text-red-500">Ошибка: {ideasError}</p>}
        {!ideasLoading && !ideasError && stylistIdeas && (
          <StylistIdeas items={stylistIdeas} />
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
