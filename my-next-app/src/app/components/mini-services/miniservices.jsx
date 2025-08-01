'use client';
import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './mini.css'; // Import the new CSS file

export const MiniServices = () => {
 const containerRef = useRef(null);

 const scroll = (offset) => {
  if (containerRef.current) {
   containerRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  }
 };

 const services = [
  {
   title: 'Custom Software',
   description: 'Validate your business idea with in-depth research and expert workshops. We provide technical insights and strategic guidance to ensure your concept is market-ready and scalable.',
  },
  {
   title: 'Mobile Apps',
   description: 'Build engaging, high-performance mobile apps for iOS, Android, or hybrid platforms. From concept to launch, we create seamless experiences that delight users and drive growth.',
  },
  {
   title: 'E-commerce',
   description: 'Create modern, scalable e-commerce solutions designed for conversion. We build sleek online stores that not only look great but also optimize the shopping experience for maximum sales.',
  },
  {
   title: 'Artificial Intelligence',
   description: 'Unlock the power of AI to gain actionable insights, automate operations, and drive innovation. Our intelligent solutions enhance business efficiency and future-proof your strategy.',
  },
 ];

 return (
  <section className="mini-services-section">
   <div className="mini-services-container">
    <div className="mini-services-header">
     <div className="mini-services-title-wrapper">
      <h2 className="mini-services-title">What would you like to get done?</h2>
     </div>
     <div className="mini-services-controls">
      <button className="all-services-button">All Services</button>
      <button onClick={() => scroll(-300)} className="scroll-button">
       <ChevronLeft size={30} />
      </button>
      <button onClick={() => scroll(300)} className="scroll-button">
       <ChevronRight size={30} />
      </button>
     </div>
    </div>
    <div ref={containerRef} className="services-carousel">
     {services.map((service, index) => (
      <ServiceCard key={index} title={service.title} description={service.description} />
     ))}
   </div>
   </div>
  </section>
 );
};

const ServiceCard = ({ title, description }) => {
 return (
  <div className="service-card">
   <div className="service-card-inner">
    {/* Top Indicator */}
    <div className="service-indicator">
     <div className="service-indicator-line"></div>
     <div className="service-indicator-dot"></div>
    </div>

    {/* Description Text */}
    <p className="service-description">{description}</p>

    {/* Bottom Button */}
    <button className="service-button">
     {title}
    </button>
   </div>
  </div>
 );
};