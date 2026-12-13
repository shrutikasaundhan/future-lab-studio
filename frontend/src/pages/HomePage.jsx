import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CloudUpload,
  FileText,
  Share2,
  BarChart2,
} from 'lucide-react';
import { SectionEyebrowBar, ClientLogoGraphic } from '../components/BrandAssets';
import { ServiceIcon } from '../components/ServiceIcon';
import { LaptopDashboardMockup } from '../components/LaptopDashboardMockup';
import { Reveal } from '../components/Reveal';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { SERVICES, CLIENT_LOGOS } from '../data/siteData';

const HERO_SLIDES = [
  {
    line1: 'CREATING',
    line2: 'INFLUENCE',
    line3: 'DELIVERING',
    line4: 'RESULTS',
    subtitle: 'BUILDING YOUR SOCIAL BRAND',
  },
  {
    line1: 'DISTRIBUTE',
    line2: 'YOUR MUSIC',
    line3: 'GLOBALLY',
    line4: 'ON 100+ DSPs',
    subtitle: 'SPOTIFY • APPLE MUSIC • YOUTUBE • REELS',
  },
  {
    line1: 'CREATOR-LED',
    line2: 'CAMPAIGNS',
    line3: 'BUILT FOR',
    line4: 'VIRAL REACH',
    subtitle: 'INFLUENCER MARKETING & BRAND GROWTH',
  },
  {
    line1: 'END-TO-END',
    line2: 'AUDIO & VIDEO',
    line3: 'PRODUCTION',
    line4: 'STUDIO',
    subtitle: 'RECORD LABEL & CONTENT HOUSE',
  },
  {
    line1: 'SINGAPORE',
    line2: 'AND INDIA',
    line3: 'CREATIVE',
    line4: 'PARTNERS',
    subtitle: 'EMPOWERING ARTISTS SINCE 2016',
  },
];

const HOW_IT_WORKS_STEPS = [
  { title: 'Upload\nYour Music', icon: CloudUpload },
  { title: 'Add\nRelease Details', icon: FileText },
  { title: 'Distribute\nGlobally', icon: Share2 },
  { title: 'Track\nPerformance', icon: BarChart2 },
  { title: 'Get\nPaid', icon: null },
];

const HERO_PARTICLES = [
  { left: '54%', top: '76%', size: 4, delay: '0s', duration: '6.5s' },
  { left: '61%', top: '84%', size: 6, delay: '1.2s', duration: '7.4s' },
  { left: '68%', top: '70%', size: 3, delay: '0.6s', duration: '5.8s' },
  { left: '74%', top: '88%', size: 5, delay: '2.1s', duration: '8s' },
  { left: '80%', top: '78%', size: 4, delay: '1.5s', duration: '6.2s' },
  { left: '86%', top: '82%', size: 7, delay: '0.4s', duration: '7.8s' },
  { left: '91%', top: '68%', size: 4, delay: '2.7s', duration: '6.9s' },
  { left: '58%', top: '62%', size: 3, delay: '3.1s', duration: '6.1s' },
  { left: '72%', top: '58%', size: 5, delay: '1.8s', duration: '7.1s' },
  { left: '84%', top: '60%', size: 4, delay: '2.4s', duration: '6.4s' },
];

