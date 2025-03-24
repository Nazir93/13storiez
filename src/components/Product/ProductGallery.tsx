'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface ProductGalleryProps {
  images: string[];
  videos?: string[];
}

const ProductGallery: React.FC<ProductGalleryProps> = ({ images, videos = [] }) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const sanitizedImages = images.map((image) =>
    image.startsWith('/') ? image : `/${image.replace(/^\{|\}$/g, '')}`
  );

  const allMedia = [...sanitizedImages, ...videos];

  const openModal = (index: number) => {
    setCurrentIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const nextMedia = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % allMedia.length);
  };

  const prevMedia = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + allMedia.length) % allMedia.length);
  };

  return (
    <div>
      <div className="grid gap-4 grid-cols-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {allMedia.map((media, index) => (
          <div key={index} className="relative">
            {media.endsWith('.mp4') ? (
              <video
                controls
                className="w-full h-full object-cover cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation(); // Избегаем конфликтов с модальным окном
                  openModal(index);
                }}
                onPlay={(e) => {
                  const currentVideo = e.target as HTMLVideoElement;
                  const allVideos = document.querySelectorAll('video');
                  allVideos.forEach((video) => {
                    if (video !== currentVideo) {
                      video.pause(); // Останавливаем другие видео
                    }
                  });
                }}
              >
                <source src={media} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <Image
                src={media}
                alt={`Media ${index}`}
                width={500}
                height={300}
                className="w-full h-full object-cover cursor-pointer"
                onClick={() => openModal(index)}
                onError={() => {
                  console.error(`Ошибка загрузки изображения: ${media}`);
                }}
              />
            )}
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center">
          <button
            className="absolute top-4 right-4 text-white text-2xl"
            onClick={closeModal}
          >
            ✕
          </button>
          <button
            className="absolute left-4 text-white text-2xl"
            onClick={prevMedia}
          >
            ←
          </button>

          {allMedia[currentIndex].endsWith('.mp4') ? (
            <video
              controls
              autoPlay
              className="max-w-full max-h-full object-contain"
              onPause={(e) => {
                const currentVideo = e.target as HTMLVideoElement;
                currentVideo.currentTime = 0; // Сбрасываем видео при паузе
              }}
            >
              <source src={allMedia[currentIndex]} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          ) : (
            <Image
              src={allMedia[currentIndex]}
              alt={`Fullscreen Media ${currentIndex}`}
              width={1000}
              height={600}
              className="max-w-full max-h-full object-contain"
            />
          )}

          <button
            className="absolute right-4 text-white text-2xl"
            onClick={nextMedia}
          >
            →
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
