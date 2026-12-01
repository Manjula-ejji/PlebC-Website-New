import React from 'react';
import partners from '../data/partners.json';

// Row 1 (moves right-to-left): DRISHTI, AIC Banasthali, SRiX, ASPIRE, AIC CCMB, T-Works & Govt of Telangana
const rowOneLogos = [
  { src: partners[0], alt: 'DRISHTI CPS Foundation - IIT Indore' },
  { src: partners[2], alt: 'Atal Incubation Centre - Banasthali Vidyapith' },
  { src: partners[4], alt: 'SRiX' },
  { src: partners[6], alt: 'ASPIRE - University of Hyderabad' },
  { src: partners[8], alt: 'Atal Incubation Centre - Centre for Cellular and Molecular Biology' },
  { src: partners[10], alt: 'T-Works & Government of Telangana' },
].filter((item) => Boolean(item.src));

// Row 2 (moves left-to-right): BIRAC, AIIMS Bhubaneswar, IKP, MSME, ITIC Hyderabad, FORGE
const rowTwoLogos = [
  { src: partners[1], alt: 'BIRAC' },
  { src: partners[3], alt: 'All India Institute of Medical Sciences, Bhubaneswar' },
  { src: partners[5], alt: 'IKP' },
  { src: partners[7], alt: 'MSME' },
  { src: partners[9], alt: 'ITIC IIT Hyderabad' },
  { src: partners[11], alt: 'FORGE Innovation & Ventures' },
].filter((item) => Boolean(item.src));

function LogoTrack({ logos, direction }) {
  const trackClass = direction === 'left' ? 'marquee-track-left' : 'marquee-track-right';

  return (
    <div className="marquee-row w-full overflow-hidden">
      <div className={trackClass}>
        {[0, 1].map((copyIdx) => (
          <div
            key={copyIdx}
            aria-hidden={copyIdx === 1}
            className="flex items-center shrink-0 gap-4 sm:gap-6 lg:gap-[16px] pr-4 sm:pr-6 lg:pr-[16px]"
          >
            {logos.map((logo, idx) => (
              <div
                key={`${copyIdx}-${idx}`}
                className="w-[140px] h-[96px] sm:w-[170px] sm:h-[118px] lg:w-[197px] lg:h-[136px] shrink-0 flex items-center justify-center bg-white"
              >
                <img
                  src={logo.src}
                  alt={copyIdx === 0 ? logo.alt : ''}
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Partners() {
  return (
    <section className="w-full bg-white py-10 lg:py-12 overflow-hidden">
      <div className="site-container">
        <h2 className="type-section-heading text-left text-[#111111] mb-4 lg:mb-5">
          Partnership and Association
        </h2>

        <div className="flex flex-col gap-3 sm:gap-4">
          <LogoTrack logos={rowOneLogos} direction="left" />
          <LogoTrack logos={rowTwoLogos} direction="right" />
        </div>
      </div>
    </section>
  );
}
