"use client";

import React, { useState } from "react";
import Image from "next/image";
import { normalizeMediaUrl } from "@/lib/media";

interface ProductGalleryProps {
  images: string[];
  videos?: string[];
}

const ProductGallery: React.FC<ProductGalleryProps> = ({
  images,
  videos = [],
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const sanitizedImages = (images || [])
    .map((image) => normalizeMediaUrl(String(image).replace(/^\{|\}$/g, "")))
    .filter(Boolean);

  const sanitizedVideos = (videos || [])
    .map((video) => normalizeMediaUrl(video))
    .filter((v) => v !== "/images/placeholder.jpg" || videos.includes(v));

  const allMedia =
    sanitizedImages.length || sanitizedVideos.length
      ? [...sanitizedImages, ...sanitizedVideos]
      : ["/images/placeholder.jpg"];

  const openModal = (index: number) => {
    setCurrentIndex(index);
    setIsModalOpen(true);
  };

  return (
    <div>
      <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {allMedia.map((media, index) => {
          const isVideo = /\.(mp4|webm|ogg)(\?|$)/i.test(media);
          return (
            <button
              type="button"
              key={`${media}-${index}`}
              className="relative aspect-[3/4] bg-gray-50 overflow-hidden"
              onClick={() => openModal(index)}
            >
              {isVideo ? (
                <video
                  src={media}
                  className="w-full h-full object-cover"
                  muted
                />
              ) : (
                <Image
                  src={media}
                  alt={`Media ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 50vw, 25vw"
                />
              )}
            </button>
          );
        })}
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/\.(mp4|webm|ogg)(\?|$)/i.test(allMedia[currentIndex]) ? (
              <video
                src={allMedia[currentIndex]}
                controls
                autoPlay
                className="w-full max-h-[80vh]"
              />
            ) : (
              <Image
                src={allMedia[currentIndex]}
                alt="Preview"
                width={1200}
                height={1600}
                className="w-full h-auto max-h-[80vh] object-contain"
              />
            )}
            <div className="flex justify-between mt-4 text-white">
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex(
                    (currentIndex - 1 + allMedia.length) % allMedia.length
                  )
                }
              >
                Назад
              </button>
              <button type="button" onClick={() => setIsModalOpen(false)}>
                Закрыть
              </button>
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((currentIndex + 1) % allMedia.length)
                }
              >
                Далее
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
