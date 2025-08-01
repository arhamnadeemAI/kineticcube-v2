'use client';

import FooterOffice from "./footerin";
import Image from 'next/image';
import { useEffect } from 'react';
import Cube from "../../../../assests/logo/cube.png"

const offices = [
  {
    flag: '/images/flags/usa.png',
    country: 'USA',
    address: '790 4th St N #902, St. Petersburg FL 33701',
    phone: 'Phone: +1 202 913 6904',
  },
  {
    flag: '/images/flags/canada.png',
    country: 'CANADA',
    address: '26 Adaikodane Drive, Brampton L6V 4X8',
    phone: 'Phone: +1 902 250 6446',
  },
  {
    flag: '/images/flags/australia.png',
    country: 'AUSTRALIA',
    address: '87-89 Gifford Street, Adelaide',
    phone: 'Phone: +61 273 718 5952',
  },
  {
    flag: '/images/flags/pakistan.png',
    country: 'PAKISTAN',
    address: 'Office 622, 6th Floor, Siddiq Trade Center, Main Boulevard, Gulberg III',
    phone: 'Phone: +92 370 4360406',
  },
  {
    flag: '/images/flags/zimbabwe.png',
    country: 'ZIMBABWE',
    address: 'Harare – Zimbabwe',
    phone: 'Phone: +263 718 189 1692',
  },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-white border-t pt-16 pb-10 px-4 sm:px-6 md:px-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Left Column */}
        <div>
          <h4 className="text-gray-900 font-semibold text-lg mb-2">Innovation in Action</h4>
          <p className="text-sm text-gray-700 mb-6">
            <strong>Kinetic Kube</strong>: Your Partner for Creative Digital Solutions, Transforming Brands into Success Stories.
          </p>
          <h5 className="font-medium text-sm text-gray-800 mb-2">Menu</h5>
          <ul className="text-sm text-gray-600 space-y-1">
            <li><a href="/services" className="hover:underline">Services</a></li>
            <li><a href="/projects" className="hover:underline">Projects</a></li>
            <li><a href="/process" className="hover:underline">Our Process</a></li>
            <li><a href="/about" className="hover:underline">About Us</a></li>
            <li><a href="/contact" className="hover:underline">Contact Us</a></li>
          </ul>
        </div>

        {/* Center Column */}
        <div>
          <h4 className="text-gray-900 font-semibold text-lg mb-4">Our Global Presence</h4>
          <div className="space-y-3">
            {offices.map((office, i) => (
              <FooterOffice key={i} {...office} />
            ))}
          </div>
        </div>

        {/* Right Column (scroll to top + cube) */}
        <div className="flex flex-col justify-between">
          <div className="mb-10">
            <h4 className="text-center text-gray-800 font-medium text-sm mb-1">
              For all inquiries, email us at:
            </h4>
            <a
              href="mailto:Connect@kinetickube.co"
              className="text-center block text-blue-600 font-semibold text-sm underline"
            >
              Connect@kinetickube.co
            </a>
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-10 h-10 mx-auto bg-gray-900 text-white rounded-full flex items-center justify-center hover:bg-gray-700 transition"
          >
            ↑
          </button>
        </div>
      </div>

      {/* Decorative Half Cube */}
      <div className="absolute bottom-0 left-0 w-48 sm:w-56 md:w-64 translate-y-1/4 pointer-events-none">
        <Image
          src={Cube}
          alt="Decorative Cube"
          width={256}
          height={256}
          className="object-contain"
        />
      </div>
    </footer>
  );
}