export const HomePage = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hoveredService, setHoveredService] = useState('music-distribution');
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const slide = HERO_SLIDES[activeSlide];

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
    setMouseOffset({ x, y });
  };

  return (
    <div className="bg-white overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => {
          setPaused(false);
          setMouseOffset({ x: 0, y: 0 });
        }}
        onMouseMove={handleHeroMouseMove}
        className="relative bg-[#080508] overflow-hidden min-h-[500px] sm:min-h-[560px] flex items-center"
      >
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${mouseOffset.x * -0.7}px, ${mouseOffset.y * -0.7}px, 0) scale(1.06)`,
          }}
        >
          <img
            src="/images/hero-smoke.jpg"
            alt="Vibrant magenta studio smoke backdrop"
            className="w-full h-full object-cover object-center opacity-95 animate-fls-bg-pan"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(10,5,9,0.88) 0%, rgba(16,6,14,0.68) 45%, rgba(145,12,68,0.28) 100%)',
          }}
        />

        {/* Ambient Pulsing Magenta Aura Orbs */}
        <div
          className="absolute right-[10%] top-1/4 w-80 h-80 rounded-full bg-[#ee1f71]/30 blur-[120px] pointer-events-none animate-fls-pulse-glow transition-transform duration-500"
          style={{
            transform: `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0)`,
          }}
        />
        <div
          className="absolute right-[28%] bottom-10 w-64 h-64 rounded-full bg-[#ff4c98]/20 blur-[100px] pointer-events-none animate-fls-pulse-glow"
          style={{ animationDelay: '2.2s' }}
        />

        {/* Floating Glowing Particles in the Smoke */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {HERO_PARTICLES.map((p, idx) => (
            <span
              key={idx}
              className="absolute rounded-full bg-[#ff7bb3] shadow-[0_0_12px_rgba(255,75,147,0.9)] animate-fls-particle"
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDelay: p.delay,
                animationDuration: p.duration,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-20 flex items-center justify-between">
          <div key={activeSlide} className="max-w-2xl">
            <h1 className="text-[36px] sm:text-5xl lg:text-[56px] font-black tracking-tight leading-[1.03] uppercase">
              <span className="block text-white animate-fls-line" style={{ animationDelay: '0ms' }}>
                {slide.line1}
              </span>
              <span className="block text-white animate-fls-line" style={{ animationDelay: '90ms' }}>
                {slide.line2}
              </span>
              <span
                className="block bg-gradient-to-r from-[#ff3b88] via-[#ff8dc0] to-[#ee1f71] bg-clip-text text-transparent animate-fls-line animate-fls-text-shimmer"
                style={{ animationDelay: '180ms' }}
              >
                {slide.line3}
              </span>
              <span className="block text-white animate-fls-line" style={{ animationDelay: '270ms' }}>
                {slide.line4}
              </span>
            </h1>

            <div
              className="mt-4 flex items-center gap-3 animate-fls-fade-up"
              style={{ animationDelay: '320ms' }}
            >
              <div className="flex items-end gap-[2.5px] h-4 shrink-0">
                {[0, 0.2, 0.4, 0.12, 0.32].map((delay, i) => (
                  <span
                    key={i}
                    className="w-[3px] h-full rounded-full bg-[#ff3b88] eq-bar shadow-[0_0_8px_rgba(255,59,136,0.7)]"
                    style={{ animationDelay: `${delay}s` }}
                  />
                ))}
              </div>
              <p className="text-xs sm:text-[13px] font-semibold tracking-[0.28em] text-white/85 uppercase">
                {slide.subtitle}
              </p>
            </div>

            <div
              className="mt-8 flex flex-wrap items-center gap-4 animate-fls-fade-up"
              style={{ animationDelay: '400ms' }}
            >
              <Link
                to="/music-distribution/distribute"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-white fls-gradient-btn"
              >
                <span>Distribute Your Music</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full text-sm font-semibold text-white border border-white/60 bg-black/25 hover:bg-white/15 hover:scale-[1.03] transition-all"
              >
                Our Services
              </Link>
            </div>
          </div>

          <div className="hidden sm:flex flex-col items-center gap-2.5 pr-1">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Hero slide ${idx + 1}`}
                onClick={() => setActiveSlide(idx)}
                className={`rounded-full transition-all duration-300 cursor-pointer ${
                  activeSlide === idx
                    ? 'w-2.5 h-7 bg-[#ff3b88] ring-2 ring-white/60 shadow-[0_0_12px_rgba(255,59,136,0.85)]'
                    : 'w-2.5 h-2.5 border border-white/75 bg-transparent hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Animated Bottom Neon Soundwave Ribbon */}
        <div className="absolute bottom-0 left-0 right-0 h-14 pointer-events-none overflow-hidden opacity-75">
          <div className="flex w-[200%] h-full animate-fls-wave">
            {[0, 1].map((dup) => (
              <svg
                key={dup}
                viewBox="0 0 1440 80"
                preserveAspectRatio="none"
                className="w-1/2 h-full"
              >
                <path
                  d="M0,55 C180,20 360,78 540,48 C720,18 900,76 1080,44 C1260,12 1350,55 1440,55"
                  fill="none"
                  stroke="#ee1f71"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />
                <path
                  d="M0,62 C200,78 380,26 580,58 C780,82 960,24 1160,54 C1320,76 1390,62 1440,62"
                  fill="none"
                  stroke="#ff6aa5"
                  strokeOpacity="0.3"
                  strokeWidth="1.2"
                />
              </svg>
            ))}
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 border-b border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <Reveal direction="left" className="lg:col-span-3 flex items-start gap-6">
            <div>
              <SectionEyebrowBar />
              <h2 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#111111] leading-tight uppercase">
                WHO
                <br />
                WE ARE
              </h2>
            </div>
            <div className="hidden lg:block w-px h-24 bg-gray-200 ml-auto" />
          </Reveal>

          <Reveal delay={100} className="lg:col-span-5">
            <p className="text-[15px] leading-relaxed text-[#2d2d35]">
              Founded in 2016, Future Lab Studio is an Independent Production
              House, Record Label, Music Distributor, Influencer Marketing Agency
              and Brand Design Consultancy based in Singapore and India.
            </p>
          </Reveal>

          <Reveal direction="right" delay={160} className="lg:col-span-4 flex items-center justify-center lg:justify-end">
            <div className="relative flex items-center gap-3 py-2">
              <div className="w-36 sm:w-40 h-28 rounded-lg overflow-hidden shadow-lg border-2 border-[#ee1f71]/25 bg-black animate-fls-tilt-a hover:scale-105 transition-transform duration-300">
                <img
                  src="/images/studio-banner.jpg"
                  alt="Studio condenser microphone"
                  className="w-full h-full object-cover object-right"
                />
              </div>
              <div className="w-32 sm:w-36 h-24 rounded-lg overflow-hidden shadow-lg border-2 border-[#ee1f71]/30 bg-black animate-fls-tilt-b hover:scale-105 transition-transform duration-300">
                <img
                  src="/images/studio-headphones.jpg"
                  alt="Studio headphones"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. OUR SERVICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Reveal direction="left" className="lg:col-span-2">
            <SectionEyebrowBar />
            <h2 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#111111] leading-tight uppercase">
              OUR
              <br />
              SERVICES
            </h2>
          </Reveal>

          <div className="lg:col-span-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {SERVICES.map((service, idx) => {
              const isHighlighted = hoveredService === service.id;
              return (
                <Reveal key={service.id} delay={idx * 90}>
                  <Link
                    to={service.path}
                    onMouseEnter={() => setHoveredService(service.id)}
                    className={`group rounded-2xl p-6 flex flex-col justify-between min-h-[215px] transition-all duration-300 ${
                      isHighlighted
                        ? 'fls-pink-card-gradient text-white shadow-[0_18px_36px_-12px_rgba(238,31,113,0.55)] -translate-y-1'
                        : 'fls-soft-card text-[#111111] hover:shadow-md hover:-translate-y-0.5'
                    }`}
                  >
                    <div>
                      <div className="mb-4 transition-transform duration-300 group-hover:scale-110 origin-left">
                        <ServiceIcon
                          name={service.iconName}
                          variant={isHighlighted ? 'white-on-pink' : 'pink-on-light'}
                          className="w-8 h-8"
                        />
                      </div>
                      <h3
                        className={`text-[17px] font-extrabold leading-snug ${
                          isHighlighted ? 'text-white' : 'text-[#111111]'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p
                        className={`mt-2 text-[13px] leading-relaxed ${
                          isHighlighted ? 'text-white/85' : 'text-[#4b4b57]'
                        }`}
                      >
                        {service.shortDesc}
                      </p>
                    </div>

                    <div className="mt-5">
                      <ArrowRight
                        className={`w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5 ${
                          isHighlighted ? 'text-white' : 'text-[#ee1f71]'
                        }`}
                      />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. MUSIC DISTRIBUTION PLATFORM BANNER */}
      <section className="relative bg-[#090509] text-white overflow-hidden py-14 sm:py-16">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 22% 55%, rgba(190,15,82,0.34) 0%, rgba(18,7,14,0.92) 55%, #070609 100%)',
          }}
        />
        <img
          src="/images/studio-headphones.jpg"
          alt=""
          aria-hidden="true"
          className="hidden xl:block absolute right-0 top-1/2 -translate-y-1/2 w-56 h-72 object-cover opacity-65 pointer-events-none"
          style={{
            WebkitMaskImage:
              'linear-gradient(to left, rgba(0,0,0,1) 35%, rgba(0,0,0,0) 100%)',
            maskImage:
              'linear-gradient(to left, rgba(0,0,0,1) 35%, rgba(0,0,0,0) 100%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal direction="left" className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Music Distribution
              <span className="block text-[#ff3b88]">Platform</span>
            </h2>
            <p className="mt-3.5 text-white/80 text-sm sm:text-base leading-relaxed max-w-md">
              Release,{' '}
              <span className="text-white underline decoration-[#ee1f71] decoration-2 underline-offset-4">
                track and grow
              </span>{' '}
              your music on 100+ streaming platforms.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/music-distribution/dashboard"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-white fls-gradient-btn"
              >
                <span>Go to Artist Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/signin"
                className="inline-flex items-center px-6 py-3.5 rounded-full text-sm font-semibold text-white/90 border border-white/30 hover:bg-white/10 transition-colors"
              >
                Artist Sign In
              </Link>
            </div>
          </Reveal>

          <Reveal direction="right" delay={140} className="lg:col-span-7 xl:pr-16">
            <LaptopDashboardMockup />
          </Reveal>
        </div>
      </section>

      {/* 5. HOW IT WORKS? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 border-b border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <Reveal direction="left" className="lg:col-span-2 flex items-center justify-between">
            <div>
              <SectionEyebrowBar />
              <h2 className="text-2xl font-extrabold tracking-tight text-[#111111] leading-tight uppercase">
                HOW IT
                <br />
                WORKS?
              </h2>
            </div>
            <div className="hidden lg:block w-px h-20 bg-gray-200" />
          </Reveal>

          <div className="lg:col-span-10 grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-nowrap items-center justify-between gap-6 lg:gap-4">
            {HOW_IT_WORKS_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <React.Fragment key={step.title}>
                  <Reveal
                    delay={index * 90}
                    className="group flex flex-col items-center text-center lg:min-w-[110px] lg:flex-1"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#fdf2f7] group-hover:bg-[#ee1f71] text-[#ee1f71] group-hover:text-white flex items-center justify-center mb-2.5 transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_8px_20px_-4px_rgba(238,31,113,0.45)]">
                      {Icon ? (
                        <Icon className="w-6 h-6" strokeWidth={1.9} />
                      ) : (
                        <span className="text-2xl font-bold leading-none">₹</span>
                      )}
                    </div>
                    <div className="text-[13px] font-bold text-[#111111] whitespace-pre-line leading-snug">
                      {step.title}
                    </div>
                  </Reveal>
                  {index < HOW_IT_WORKS_STEPS.length - 1 && (
                    <ArrowRight className="hidden lg:block w-4 h-4 text-[#ee1f71] shrink-0 animate-fls-arrow" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. OUR CLIENTS STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <Reveal direction="left" className="lg:col-span-2 flex items-center justify-between">
            <div>
              <SectionEyebrowBar />
              <h2 className="text-2xl font-extrabold tracking-tight text-[#111111] leading-tight uppercase">
                OUR
                <br />
                CLIENTS
              </h2>
            </div>
            <div className="hidden lg:block w-px h-16 bg-gray-200" />
          </Reveal>

          <div className="lg:col-span-10 flex flex-wrap items-center justify-around sm:justify-between gap-6 sm:px-6">
            {CLIENT_LOGOS.map((client, idx) => (
              <Reveal key={client.id} delay={idx * 45} direction="scale">
                <Link
                  to="/clients"
                  title={client.name}
                  className="flex items-center justify-center p-1.5 rounded-xl hover:scale-110 hover:-translate-y-1 transition-all duration-200"
                >
                  <ClientLogoGraphic id={client.id} size="sm" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FUN FACTS BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#2c2572] via-[#5a3b9c] to-[#4a2b82] text-white py-12">
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        >
          <path
            d="M0,160 L0,95 L45,95 L45,60 L85,60 L85,110 L130,110 L130,40 L180,40 L180,85 L230,85 L230,50 L280,50 L280,100 L350,100 L350,30 L405,30 L405,90 L460,90 L460,65 L520,65 L520,105 L580,105 L580,45 L640,45 L640,95 L720,95 L720,55 L780,55 L780,100 L850,100 L850,35 L910,35 L910,88 L980,88 L980,52 L1050,52 L1050,96 L1120,96 L1120,42 L1190,42 L1190,90 L1260,90 L1260,58 L1340,58 L1340,98 L1440,98 L1440,160 Z"
            fill="#140c36"
          />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <Reveal direction="left" className="lg:col-span-2">
            <div className="h-[3px] w-11 rounded-full bg-white mb-3" />
            <h2 className="text-2xl font-extrabold tracking-tight uppercase leading-tight">
              FUN
              <br />
              FACTS
            </h2>
          </Reveal>

          <div className="lg:col-span-10 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:divide-x sm:divide-white/25">
            <div className="sm:pl-6 first:sm:pl-0">
              <div className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                <AnimatedCounter target={500} suffix="+" />
              </div>
              <div className="mt-1 text-[11px] font-semibold tracking-wider uppercase text-white/85">
                SONGS DISTRIBUTED
              </div>
            </div>
            <div className="sm:pl-6">
              <div className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                <AnimatedCounter target={120} suffix="+" />
              </div>
              <div className="mt-1 text-[11px] font-semibold tracking-wider uppercase text-white/85">
                SUCCESSFUL CAMPAIGNS
              </div>
            </div>
            <div className="sm:pl-6">
              <div className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                <AnimatedCounter target={50} suffix="+" />
              </div>
              <div className="mt-1 text-[11px] font-semibold tracking-wider uppercase text-white/85">
                ARTIST COMMUNITY
              </div>
            </div>
            <div className="sm:pl-6">
              <div className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                <AnimatedCounter target={10} suffix="L+" />
              </div>
              <div className="mt-1 text-[11px] font-semibold tracking-wider uppercase text-white/85">
                CREATOR PAYOUTS
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
