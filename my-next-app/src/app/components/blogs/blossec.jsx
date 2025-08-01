'use client';
import { useRef, useState } from 'react';
import avt from "../../../../assests/banners/avataro.jpg"


// In a Next.js project, you would import the Image component like this
// import Image from 'next/image';

// We'll simulate the Image component for this self-contained environment.
// In a real Next.js app, this part would be handled by the framework.
function Image({ src, alt, width, height, className }) {
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
    />
  );
}


export default function App() {
  // Array of mock blog data. Using placeholder images and text.
  const blogs = [
    {
      image: avt,
      title: 'Kickoff of the Digital Innovation Festival...',
      description: 'The Puget Sound Is A Hub Of Aquatic Activity, And With Water Comes A Vibrant Boating Community....',
      author: 'James',
      date: 'August 18, 2022',
      avt: avt,
    },
    {
      image: avt,
      title: 'A Deep Dive into Modern Web Development...',
      description: 'Exploring the latest trends in React, state management, and server-side rendering for improved performance.',
      author: 'Sarah L.',
      date: 'July 15, 2022',
      avt: avt,
    },
    {
      image: avt,
      title: 'The Future of AI in Content Creation...',
      description: 'How artificial intelligence is changing the way we write, design, and market content online.',
      author: 'Alex K.',
      date: 'June 29, 2022',
      avt: avt,
    },
    {
      image: avt,
      title: 'Mastering Productivity with a Single Tool...',
      description: 'A comprehensive guide to using a single app to manage your tasks, notes, and calendar efficiently.',
      author: 'Michael R.',
      date: 'May 10, 2022',
      avt: avt,
    },
    {
      image: avt,
      title: 'Building a Portfolio That Gets Noticed...',
      description: 'Tips and tricks for creating an online portfolio that stands out to recruiters and clients.',
      author: 'Jessica P.',
      date: 'April 22, 2022',
      avt: avt,
    },
    {
      image: avt,
      title: 'The Art of Visual Storytelling in UI/UX...',
      description: 'Learn how to use design principles to tell compelling stories and create engaging user experiences.',
      author: 'Daniel W.',
      date: 'March 8, 2022',
      avt: avt,
    },
    {
      image: avt,
      title: 'Your Guide to Starting an E-commerce...',
      description: 'Everything you need to know from setting up your store to marketing your products online.',
      author: 'Emily H.',
      date: 'February 14, 2022',
      avt: avt,
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      <BlogSection blogs={blogs} />
    </div>
  );
}

// Parent component that displays a carousel of BlogCard components
function BlogSection({ blogs }) {
  const containerRef = useRef(null);

  // Function to handle horizontal scrolling of the carousel
  const scroll = (offset) => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-white py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Blog</h2>
          <div className="flex gap-2">
            {/* Left scroll button with an SVG icon */}
            <button onClick={() => scroll(-320)} className="p-2 rounded-full shadow-md text-gray-600 bg-gray-50 hover:bg-gray-200 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6"/>
              </svg>
            </button>
            {/* Right scroll button with an SVG icon */}
            <button onClick={() => scroll(320)} className="p-2 rounded-full shadow-md text-gray-600 bg-gray-50 hover:bg-gray-200 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6"/>
              </svg>
            </button>
          </div>
        </div>

        {/* The carousel container. The custom 'scrollbar-hide' utility is used here. */}
        <div 
          ref={containerRef} 
          className="flex overflow-x-scroll gap-6 py-4 px-1 -mx-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {blogs.map((item, i) => (
            // Each individual card slide
            <div className="min-w-[320px] lg:min-w-[360px]" key={i}>
              <BlogCard {...item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// The BlogCard component, which is used by BlogSection
function BlogCard({ image, title, description, author, date, avt }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl w-full overflow-hidden">
      <div className="relative h-48 w-full">
        {/*
          Using the Next.js Image component here for the main blog image.
          In a real Next.js app, this would optimize the image.
          Note: 'fill' is used to make the image responsive within the parent div.
        */}
        <Image
          src={image}
          alt={title}
          layout="fill"
          objectFit="cover"
          className="rounded-t-xl"
        />
      </div>

      <div className="p-5 flex flex-col gap-3">
        <h3 className="font-semibold text-lg text-gray-900 leading-tight">{title}</h3>
        <p className="text-sm text-gray-500 font-normal leading-snug">{description}</p>
        
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-3">
            {/*
              Using the Next.js Image component for the avatar as well.
              Fixed width and height are used for the small avatar image.
            */}
            <Image
              src={avt}
              alt={author}
              width={40}
              height={40}
              className="rounded-full object-cover border-2 border-gray-100 shadow-sm"
            />
            
            <div className="flex flex-col text-sm">
              <span className="font-medium text-gray-900">{author}</span>
              <span className="text-xs text-gray-400">{date}</span>
            </div>
          </div>
          
          <button 
            className="p-2 rounded-full transition-colors duration-200"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            aria-label="Bookmark"
          >
            <svg 
              className={`w-6 h-6 transform transition-all duration-200 ${
                isHovered ? 'scale-110 text-gray-700' : 'text-gray-400'
              }`} 
              viewBox="0 0 24 24" 
              fill="currentColor" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M5 2H19C19.5523 2 20 2.44772 20 3V22.25L12 18.5L4 22.25V3C4 2.44772 4.44772 2 5 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
