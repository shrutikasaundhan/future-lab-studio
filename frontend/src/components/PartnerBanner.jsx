import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

export const PartnerBanner = ({ titleStart, titleHighlight, subtitle }) => {
  return (
    <Reveal className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <div className="group relative rounded-2xl overflow-hidden bg-[#0a0609] shadow-[0_20px_50px_-15px_rgba(238,31,113,0.35)] min-h-[210px] flex items-center">
        <img
          src="/images/concert-crowd.jpg"
          alt="Live concert crowd under pink lights"
          className="absolute inset-0 w-full h-full object-cover object-left opacity-90 transition-transform duration-1000 ease-out group-hover:scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(15,4,10,0.12) 0%, rgba(15,4,10,0.72) 48%, rgba(16,4,10,0.94) 72%, rgba(84,7,42,0.85) 100%)',
          }}
        />
        <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-12 items-center px-6 sm:px-10 py-10">
          <div className="hidden md:block md:col-span-5" />
          <div className="md:col-span-7 text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {titleStart}{' '}
              <span className="text-[#ff3b88]">{titleHighlight}</span>
            </h2>
            <p className="mt-2.5 text-white/85 text-sm sm:text-base max-w-md">
              {subtitle}
            </p>
            <div className="mt-6">
              <Link
                to="/music-distribution/distribute"
                className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-sm font-semibold text-white fls-gradient-btn"
              >
                <span>Distribute Your Music</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
};
