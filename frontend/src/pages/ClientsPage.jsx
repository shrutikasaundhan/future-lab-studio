import React from 'react';
import { Music, Users, TrendingUp } from 'lucide-react';
import { CLIENT_LOGOS, TESTIMONIALS } from '../data/siteData';
import { ClientLogoGraphic } from '../components/BrandAssets';
import { PartnerBanner } from '../components/PartnerBanner';
import { Reveal } from '../components/Reveal';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { HeroEffects } from '../components/HeroEffects';

export const ClientsPage = () => {
  return (
    <div className="bg-white overflow-x-clip">
      <section className="relative bg-[#070507] overflow-hidden min-h-[320px] flex items-center">
        <img
          src="/images/studio-banner.jpg"
          alt="Studio microphone and headphones"
          className="absolute inset-0 w-full h-full object-cover object-right opacity-90 animate-fls-bg-pan"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(6,5,7,0.96) 0%, rgba(12,6,11,0.82) 48%, rgba(88,10,44,0.22) 100%)',
          }}
        />
        <HeroEffects />
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14">
          <div className="max-w-lg">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight animate-fls-line">
              Our{' '}
              <span className="bg-gradient-to-r from-[#ff3b88] via-[#ff8dc0] to-[#ee1f71] bg-clip-text text-transparent animate-fls-text-shimmer">
                Clients
              </span>
            </h1>
            <p className="mt-3 text-base sm:text-lg text-white/85 leading-relaxed animate-fls-fade-up" style={{ animationDelay: '120ms' }}>
              Creators, artists, and brands who trust Future Lab Studio.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <Reveal className="flex items-center gap-6 mb-8">
          <div className="h-px flex-1 bg-[#ee1f71]/45" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
            Trusted By
          </h2>
          <div className="h-px flex-1 bg-[#ee1f71]/45" />
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {CLIENT_LOGOS.map((brand, idx) => (
            <Reveal key={brand.id} delay={idx * 65} direction="scale">
              <div className="fls-soft-card rounded-2xl h-28 flex items-center justify-center px-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <ClientLogoGraphic id={brand.id} size="md" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Reveal className="flex items-center gap-6 mb-9">
          <div className="h-px flex-1 bg-[#ee1f71]/45" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
            Success <span className="text-[#ee1f71]">Stories</span>
          </h2>
          <div className="h-px flex-1 bg-[#ee1f71]/45" />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 120}>
              <div className="group fls-soft-card rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full">
                <div className="w-full sm:w-44 h-44 rounded-xl overflow-hidden shrink-0 bg-[#1a0912]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-[15px] text-[#1f1f27] leading-relaxed font-medium">{item.quote}</p>
                  <div className="mt-4">
                    <div className="text-sm font-extrabold text-[#111111]">— {item.name}</div>
                    <div className="text-xs text-[#646473] mt-0.5">{item.role}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-8 fls-soft-card rounded-2xl py-8 px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:divide-x sm:divide-[#ead4df]">
            <div className="flex flex-col items-center text-center">
              <Music className="w-7 h-7 text-[#ee1f71] mb-2" strokeWidth={2} />
              <div className="text-3xl font-extrabold text-[#111111]">
                <AnimatedCounter target={500} suffix="+" />
              </div>
              <div className="text-xs sm:text-sm text-[#4a4a55] mt-1">Songs Distributed</div>
            </div>
            <div className="flex flex-col items-center text-center">
              <Users className="w-7 h-7 text-[#ee1f71] mb-2" strokeWidth={2} />
              <div className="text-3xl font-extrabold text-[#111111]">
                <AnimatedCounter target={50} suffix="+" />
              </div>
              <div className="text-xs sm:text-sm text-[#4a4a55] mt-1">Artists &amp; Creators</div>
            </div>
            <div className="flex flex-col items-center text-center">
              <TrendingUp className="w-7 h-7 text-[#ee1f71] mb-2" strokeWidth={2} />
              <div className="text-3xl font-extrabold text-[#111111]">
                <AnimatedCounter target={120} suffix="+" />
              </div>
              <div className="text-xs sm:text-sm text-[#4a4a55] mt-1">Successful Campaigns</div>
            </div>
          </div>
        </Reveal>
      </section>

      <div className="pt-4">
        <PartnerBanner
          titleStart="Partner"
          titleHighlight="With Us"
          subtitle="Let's create, distribute, and grow together."
        />
      </div>
    </div>
  );
};
