'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';

// This is a self-contained version, so we'll use a placeholder for the image
const PLACEHOLDER_IMAGE = 'https://placehold.co/300x300/cccccc/333333?text=Decorative';

export default function App() {
  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center">
      <CTAConnect />
    </div>
  );
}

function CTAConnect() {
  const [showImage, setShowImage] = useState(false);

  return (
    <section className="bg-emerald-500 py-16 px-6 relative overflow-hidden rounded-xl shadow-lg w-full max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto text-white">
        {/* Left side with text content */}
        <div className="text-center md:text-left mb-8 md:mb-0">
          <h2 className="text-lg font-normal mb-2">
            Work with us
          </h2>
          <p className="text-3xl sm:text-4xl font-bold leading-tight">
            We would love to hear more <br />about your project
          </p>
        </div>

        {/* Right side with the "Lets Connect" button */}
        <div className="relative">
          <button
            className="bg-white text-emerald-600 w-48 h-48 sm:w-56 sm:h-56 rounded-full font-bold text-lg shadow-2xl hover:bg-gray-100 transition-transform transform hover:scale-105 duration-300"
            onClick={() => setShowImage(true)}
          >
            Lets Connect
          </button>

          {/* Conditional rendering for the decorative image. The image from the original code
              is removed as it's not present in the new design.
          */}
        </div>
      </div>
    </section>
  );
}
