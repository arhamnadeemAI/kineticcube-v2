'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import TestimonialCard from "./testcrad.jsx";
import avt from "../../../../assests/banners/avataro.jpg"
import './test.css'

const testimonials = [
  {
    avatar: avt,
    name: 'Precious N.',
    role: 'Marketing Manager, Global Brands',
    content: 'We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!',  },
  {
    avatar: avt,
    name: 'Natoya M.',
    role: 'Ecommerce Consultant',
    content: 'We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!',  },
  {
    avatar: avt,
    name: 'Taylor Winslow',
    role: 'CEO, MetroVista',
    content: 'We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!',  },
   {
    avatar: avt,
    name: 'Taylor Winslow',
    role: 'CEO, MetroVista',
    content: 'We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!',  },
   {
    avatar: avt,
    name: 'Taylor Winslow',
    role: 'CEO, MetroVista',
    content: 'We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!',  },
   {
    avatar: avt,
    name: 'Taylor Winslow',
    role: 'CEO, MetroVista',
    content: 'We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!We hired them for a complete website redesign. The final result brought in 40% traffic increase in just two months!',
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#1f1f1f] py-24 px-6"> {/* darker, neutral gray */}
      <h2 className="text-white text-3xl sm:text-4xl font-bold text-center mb-16">
        What Our Clients Say About Us
      </h2>
      <div className="max-w-6xl mx-auto relative">
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          navigation
          breakpoints={{
            640: { slidesPerView: 1.2 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((item, i) => (
            <SwiperSlide key={i}>
              <TestimonialCard {...item} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Glassy navigation arrows */}
        <style jsx global>{`
          
        `}</style>
      </div>
    </section>
  );
}
