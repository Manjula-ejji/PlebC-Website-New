import React from 'react';

export default function Mission() {
  return (
    <section className="w-full py-10 md:py-12 lg:py-12" style={{ backgroundColor: '#140A2E' }}>
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-12 items-center">
          {/* Left Column: MISSION label, 3-line heading, and description aligned to global left guide */}
          <div className="lg:col-span-5 flex flex-col items-start text-left order-2 lg:order-1">
            <h2 className="type-section-label text-white mb-3">
              MISSION
            </h2>

            <h3 className="type-section-heading text-white mb-4">
              We&apos;re making
              <br />
              ultrasound imaging
              <br />
              service accessible to all
            </h3>

            <p className="type-body text-white/90 max-w-[440px]">
              Borrowing super powers from the 21st century tech we are building a robotic ultrasound system that will allow radiologists to provide their service at any location around the globe
            </p>
          </div>

          {/* Right Column: Original TORUS Robotic Ultrasound Machine Visual (compensate built-in PNG vertical transparent padding) */}
          <div className="lg:col-span-7 w-full flex justify-start lg:justify-end items-center order-1 lg:order-2">
            <div className="w-full max-w-[540px] lg:max-w-[590px] -my-3 lg:-my-5">
              <img
                src="/assets/home/mission_arm.png"
                alt="Robotic Ultrasound System"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
