import React from 'react';

export default function OurWhy() {
  return (
    <section className="w-full bg-white py-12 md:py-14 lg:py-14 relative overflow-hidden">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-12 items-center">
          {/* Left Column: Original Grayscale Ultrasound Scan Image */}
          <div className="lg:col-span-6 w-full flex justify-start">
            <div className="w-full max-w-[580px] aspect-[16/9] overflow-hidden rounded-lg shadow-lg">
              <img
                src="/assets/home/our_why_ultrasound.jpg"
                alt="Ultrasound Scan"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Column: Text Content with Original Vertical Divider Line */}
          <div className="lg:col-span-6 relative flex flex-col justify-center lg:pl-12 lg:border-l lg:border-gray-200">
            <h2 className="type-section-label text-[#2a2a2a] mb-3">
              OUR WHY
            </h2>

            <h3 className="type-section-heading text-[#111111] mb-4">
              2 in 3 people worldwide have no access to Ultrasound Service
            </h3>

            <p className="type-body text-[#444444]">
              In the traditional Ultrasound procedure, there is a need for radiologists to be physically present on site. 80% of the radiologists live in urban areas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
