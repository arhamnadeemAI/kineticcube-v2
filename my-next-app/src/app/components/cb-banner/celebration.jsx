'use client';
import './celebration.css';

export const CelebrationBanner = () => {
  return (
    <section className="celebration-section">
      <div className="celebration-container">
        {/* The new CSS-based logo, structured to match the provided CSS */}
        <div className="celebration-logo-container">
          <div className="logo-1-container">
            <div className="logo-block logo-1-green-corner"></div>
            <div className="logo-block logo-1-pink-square"></div>
            <div className="logo-block logo-1-blue-square"></div>
            <div className="logo-block logo-1-red-rect"></div>
            <div className="logo-block logo-1-yellow-rect"></div>
          </div>
          <div className="logo-5-container">
            <div className="logo-block logo-5-green-square"></div>
            <div className="logo-block logo-5-yellow-corner"></div>
            <div className="logo-block logo-5-red-square"></div>
            <div className="logo-block logo-5-purple-square"></div>
            <div className="logo-block logo-5-pink-circle"></div>
            <div className="logo-block logo-5-blue-corner"></div>
          </div>
        </div>

        {/* Right Content */}
        <div className="celebration-content-container">
          <h1 className="celebration-title">
            Celebrating 15 Years <br className="hidden-br" />
            of Transforming <br className="hidden-br" />
            <span className="celebration-brand-text">Brands</span>
          </h1>

          <div className='sdiv'>
          <p className="celebration-subtitle">
            Reflecting on a quarter-century of moments and milestones
            that brought us to where we are today.
          </p>
          </div>

          <button className="celebration-button">
            Explore our journey
          </button>
        </div>
      </div>
    </section>
  );
};
