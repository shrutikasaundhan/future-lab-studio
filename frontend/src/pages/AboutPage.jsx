import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, Gem } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { ServiceIcon } from '../components/ServiceIcon';
import { PartnerBanner } from '../components/PartnerBanner';
import { Reveal } from '../components/Reveal';
import { HeroEffects } from '../components/HeroEffects';

export const AboutPage = () => {
  return (
    <div className="bg-white overflow-x-clip">
      <section className="relative bg-[#070507] overflow-hidden min-h-[340px] flex items-center">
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
          <div className="max-w-xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight animate-fls-line">
              About{' '}
              <span className="bg-gradient-to-r from-[#ff3b88] via-[#ff8dc0] to-[#ee1f71] bg-clip-text text-transparent animate-fls-text-shimmer">
                Us
              </span>
            </h1>
            <p className="mt-3 text-base sm:text-lg text-white/85 leading-relaxed animate-fls-fade-up" style={{ animationDelay: '110ms' }}>
              A creative studio for music, creators, and brands — turning ideas
              into real impact.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4 animate-fls-fade-up" style={{ animationDelay: '200ms' }}>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold text-white fls-gradient-btn"
              >
                <span>Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <Reveal className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
          <div className="shrink-0">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
              Our <span className="text-[#ee1f71]">Story</span>
            </h2>
          </div>
          <div className="hidden md:block w-px h-16 bg-gray-300 shrink-0" />
          <p className="text-[15.5px] leading-relaxed text-[#2d2d35] max-w-3xl">
            Founded in 2016, Future Lab Studio is an independent production
            house and music distribution agency, working with artists, creators,
            and brands to create, distribute, and grow their content globally.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Reveal delay={0}>
            <div className="group fls-soft-card rounded-2xl px-7 py-9 text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-300 h-full">
              <div className="w-12 h-12 rounded-full bg-[#fce4ee] text-[#ee1f71] flex items-center justify-center mx-auto mb-4 transition-transform duration-300 group-hover:scale-110">
                <Target className="w-7 h-7" strokeWidth={1.9} />
              </div>
              <h3 className="text-xl font-extrabold text-[#111111]">Our Mission</h3>
              <p className="mt-2.5 text-sm text-[#3d3d48] leading-relaxed">
                To empower artists and creators with the right tools and support.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="group fls-soft-card rounded-2xl px-7 py-9 text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-300 h-full">
              <div className="w-12 h-12 rounded-full bg-[#fce4ee] text-[#ee1f71] flex items-center justify-center mx-auto mb-4 transition-transform duration-300 group-hover:scale-110">
                <Eye className="w-7 h-7" strokeWidth={1.9} />
              </div>
              <h3 className="text-xl font-extrabold text-[#111111]">Our Vision</h3>
              <p className="mt-2.5 text-sm text-[#3d3d48] leading-relaxed">
                To be a leading creative and music distribution partner for
                independent talent.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="group fls-soft-card rounded-2xl px-7 py-9 text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-300 h-full">
              <div className="w-12 h-12 rounded-full bg-[#fce4ee] text-[#ee1f71] flex items-center justify-center mx-auto mb-4 transition-transform duration-300 group-hover:scale-110">
                <Gem className="w-7 h-7" strokeWidth={1.9} />
              </div>
              <h3 className="text-xl font-extrabold text-[#111111]">Our Values</h3>
              <p className="mt-2.5 text-sm text-[#3d3d48] leading-relaxed">
                Creativity &nbsp;•&nbsp; Collaboration
                <br />
                Transparency &nbsp;•&nbsp; Growth
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-16">
        <Reveal className="flex items-center gap-6 mb-10">
          <div className="h-px flex-1 bg-[#ee1f71]/45" />
          <h2 className="text-3xl font-extrabold text-[#111111] tracking-tight">
            What We <span className="text-[#ee1f71]">Do</span>
          </h2>
          <div className="h-px flex-1 bg-[#ee1f71]/45" />
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:divide-x lg:divide-gray-200">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 80}>
              <Link
                to={service.path}
                className="group flex flex-col items-center text-center py-4 px-4 hover:bg-[#fdf2f7]/80 rounded-xl transition-all duration-200"
              >
                <div className="mb-3.5">
                  <ServiceIcon
                    name={service.iconName}
                    variant="pink-on-light"
                    className="w-9 h-9 group-hover:scale-115 transition-transform duration-300"
                  />
                </div>
                <span className="text-[15px] font-extrabold text-[#111111]">{service.title}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <PartnerBanner
        titleStart="Let’s Create"
        titleHighlight="Together"
        subtitle="Have a project, release, or brand idea? We'd love to collaborate."
      />
    </div>
  );
};
