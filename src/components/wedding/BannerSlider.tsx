'use client';

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

const BannerSlider = () => {
  const slides = [
    { type: "video", src: "/wedding/banner/video.mp4", title: "Festive Collection", subtitle: "Actual", link: "/festive-collection" },
    { type: "image", src: "/wedding/banner/img_mX5F7Av.jpg", title: "SALE", subtitle: "Просмотр", link: "/sale" },
    { type: "image", src: "/wedding/banner/img_qzfWpjP.webp", title: "Gift Shop", subtitle: "View all", link: "/gift-shop" },
    
  ];

  return (
    <div className="relative">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true, el: ".custom-pagination" }}
        loop
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        className="w-full h-screen"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <a href={slide.link} className="block relative w-full h-full">
              <div className="relative w-full h-full">
                {slide.type === "image" ? (
                  <img src={slide.src} alt={slide.title} className="w-full h-full object-cover" />
                ) : (
                  <video src={slide.src} autoPlay muted loop className="w-full h-full object-cover" />
                )}
                <div className="absolute inset-0 flex flex-col justify-end items-center p-6 bg-gradient-to-t from-black/60 to-transparent">
                  <h2 className="text-white text-4xl font-bold text-center mb-2">{slide.title}</h2>
                  <p className="text-white text-lg text-center">{slide.subtitle}</p>
                </div>
              </div>
            </a>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Линия прокрутки вместо dots */}
      <div className="custom-pagination absolute bottom-6 left-0 w-full flex justify-center">
        <div className="w-2/3 h-1 bg-white">
          <div className="swiper-pagination-progressbar" style={{ height: "100%", background: "red" }}></div>
        </div>
      </div>

      {/* Кастомизация стрелок Swiper */}
      <style jsx global>{`
        .swiper-button-next,
        .swiper-button-prev {
          color: white; /* Цвет стрелок */
          width: 50px; /* Ширина стрелок */
          height: 50px; /* Высота стрелок */
        }
        .swiper-button-next::after,
        .swiper-button-prev::after {
          font-size: 30px; /* Размер стрелок */
        }
        .swiper-pagination-progressbar {
          transition: width 0.3s ease;
        }
      `}</style>
    </div>
  );
};

export default BannerSlider;
