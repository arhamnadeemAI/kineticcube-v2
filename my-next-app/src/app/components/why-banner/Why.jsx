'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import cubeImg from "../../../../assests/banners/blackcube.png"; // update path if needed

const animatedWords = [
  'minds',
  'ideas',
  'creators',
  'coders',
  'leaders',
  'innovators',
  'thinkers',
  'builders',
  'dreamers',
  'strategists',
];

export const WhyKineticKube = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % animatedWords.length);
    }, 300); 
    return () => clearInterval(interval);
  }, []);
  

  return (
    <section className="bg-gradient-to-r from-blue-800 to-blue-400 text-white py-20 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left Content */}
        <div className="text-center md:text-left"
        style={{
            display:'flex',
            flexDirection:'column',
            justifyContent:'space-between',
            alignItems:'baseline',

        }}>
          <p className="text-white text-lg mb-2">
            Why <span className="font-semibold">kinetickube</span>?
          </p>

          <h1 className="text-4xl sm:text-5xl font-extrabold">
            Brighter{' '}
            <span className="relative inline-block">
              <span className="text-white transition-opacity duration-500 ease-in-out">
                {animatedWords[index]}
              </span>
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-white transform scale-x-100 origin-left animate-pulse"></span>
            </span>
          </h1>

          <button className="mt-6 px-6 py-2 bg-white text-blue-600 font-semibold rounded-full shadow hover:shadow-lg transition"
          style={{
            marginTop:'100px',
            width:'158px',
            height:'52px'
          }}>
            About us
          </button>
        </div>

        {/* Right Image */}
        <div className="w-64 sm:w-80 flex-shrink-0">
          <Image
            src={cubeImg}
            alt="Kinetic Cube"
            width={320}
            height={320}
            className="w-full h-auto object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
};
