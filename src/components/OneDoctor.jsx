import React from 'react';

export default function OneDoctor() {
  return (
    <section className="w-full bg-white py-12 md:py-14 lg:py-14">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-14 items-center">
          {/* LEFT COLUMN: Original One Doctor image */}
          <div className="lg:col-span-6 w-full flex justify-start items-center">
            <div className="w-full max-w-[540px] aspect-[4/3] overflow-hidden rounded-md">
              <img
                src="/assets/home/one_doctor.jpg"
                alt="One Doctor One Place Multiple Centres"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* RIGHT COLUMN: 3-line Heading & Original Description */}
          <div className="lg:col-span-6 flex flex-col items-start text-left lg:pl-8">
            <h3 className="type-section-heading text-[#111111] mb-4">
              One Doctor
              <br />
              One Place
              <br />
              Multiple Centres
            </h3>

            <p className="type-body text-[#444444] max-w-[460px]">
              One Radiologist can operate and perform an ultrasound for multiple centres using our device. Allowing him to serve more number of patients without changing his location.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
