import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=PlebC%20Innovations%20Pvt%20Ltd%2C%20Plot%20no.%201234%2C%20Venkata%20Ramana%20Colony%2C%20Kukatpally%2C%20Hyderabad%2C%20Telangana%20500085&t=&z=15&ie=UTF8&iwloc=&output=embed';

export default function ContactSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="contactus"
      className="w-full py-9 lg:py-10 scroll-mt-[93px]"
      style={{ backgroundColor: '#140A2E' }}
    >
      {/* Centered Contact Us heading & divider */}
      <div className="w-full px-6 text-center mb-6 lg:mb-8">
        <h2 className="type-section-heading text-white">
          Contact Us
        </h2>
        <div className="w-[32px] h-[3px] bg-white mx-auto mt-2.5" />
      </div>

      {/* Two-column layout aligned to global TCS-style left guide (.site-container) */}
      <div className="site-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left Column: Company Details + Google Map */}
          <div className="flex flex-col items-start text-left">
            <h3 className="type-subheading text-white mb-3">
              PlebC Innovations Pvt Ltd
            </h3>

            <div className="space-y-1.5 type-supporting text-white/90 mb-4">
              <p>
                <span>Tel: </span>
                <a
                  href="tel:+919502448850"
                  className="hover:text-white underline-offset-2 hover:underline transition-colors"
                >
                  +91-9502448850
                </a>
              </p>

              <p>
                <span>Email: </span>
                <a
                  href="mailto:admin@plebc.com"
                  className="hover:text-white underline-offset-2 hover:underline transition-colors"
                >
                  admin@plebc.com
                </a>
              </p>

              <div className="pt-1">
                <span className="block">Address:</span>
                <p className="text-white/90">
                  Plot no. 1234, Venkata Ramana Colony,
                  <br />
                  Kukatpally, Hyderabad, Telangana 500085
                </p>
              </div>
            </div>

            {/* Embedded Google Map directly below the address */}
            <div className="w-full max-w-[290px] h-[160px] rounded-sm overflow-hidden border border-white/20 bg-white">
              <iframe
                title="PlebC Innovations Pvt Ltd Location"
                src={GOOGLE_MAPS_EMBED_URL}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          {/* Right Column: Subscribe Form aligned horizontally with company details */}
          <div className="flex flex-col items-start text-left w-full md:pl-8 lg:pl-[155px]">
            <h4 className="type-subheading uppercase text-white mb-4">
              SUBSCRIBE
            </h4>

            <p className="type-body text-white/90 mb-5">
              Sign up to receive PlebC news and updates.
            </p>

            {submitted ? (
              <div className="w-full max-w-[405px] p-4 bg-emerald-950/70 border border-emerald-400/40 rounded-md flex items-center space-x-3 text-emerald-100">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span className="type-body font-medium">
                  Thanks for submitting!
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="w-full max-w-[405px]">
                <label
                  htmlFor="subscribe-email"
                  className="block type-supporting text-white/90 mb-2"
                >
                  Email *
                </label>

                <div className="flex flex-col sm:flex-row items-stretch">
                  <input
                    id="subscribe-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 h-[42px] px-3.5 bg-white text-[#111111] placeholder:text-gray-400 border border-white rounded-t-sm sm:rounded-l-sm sm:rounded-tr-none focus:outline-none text-[14px]"
                    required
                  />
                  <button
                    type="submit"
                    className="h-[42px] px-6 bg-[#54329E] hover:bg-[#6640b8] text-white font-montserrat text-[14px] font-normal tracking-[0.04em] border border-[#54329E] rounded-b-sm sm:rounded-r-sm sm:rounded-bl-none transition-colors duration-200 cursor-pointer flex-shrink-0"
                  >
                    Subscribe
                  </button>
                </div>

                {error && <p className="text-rose-300 text-xs mt-1.5">{error}</p>}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
