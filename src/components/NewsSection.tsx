'use client';

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

// Массив новостей (статический)
const news = [
  {
    id: "1",
    title: "Риналь Мухаметов",
    subtitle: "НОВОСТЬ",
    image: "/news/news1.jpg",
    link: "/news/rinal-mukhametov",
  },
  {
    id: "2",
    title: "Маша Михайлова",
    subtitle: "НОВОСТЬ",
    image: "/news/news2.jpg",
    link: "/news/masha-mikhailova",
  },
  {
    id: "3",
    title: "Александр Горчилин",
    subtitle: "НОВОСТЬ",
    image: "/news/news3.jpg",
    link: "/news/alexander-gorchilin",
  },
  {
    id: "4",
    title: "Нам 10 лет",
    subtitle: "НОВОСТЬ",
    image: "/news/news4.jpg",
    link: "/news/10-years",
  },
  {
    id: "5",
    title: "Зима в городе",
    subtitle: "НОВОСТЬ",
    image: "/news/news5.jpg",
    link: "/news/winter-in-city",
  },
];

const NewsSlider = () => {
  return (
    <div className="relative bg-white py-6">
      {/* Заголовок */}
      <h2 className="text-black text-3xl font-bold text-center mb-6">Новости</h2>

      {/* Слайдер */}
      <div className="overflow-hidden px-0">
        <Swiper
          modules={[Navigation]}
          navigation={{
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
            disabledClass: 'opacity-0',
          }}
          slidesPerView={2.5}
          centeredSlides={false}
          className="w-full h-[75vh]"
          spaceBetween={0}
        >
          {news.map((item) => (
            <SwiperSlide
              key={item.id}
              className="h-full flex-shrink-0 relative group cursor-pointer"
            >
              {/* Текст "Смотреть" при наведении */}
              <div className="absolute inset-0 flex justify-center items-center">
                <p className="text-white text-lg font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  Смотреть
                </p>
              </div>
              <a
                href={item.link}
                className="relative block w-full h-full overflow-hidden"
              >
                {/* Изображение */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
                {/* Текст поверх изображения */}
                <div className="absolute inset-0 flex flex-col justify-end items-start p-6 bg-gradient-to-t from-black/70 to-transparent">
                  <p className="text-white text-sm mb-2 uppercase tracking-wider">
                    {item.subtitle}
                  </p>
                  <h2 className="text-white text-xl font-bold">
                    {item.title}
                  </h2>
                </div>
              </a>
            </SwiperSlide>
          ))}

          {/* Раздел "Все новости" */}
          <SwiperSlide className="h-full flex-shrink-0 relative bg-white flex items-end justify-center cursor-pointer p-6">
            <a
              href="/news"
              className="text-black text-xl font-bold"
            >
              Все новости
            </a>
          </SwiperSlide>
        </Swiper>

        {/* Кнопки навигации */}
        <div className="swiper-button-prev opacity-0 absolute left-0"></div>
        <div className="swiper-button-next absolute right-0"></div>
      </div>
    </div>
  );
};

export default NewsSlider;
