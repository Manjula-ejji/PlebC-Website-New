import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isTorusSolutions = location.pathname === '/torus-solutions';
  const isBlog = location.pathname.startsWith('/blog') || location.pathname.startsWith('/post');

  const handleContactClick = (e) => {
    if (isHome) {
      e.preventDefault();
      const el = document.getElementById('contactus');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white w-full">
      <div className="max-w-[1480px] mx-auto px-6 md:pl-10 md:pr-16 lg:pl-[48px] lg:pr-[96px] h-[76px] md:h-[93px] flex items-center md:items-start justify-between">
        {/* Header Logo: Coordinated animation using original logo_cropped.png asset */}
        <Link
          to="/"
          aria-label="PlebC Home"
          className="group flex items-center md:mt-[21px] md:mb-[18px] flex-shrink-0"
        >
          <svg
            viewBox="0 0 217 69"
            preserveAspectRatio="xMidYMid meet"
            className="w-[140px] h-[44px] md:w-[170px] md:h-[54px] block overflow-visible"
            role="img"
            aria-label="PlebC"
          >
            <defs>
              {/* Exact clip paths isolating probe body, 3 signal waves, divider, and PlebC wordmark */}
              <clipPath id="plebc-probe-clip">
                <polygon points="0,0 12.5,0 55.5,43 55.5,69 0,69" />
              </clipPath>
              <clipPath id="plebc-wave-clip-1">
                <polygon points="12.5,0 20,0 55.5,35.5 55.5,43" />
              </clipPath>
              <clipPath id="plebc-wave-clip-2">
                <polygon points="20,0 27,0 55.5,28.5 55.5,35.5" />
              </clipPath>
              <clipPath id="plebc-wave-clip-3">
                <polygon points="27,0 55.5,0 55.5,28.5" />
              </clipPath>
              <clipPath id="plebc-divider-clip">
                <rect x="56" y="0" width="8" height="69" />
              </clipPath>
              <clipPath id="plebc-wordmark-clip">
                <rect x="65" y="0" width="152" height="69" />
              </clipPath>

              {/* Step 1 Mask: Smooth stroke-by-stroke line-draw reveal of the ultrasound probe */}
              <mask id="plebc-probe-mask">
                <path
                  d="M 6.5 51.5 L 10.5 47.2 L 10.5 41 L 17.5 33.5 L 22.5 27.5 L 21.5 22 L 24 19.5 L 31 22 L 37 29 L 37.5 35.5 L 34 36.8 L 28 37.2 L 23 40.5 L 17.5 46.2 L 10.5 47.2"
                  fill="none"
                  stroke="white"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength="100"
                  className="plebc-probe-draw"
                />
                <path
                  d="M 21 37 L 25.5 32.5"
                  fill="none"
                  stroke="white"
                  strokeWidth="6"
                  strokeLinecap="round"
                  pathLength="100"
                  className="plebc-probe-dash"
                />
              </mask>

              {/* Step 3 Mask: Smooth upward reveal of the vertical divider */}
              <mask id="plebc-divider-mask">
                <rect
                  x="56"
                  y="8"
                  width="8"
                  height="46"
                  fill="white"
                  className="plebc-divider-reveal"
                />
              </mask>

              {/* Step 4 Mask: Smooth feathered left-to-right wipe across PlebC wordmark */}
              <linearGradient id="plebc-wordmark-wipe-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="white" />
                <stop offset="88%" stopColor="white" />
                <stop offset="100%" stopColor="black" />
              </linearGradient>
              <mask id="plebc-wordmark-mask">
                <rect
                  x="65"
                  y="0"
                  width="175"
                  height="69"
                  fill="url(#plebc-wordmark-wipe-grad)"
                  className="plebc-wordmark-wipe"
                />
              </mask>
            </defs>

            {/* Step 1 & 2 Group: Ultrasound Probe + 3 Sequential Signal Waves */}
            <g className="plebc-probe-signal-group">
              <image
                href="/assets/home/logo_cropped.png"
                x="0"
                y="0"
                width="217"
                height="69"
                clipPath="url(#plebc-probe-clip)"
                mask="url(#plebc-probe-mask)"
              />

              <g className="plebc-wave-enter-1">
                <g className="plebc-wave-ambient-1">
                  <image
                    href="/assets/home/logo_cropped.png"
                    x="0"
                    y="0"
                    width="217"
                    height="69"
                    clipPath="url(#plebc-wave-clip-1)"
                  />
                </g>
              </g>

              <g className="plebc-wave-enter-2">
                <g className="plebc-wave-ambient-2">
                  <image
                    href="/assets/home/logo_cropped.png"
                    x="0"
                    y="0"
                    width="217"
                    height="69"
                    clipPath="url(#plebc-wave-clip-2)"
                  />
                </g>
              </g>

              <g className="plebc-wave-enter-3">
                <g className="plebc-wave-ambient-3">
                  <image
                    href="/assets/home/logo_cropped.png"
                    x="0"
                    y="0"
                    width="217"
                    height="69"
                    clipPath="url(#plebc-wave-clip-3)"
                  />
                </g>
              </g>
            </g>

            {/* Step 3: Vertical Divider */}
            <image
              href="/assets/home/logo_cropped.png"
              x="0"
              y="0"
              width="217"
              height="69"
              clipPath="url(#plebc-divider-clip)"
              mask="url(#plebc-divider-mask)"
            />

            {/* Step 4: PlebC Wordmark */}
            <g className="plebc-wordmark-slide">
              <image
                href="/assets/home/logo_cropped.png"
                x="0"
                y="0"
                width="217"
                height="69"
                clipPath="url(#plebc-wordmark-clip)"
                mask="url(#plebc-wordmark-mask)"
              />
            </g>
          </svg>
        </Link>

        {/* Desktop Navigation matching Wix top-border tab style */}
        <nav
          aria-label="Site"
          className="hidden md:flex items-start w-[520px] lg:w-[780px] mt-[15px] font-din text-[16px] font-normal leading-[1.4em]"
        >
          <div className="flex-1 px-[5px]">
            <Link
              to="/"
              className={`block w-full text-center whitespace-nowrap transition-colors duration-150 ${isHome
                ? 'border-t-[4px] border-black pt-[5px] pb-[8px] text-black'
                : 'border-t border-black pt-[8px] pb-[8px] text-black hover:border-t-[4px] hover:pt-[5px] hover:text-[#54329E]'
                }`}
            >
              Home
            </Link>
          </div>

          <div className="flex-1 px-[5px]">
            <Link
              to="/torus-solutions"
              className={`block w-full text-center whitespace-nowrap transition-colors duration-150 ${isTorusSolutions
                ? 'border-t-[4px] border-black pt-[5px] pb-[8px] text-black'
                : 'border-t border-black pt-[8px] pb-[8px] text-black hover:border-t-[4px] hover:pt-[5px] hover:text-[#54329E]'
                }`}
            >
              TORUS Solutions
            </Link>
          </div>

          <div className="flex-1 px-[5px]">
            <Link
              to="/blog"
              className={`block w-full text-center whitespace-nowrap transition-colors duration-150 ${isBlog
                ? 'border-t-[4px] border-black pt-[5px] pb-[8px] text-black'
                : 'border-t border-black pt-[8px] pb-[8px] text-black hover:border-t-[4px] hover:pt-[5px] hover:text-[#54329E]'
                }`}
            >
              Blog
            </Link>
          </div>

          <div className="flex-1 px-[5px]">
            <a
              href="https://forms.gle/AAdVi5nn9mmSE2iz6"
              target="_blank"
              rel="noreferrer noopener"
              className="block w-full text-center whitespace-nowrap border-t border-black pt-[8px] pb-[8px] text-black hover:border-t-[4px] hover:pt-[5px] hover:text-[#54329E] transition-colors duration-150"
            >
              Careers
            </a>
          </div>

          <div className="flex-1 px-[5px]">
            <a
              href="/#contactus"
              onClick={handleContactClick}
              className="block w-full text-center whitespace-nowrap border-t border-black pt-[8px] pb-[8px] text-black hover:border-t-[4px] hover:pt-[5px] hover:text-[#54329E] transition-colors duration-150"
            >
              Contact Us
            </a>
          </div>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-[#2a2a2a] p-2 hover:bg-gray-100 rounded-lg transition"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 px-6 py-5 font-din text-[16px] space-y-4 shadow-lg">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2 ${isHome ? 'text-black font-semibold' : 'text-[#2a2a2a]'}`}
          >
            Home
          </Link>
          <Link
            to="/torus-solutions"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2 ${isTorusSolutions ? 'text-black font-semibold' : 'text-[#2a2a2a]'}`}
          >
            TORUS Solutions
          </Link>
          <Link
            to="/blog"
            onClick={() => setMobileMenuOpen(false)}
            className={`block py-2 ${isBlog ? 'text-black font-semibold' : 'text-[#2a2a2a]'}`}
          >
            Blog
          </Link>
          <a
            href="https://forms.gle/AAdVi5nn9mmSE2iz6"
            target="_blank"
            rel="noreferrer noopener"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-[#2a2a2a]"
          >
            Careers
          </a>
          <a
            href="/#contactus"
            onClick={(e) => {
              setMobileMenuOpen(false);
              handleContactClick(e);
            }}
            className="block py-2 text-[#2a2a2a]"
          >
            Contact Us
          </a>
        </div>
      )}
    </header>
  );
}
