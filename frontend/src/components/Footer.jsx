import React from 'react';
import { Link } from 'react-router-dom';
import { FutureLabLogo } from './BrandAssets';

export const Footer = () => {
  return (
    <footer className="relative bg-[#050507] text-white pt-14 pb-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
          <div>
            <Link to="/">
              <FutureLabLogo />
            </Link>
          </div>

          <div>
            <h4 className="text-[14px] font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-[13.5px] text-white/75">
              <li><Link to="/" className="hover:text-[#ff4992] transition-colors">Home</Link></li>
              <li><Link to="/services" className="hover:text-[#ff4992] transition-colors">Services</Link></li>
              <li><Link to="/music-distribution/distribute" className="hover:text-[#ff4992] transition-colors">Music Distribution</Link></li>
              <li><Link to="/about" className="hover:text-[#ff4992] transition-colors">About Us</Link></li>
              <li><Link to="/clients" className="hover:text-[#ff4992] transition-colors">Our Clients</Link></li>
              <li><Link to="/signin" className="hover:text-[#ff4992] transition-colors">Sign In</Link></li>
              <li><Link to="/signup" className="hover:text-[#ff4992] transition-colors">Sign Up</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[14px] font-bold text-white mb-4">Our Services</h4>
            <ul className="space-y-2 text-[13.5px] text-white/75">
              <li><Link to="/music-distribution/distribute" className="hover:text-[#ff4992] transition-colors">Music Distribution</Link></li>
              <li><Link to="/services" className="hover:text-[#ff4992] transition-colors">Production &amp; Content</Link></li>
              <li><Link to="/services" className="hover:text-[#ff4992] transition-colors">Influencer Marketing</Link></li>
              <li><Link to="/services" className="hover:text-[#ff4992] transition-colors">Brand Consultancy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[14px] font-bold text-white mb-4">Follow Us</h4>
            <div className="flex items-center gap-4 text-white">
              <a href="#youtube" aria-label="YouTube" onClick={(e) => e.preventDefault()} className="w-8 h-8 rounded-lg flex items-center justify-center text-white/90 hover:text-[#ee1f71] hover:bg-white/5 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 00.5 6.2 31.3 31.3 0 000 12a31.3 31.3 0 00.5 5.8 3 3 0 002.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 002.1-2.1A31.3 31.3 0 0024 12a31.3 31.3 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                </svg>
              </a>
              <a href="#instagram" aria-label="Instagram" onClick={(e) => e.preventDefault()} className="w-8 h-8 rounded-lg flex items-center justify-center text-white/90 hover:text-[#ee1f71] hover:bg-white/5 transition-colors">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#linkedin" aria-label="LinkedIn" onClick={(e) => e.preventDefault()} className="w-8 h-8 rounded-lg flex items-center justify-center text-white/90 hover:text-[#ee1f71] hover:bg-white/5 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a href="#x" aria-label="X" onClick={(e) => e.preventDefault()} className="w-8 h-8 rounded-lg flex items-center justify-center text-white/90 hover:text-[#ee1f71] hover:bg-white/5 transition-colors">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative w-full h-14 -mt-4 pointer-events-none select-none overflow-hidden">
        <div className="flex w-[200%] h-full animate-fls-wave">
          {[0, 1].map((dup) => (
            <svg key={dup} viewBox="0 0 1440 100" preserveAspectRatio="none" className="w-1/2 h-full opacity-55">
              {Array.from({ length: 10 }).map((_, idx) => {
                const offset = idx * 3.5;
                return (
                  <path
                    key={idx}
                    d={`M0,${75 - offset * 0.4} C320,${15 + offset} 620,${95 - offset} 960,${40 + offset * 0.5} C1180,${10 + offset} 1340,${55 - offset * 0.5} 1440,${35 + offset * 0.3}`}
                    fill="none"
                    stroke="#ee1f71"
                    strokeOpacity={0.18 + idx * 0.04}
                    strokeWidth="1"
                  />
                );
              })}
            </svg>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10 pt-5 text-center text-[12.5px] text-white/65">
        © 2026 Future Lab Studio. All Rights Reserved.
      </div>
    </footer>
  );
};
