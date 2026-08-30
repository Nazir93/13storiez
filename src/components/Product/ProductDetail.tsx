"use client";

import React, { useEffect, useState } from "react";
import ProductGallery from "@/components/Product/ProductGallery";
import ProductInfo from "@/components/Product/ProductInfo";
import CompleteLook from "@/components/Product/CompleteLook";
import StylistIdeas from "@/components/Product/StylistIdeas";
import { apiFetch, ApiError } from "@/lib/api";
import { normalizeMediaUrl } from "@/lib/media";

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
  price: string | number;
  old_price?: string | number | null;
  oldPrice?: string | number | null;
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
    if (!productData?.id) return;

    const controller = new AbortController();

    const fetchStylistIdeas = async () => {
      setIdeasLoading(true);
      setIdeasError(null);
      try {
        const data = await apiFetch<StylistIdeaItem[]>(
          `/api/stylist-ideas/${productData.id}/ideas`,
          { signal: controller.signal }
        );
        setStylistIdeas(Array.isArray(data) ? data : []);
      } catch (error: unknown) {
        if (error instanceof Error && error.name === "AbortError") return;
        if (error instanceof ApiError && error.status === 404) {
          setStylistIdeas([]);
          return;
        }
        setIdeasError(
          error instanceof Error ? error.message : "Неизвестная ошибка"
        );
      } finally {
        setIdeasLoading(false);
      }
    };

    fetchStylistIdeas();
    return () => controller.abort();
  }, [productData?.id]);

  if (!productData) {
    return (
      <div className="text-center text-red-500 p-8">
        Данные о продукте недоступны.
      </div>
    );
  }

  const oldPriceRaw = productData.old_price ?? productData.oldPrice;
  const oldPrice =
    oldPriceRaw != null && oldPriceRaw !== ""
      ? String(oldPriceRaw)
      : undefined;
  const image = normalizeMediaUrl(productData.images?.[0]);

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
            price={String(productData.price)}
            oldPrice={oldPrice}
            colors={productData.colors || []}
            sizes={productData.sizes || []}
            description={productData.description}
            sku={productData.sku || "Не указан"}
            modelParameters={productData.modelParameters || "Не указаны"}
            temperatureRange={productData.temperatureRange || "Не указан"}
            reviews={productData.reviews || []}
            image={image}
          />
        </div>
      </div>

      <div className="mt-12 px-6 pb-12">
        <h2 className="text-xl font-semibold mb-6">Идеи образа от стилиста</h2>
        <CompleteLook productId={productData.id} />

        {ideasLoading && (
          <p className="text-sm text-gray-500 mt-4">
            Загрузка идей от стилистов...
          </p>
        )}
        {ideasError && (
          <p className="text-red-500 mt-4">Ошибка: {ideasError}</p>
        )}
        {!ideasLoading &&
          !ideasError &&
          stylistIdeas &&
          stylistIdeas.length > 0 && <StylistIdeas items={stylistIdeas} />}
      </div>
    </div>
  );
};

export default ProductDetails;
