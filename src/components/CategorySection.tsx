'use client';

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import Image from "next/image"; // Импортируем компонент Image

const categories = [
  {
    title: "Постельное белье",
    subtitle: "РЕКОМЕНДАЦИЯ",
    image: "/images/1.jpg",
    link: "/categories/bed-linen",
  },
  {
    title: "Одежда для дома",
    subtitle: "РЕКОМЕНДАЦИЯ",
    image: "/images/2.jpg",
    link: "/categories/home-wear",
  },
  {
    title: "Предметы интерьера",
    subtitle: "РЕКОМЕНДАЦИЯ",
    image: "/images/3.jpg",
    link: "/categories/interior-items",
  },
  {
    title: "Полотенца и халаты",
    subtitle: "РЕКОМЕНДАЦИЯ",
    image: "/images/4.jpg",
    link: "/categories/towels-robes",
  },
];

const CategorySlider = () => {
  return (
    <div className="relative bg-white py-6">
      {/* Слайдер */}
      <div className="overflow-hidden px-0">
        <Swiper
          modules={[Navigation]}
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
            disabledClass: "opacity-0", // Прячем стрелки, если они недоступны
          }}
          slidesPerView={2.5} // Показываем два слайда полностью и половину третьего
          centeredSlides={false}
          className="w-full h-[75vh]" // Высота слайдера
          spaceBetween={0} // Уменьшили расстояние между слайдами
        >
          {categories.map((category, index) => (
            <SwiperSlide
              key={index}
              className="h-full flex-shrink-0 relative group cursor-pointer"
            >
              {/* Курсор мыши заменяем текстом "Смотреть" */}
              <div className="absolute inset-0 flex justify-center items-center">
                <p className="text-white text-lg font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  Смотреть
                </p>
              </div>
              <a
                href={category.link}
                className="relative block w-full h-full overflow-hidden border-none"
              >
                {/* Изображение */}
                <Image
                  src={category.image}
                  alt={category.title}
                  layout="fill" // Занимает весь размер родителя
                  objectFit="cover" // Подгоняет изображение под размеры
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                {/* Текст поверх изображения */}
                <div className="absolute inset-0 flex flex-col justify-end items-start p-6 bg-gradient-to-t from-black/70 to-transparent">
                  <p className="text-white text-sm mb-2 uppercase tracking-wider">
                    {category.subtitle}
                  </p>
                  <h2 className="text-white text-xl font-bold">
                    {category.title}
                  </h2>
                </div>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Прячем стрелку слева, если она недоступна */}
        <div className="swiper-button-prev opacity-0 absolute left-0"></div>
        <div className="swiper-button-next absolute right-0"></div>
      </div>
    </div>
  );
};

export default CategorySlider;
