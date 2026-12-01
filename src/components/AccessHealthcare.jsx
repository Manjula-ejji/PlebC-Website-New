import React from 'react';

export default function AccessHealthcare() {
  return (
    <section className="w-full py-12 md:py-14 lg:py-14" style={{ backgroundColor: '#140A2E' }}>
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-14 items-center">
          {/* Left Column: Heading & Paragraph aligned to global left guide */}
          <div className="lg:col-span-6 flex flex-col items-start text-left order-2 lg:order-1">
            <h3 className="type-section-heading text-white mb-4">
              Access to
              <br />
              Healthcare for
              <br />
              Patients
            </h3>

            <p className="type-body text-white/90 max-w-[380px]">
              Patients can now have access to life-saving ultrasound services anywhere irrespective of the location. It is easier for any diagnostic chain to establish an ultrasound centre as no full-time radiologist is required physically.
            </p>
          </div>

          {/* Right Column: Original Doctor/Patient Consultation Image */}
          <div className="lg:col-span-6 w-full flex justify-start lg:justify-end items-center order-1 lg:order-2">
            <div className="w-full max-w-[520px] aspect-[4/3] overflow-hidden rounded-md">
              <img
                src="/assets/home/access_healthcare.jpg"
                alt="Access to Healthcare for Patients"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
