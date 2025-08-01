"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import logo from "../../../../assests/logo/cube.png"; 
import cube from "../../../../assests/logo/logo.png"

import "./navbar.css";

export default function ScrollHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const variants = {
    initial: { height: 94 },
    scroll: { height: 70 },
  };

  return (
    <motion.header
      animate={scrolled ? "scroll" : "initial"}
      variants={variants}
      transition={{ duration: 0.25 }}
      className="header"
    >
      <div className="container">
        
        {/* Logo with Next.js Image */}
        <Link href="/" className="logo-link">
          <div className="logo-image-container">
            <Image
              src={logo}
              alt="kinetickube logo"
              fill
              priority
              sizes="100px"
              className="main-logo"
            />
          </div>
          <div className="logo-text-container">
            <Image
              src={cube}
              alt="kinetickube logo"
              fill
              priority
              sizes="160px"
              className="logo-text"
            />
          </div>
        </Link>

        {/* Nav links with Next.js Link */}
        <nav className="nav">
          <ul className="nav-list">
            {["Services", "Projects", "OurProcess", "About"].map((label) => (
              <li key={label} className="nav-item">
                <Link
                  href={`#${label.toLowerCase()}`}
                  className="nav-link"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA Buttons */}
        <div className="cta-buttons">
          <button className="search-button" aria-label="Search">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
          <Link
            href="#contact-us"
            className="cta-button contact-button"
          >
            Contact Us
          </Link>
          <Link
            href="#consultation"
            className="cta-button consultation-button"
          >
            Book Free Consultation
          </Link>
        </div>
      </div>
    </motion.header>
  );
}