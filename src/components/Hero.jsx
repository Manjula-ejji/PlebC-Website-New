import React from 'react';

export default function Hero() {
  return (
    <section
      className="relative w-full min-h-[540px] sm:min-h-[620px] lg:min-h-[731px] flex flex-col items-center justify-start overflow-hidden"
      style={{ backgroundColor: '#076DB1' }}
    >
      {/* Original moving 3D wave/ripple video at Wix opacity 0.89 over #076DB1 */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/assets/home/hero_bg.jpg"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        style={{ opacity: 0.89 }}
      >
        <source src="/assets/home/hero_bg.mp4" type="video/mp4" />
      </video>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-[980px] mx-auto px-6 pt-[96px] sm:pt-[120px] lg:pt-[152px] pb-20 flex flex-col items-center text-center">
        {/* Center PlebC Logo */}
        <div className="w-full flex justify-center">
          <img
            src="/assets/home/hero_graphic_cropped.png"
            alt="PlebC"
            className="w-[320px] sm:w-[460px] md:w-[600px] h-auto aspect-[600/201] object-contain"
          />
        </div>

        {/* Tagline */}
        <h1 className="font-montserrat text-[18px] sm:text-[22px] md:text-[24px] font-normal leading-[1.8em] tracking-[0.05em] text-[#CCCCCC] max-w-[820px] w-full text-center mt-0">
          Making quality healthcare accessible to all transcending the geographical barriers
        </h1>
      </div>
    </section>
  );
}
