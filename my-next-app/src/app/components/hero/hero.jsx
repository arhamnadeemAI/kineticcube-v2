'use client';

import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Image from 'next/image';

import cube from '../../../../assests/banners/main.gif';
import bg from '../../../../assests/banners/bg.png';
import '../hero/hero.css';

const banners = [
  {
    id: 1,
    bg: bg,
    cube: cube,
    title: 'Transform Your Business with AI Innovation',
    description:
      'Leverage cutting-edge artificial intelligence and automation to build intelligent, scalable applications that accelerate growth and efficiency.',
    button: 'Explore AI Solutions',
  },
  {
    id: 2,
    bg: bg,
    cube: cube,
    title: 'Boost Brand Visibility with Data-Driven Marketing',
    description:
      'Leverage cutting-edge artificial intelligence and automation to build intelligent, scalable applications that accelerate growth and efficiency.',
    button: 'Discover our Marketing Services',
  },
  {
    id: 3,
    bg: bg,
    cube: cube,
    title: 'Create Scalable E-Commerce Platforms & Web Apps',
    description:
      'Leverage cutting-edge artificial intelligence and automation to build intelligent, scalable applications that accelerate growth and efficiency.',
    button: 'Start Your Digital Journey',
  },
];

export default function AIHeroSlider() {
  const swiperRef = useRef(null);

  return (
    <div className="w-full h-screen relative">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        loop
        autoplay={{ delay: 5000 }}
        pagination={{
          clickable: true,
          bulletClass: 'swiper-pagination-bullet !bg-white/80 !opacity-100',
          bulletActiveClass: '!bg-white',
        }}
        navigation={{
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        }}
        className="h-full"
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
      >
        {banners.map((banner) => (
          <SwiperSlide key={banner.id}>
            {/* Background Image */}
            <div className="absolute inset-0 -z-10">
              <Image
                src={banner.bg}
                alt="Background"
                fill
                quality={100}
                className="object-cover"
                priority
              />
            </div>

            {/* Content */}
            <div className="w-full h-full flex items-center justify-center">
              <div className="max-w-9xl mx-auto px-6 py-10 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
                {/* Text Content */}
                <div className="text-white max-w-200">
                  <h1 className="text-[32px] sm:text-[48px] md:text-[56px] lg:text-[64px] xl:text-[72px] font-extrabold leading-tight mb-6 drop-shadow-md">
                    {banner.title.split(' ').map((word, idx) => (
                      <span key={idx} className="block md:inline">
                        {word}{' '}
                      </span>
                    ))}
                  </h1>

                  <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-[800px] mb-8">
                    {banner.description}
                  </p>

                  <button className="group bg-white text-[#4bbdec] px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 ease-in-out hover:bg-[#4bbdec] hover:text-white hover:px-12 flex items-center gap-2 shadow-lg">
                    <svg
                      className="hidden group-hover:block w-4 h-4 fill-white transition scale-150"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <polygon points="4,3 16,10 4,17" />
                    </svg>
                    {banner.button}
                  </button>
                </div>

                {/* Cube Image */}
                <div className="hidden md:block relative w-[330px] h-[330px] xl:w-[360px] xl:h-[460px]">
                  <Image
                    src={banner.cube}
                    alt="AI Cube"
                    fill
                    quality={100}
                    className="object-contain animate-float"
                    priority
                  />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}

        {/* Custom Navigation Buttons */}
        <button
          onClick={() => swiperRef.current?.slidePrev()}
          className="custom-prev absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full backdrop-blur-sm bg-white/20 border border-white/20 hover:bg-white/30 transition-all flex items-center justify-center"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="white"
            className="w-6 h-6"
          >
            <path d="M13.293 6.293L7.586 12l5.707 5.707 1.414-1.414L10.414 12l4.293-4.293z" />
          </svg>
        </button>

        <button
          onClick={() => swiperRef.current?.slideNext()}
          className="custom-next absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full backdrop-blur-sm bg-white/20 border border-white/20 hover:bg-white/30 transition-all flex items-center justify-center"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="white"
            className="w-6 h-6"
          >
            <path d="M10.707 17.707L16.414 12l-5.707-5.707-1.414 1.414L13.586 12l-4.293 4.293z" />
          </svg>
        </button>
      </Swiper>
    </div>
  );
}
