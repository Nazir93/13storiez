"use client";

import React, { useEffect, useState } from "react";
import ProductGallery from "@/components/Product/ProductGallery";
import ProductInfo from "@/components/Product/ProductInfo";
import CompleteLook from "@/components/Product/CompleteLook";
import StylistIdeas from "@/components/Product/StylistIdeas";
import { apiUrl } from "@/lib/api";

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
  oldPrice?: string | null;
  description: string;
  colors: string[];
  sizes: string[];
  images: string[];
  videos: string[];
  is_visible?: boolean;
  isVisible?: boolean;
  sku: string | null;
  modelParameters: string | null;
  temperatureRange: string | null;
  reviews?: { rating: number; comment: string }[];
}

interface ProductDetailsProps {
  productData: ProductData | null;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ productData }) => {
  const [stylistIdeas, setStylistIdeas] = useState<StylistIdeaItem[] | null>(
    null
  );
  const [ideasLoading, setIdeasLoading] = useState(false);
  const [ideasError, setIdeasError] = useState<string | null>(null);

  useEffect(() => {
    if (!productData?.id) {
      return;
    }

    const controller = new AbortController();

    const fetchStylistIdeas = async () => {
      setIdeasLoading(true);
      setIdeasError(null);
      try {
        const res = await fetch(
          apiUrl(`/api/stylist-ideas/${productData.id}/ideas`),
          { signal: controller.signal }
        );
        if (!res.ok) {
          if (res.status === 404) {
            setStylistIdeas([]);
            return;
          }
          throw new Error(`Ошибка HTTP: ${res.status}`);
        }
        const data = await res.json();
        setStylistIdeas(data);
      } catch (error: unknown) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }
        if (error instanceof Error) {
          setIdeasError(error.message);
        } else {
          setIdeasError("Неизвестная ошибка");
        }
      } finally {
        setIdeasLoading(false);
      }
    };

    fetchStylistIdeas();

    return () => controller.abort();
  }, [productData?.id]);

  if (!productData) {
    return (
      <div className="text-center text-red-500">
        Данные о продукте недоступны.
      </div>
    );
  }

  const oldPrice = productData.old_price ?? productData.oldPrice ?? undefined;

  return (
    <div className="bg-white">
      <div className="flex flex-col md:flex-row gap-8 p-6">
        <div className="w-full md:w-1/2">
          <ProductGallery
            images={productData.images || []}
            videos={productData.videos || []}
          />
        </div>
        <div className="w-full md:w-1/2">
          <ProductInfo
            id={productData.id}
            title={productData.title}
            price={productData.price}
            oldPrice={oldPrice ?? undefined}
            colors={productData.colors || []}
            sizes={productData.sizes || []}
            description={productData.description}
            sku={productData.sku || "Не указан"}
            modelParameters={productData.modelParameters || "Не указаны"}
            temperatureRange={productData.temperatureRange || "Не указан"}
            reviews={productData.reviews || []}
            image={productData.images?.[0]}
          />
        </div>
      </div>

      <div className="mt-12 px-6">
        <h2 className="text-xl font-semibold mb-6">Идеи образа от стилиста</h2>
        <CompleteLook productId={productData.id} />

        {ideasLoading && <p>Загрузка идей от стилистов...</p>}
        {ideasError && <p className="text-red-500">Ошибка: {ideasError}</p>}
        {!ideasLoading &&
          !ideasError &&
          stylistIdeas &&
          stylistIdeas.length > 0 && <StylistIdeas items={stylistIdeas} />}
      </div>
    </div>
  );
};

export default ProductDetails;
