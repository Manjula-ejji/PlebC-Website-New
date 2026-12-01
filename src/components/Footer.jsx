import React from 'react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="w-full border-t border-white/25 py-4"
      style={{ backgroundColor: '#140A2E' }}
    >
      <div className="site-container flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
        {/* Left side: Scroll-to-top button | PlebC Logo | */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={handleScrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className="w-10 h-10 rounded-full border border-white/80 bg-[#140A2E] text-white flex items-center justify-center cursor-pointer hover:bg-white/10 hover:border-white transition-colors duration-200 flex-shrink-0"
          >
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7.5 10L12 5.8l4.5 4.2" />
              <path d="M7.5 13.8L12 9.6l4.5 4.2" />
              <path d="M7.5 17.6L12 13.4l4.5 4.2" />
            </svg>
          </button>

          <span
            className="h-9 w-px bg-white/55 ml-4 mr-6 sm:ml-4 sm:mr-10 lg:mr-12 flex-shrink-0"
            aria-hidden="true"
          />

          <img
            src="/assets/home/hero_graphic_cropped.png"
            alt="PlebC"
            className="h-[46px] sm:h-[52px] w-auto object-contain flex-shrink-0"
          />

          <span
            className="hidden md:block h-9 w-px bg-white/55 md:ml-10 lg:ml-16 flex-shrink-0"
            aria-hidden="true"
          />
        </div>

        {/* Center-right area: Copyright text and Social Media icons directly below */}
        <div className="flex-1 flex flex-col items-center justify-center text-center md:pr-12 lg:pr-20">
          <p className="type-supporting text-white/95 mb-2.5">
            © 2026 PlebC Innovations Pvt Ltd. All Rights Reserved.
          </p>

          <div className="flex items-center justify-center gap-8 sm:gap-10">
            <a
              href="https://www.instagram.com/plebcinnovations"
              target="_blank"
              rel="noreferrer noopener"
              className="text-white hover:opacity-80 transition-opacity duration-200 flex items-center justify-center"
              aria-label="Instagram"
            >
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com/company/plebc-innovations-private-limited"
              target="_blank"
              rel="noreferrer noopener"
              className="text-white hover:opacity-80 transition-opacity duration-200 flex items-center justify-center"
              aria-label="LinkedIn"
            >
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>

            <a
              href="https://www.youtube.com/channel/UCyJLqqG_c4hp0dDg42XHxUQ"
              target="_blank"
              rel="noreferrer noopener"
              className="text-white hover:opacity-80 transition-opacity duration-200 flex items-center justify-center"
              aria-label="YouTube"
            >
              <svg
                className="w-7 h-7"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M21.582 6.186a2.506 2.506 0 0 0-1.768-1.768C18.254 4 12 4 12 4s-6.254 0-7.814.418A2.506 2.506 0 0 0 2.418 6.186C2 7.746 2 12 2 12s0 4.254.418 5.814a2.506 2.506 0 0 0 1.768 1.768C5.746 20 12 20 12 20s6.254 0 7.814-.418a2.506 2.506 0 0 0 1.768-1.768C22 16.254 22 12 22 12s0-4.254-.418-5.814zM10 15.464V8.536L16 12l-6 3.464z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
