'use client';

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

// Массив историй (статический)
const stories = [
  {
    id: "1",
    title: "Создавая волшебство",
    subtitle: "ИСТОРИЯ",
    image: "/wedding/history/history.jpg",
    link: "/stories/magic",
  },
  {
    id: "2",
    title: "Dreams come true",
    subtitle: "ИСТОРИЯ",
    image: "/wedding/history/history1.jpg",
    link: "/stories/dreams",
  },
  {
    id: "3",
    title: "Ветер с севера",
    subtitle: "ИСТОРИЯ",
    image: "/wedding/history/history2.jpg",
    link: "/stories/north",
  },
  {
    id: "4",
    title: "Ритуалы дня",
    subtitle: "ИСТОРИЯ",
    image: "/wedding/history/history3.jpg",
    link: "/stories/rituals",
  },
  {
    id: "5",
    title: "Замечая красоту",
    subtitle: "ИСТОРИЯ",
    image: "/wedding/history/history4.jpg",
    link: "/stories/beauty",
  },
];

const StorySlider = () => {
  return (
    <div className="relative bg-white py-6">
      {/* Заголовок */}
      <h2 className="text-black text-3xl font-bold text-center mb-6">Истории</h2>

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
          {stories.map((story) => (
            <SwiperSlide
              key={story.id}
              className="h-full flex-shrink-0 relative group cursor-pointer"
            >
              {/* Текст "Смотреть" при наведении */}
              <div className="absolute inset-0 flex justify-center items-center">
                <p className="text-white text-lg font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  Смотреть
                </p>
              </div>
              <a
                href={story.link}
                className="relative block w-full h-full overflow-hidden"
              >
                {/* Изображение */}
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
                {/* Текст поверх изображения */}
                <div className="absolute inset-0 flex flex-col justify-end items-start p-6 bg-gradient-to-t from-black/70 to-transparent">
                  <p className="text-white text-sm mb-2 uppercase tracking-wider">
                    {story.subtitle}
                  </p>
                  <h2 className="text-white text-xl font-bold">
                    {story.title}
                  </h2>
                </div>
              </a>
            </SwiperSlide>
          ))}

          {/* Раздел "Все истории" */}
          <SwiperSlide className="h-full flex-shrink-0 relative bg-white flex items-end justify-center cursor-pointer p-6">
            <a
              href="/stories"
              className="text-black text-xl font-bold"
            >
              Все истории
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

export default StorySlider;
