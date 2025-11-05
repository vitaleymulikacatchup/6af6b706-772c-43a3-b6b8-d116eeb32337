import React from 'react';

const Hero = () => {
  return (
    <section className="relative h-96 md:h-[500px] overflow-hidden">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/images/hero-bg.jpg)'
        }}
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 gradient-overlay"></div>
      </div>
      
      {/* Hero text */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-yellow-400 hero-text text-center px-4">
          ЕНЕРГІЯ - ЦЕ ЖИТТЯ
        </h1>
      </div>
    </section>
  );
};

export default Hero;