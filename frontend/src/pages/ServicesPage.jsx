import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Users,
  Zap,
  BarChart2,
  MessageCircleMore,
  Pencil,
  Play,
  TrendingUp,
} from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { ServiceIcon } from '../components/ServiceIcon';
import { PartnerBanner } from '../components/PartnerBanner';
import { Reveal } from '../components/Reveal';
import { HeroEffects } from '../components/HeroEffects';

const WHY_CHOOSE_US = [
  { label: 'Industry\nExperience', icon: Award },
  { label: 'Creative\nTeam', icon: Users },
  { label: 'End-to-End\nSupport', icon: Zap },
  { label: 'Growth\nFocused', icon: BarChart2 },
];

const PROCESS_STEPS = [
  { title: 'Discuss', desc: 'Understand your goals and requirements.', icon: MessageCircleMore },
  { title: 'Plan', desc: 'Create a tailored strategy for you.', icon: Pencil },
  { title: 'Execute', desc: 'Bring the plan to life with our expert team.', icon: Play },
  { title: 'Grow', desc: 'Track, optimize, and scale your results.', icon: TrendingUp },
];

export const ServicesPage = () => {
  return (
    <div className="bg-white overflow-x-clip">
      <section className="relative bg-[#070507] overflow-hidden min-h-[340px] flex items-center">
        <img
          src="/images/studio-banner.jpg"
          alt="Studio condenser microphone in pink lighting"
          className="absolute inset-0 w-full h-full object-cover object-right opacity-90 animate-fls-bg-pan"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(6,5,7,0.96) 0%, rgba(12,6,11,0.82) 48%, rgba(88,10,44,0.25) 100%)',
          }}
        />
        <HeroEffects />
        <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14">
          <div className="max-w-xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight animate-fls-line">
              Our{' '}
              <span className="bg-gradient-to-r from-[#ff3b88] via-[#ff8dc0] to-[#ee1f71] bg-clip-text text-transparent animate-fls-text-shimmer">
                Services
              </span>
            </h1>
            <p className="mt-3 text-base sm:text-lg text-white/85 animate-fls-fade-up" style={{ animationDelay: '110ms' }}>
              End-to-end solutions for music, content, and brand growth.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4 animate-fls-fade-up" style={{ animationDelay: '200ms' }}>
              <Link
                to="/music-distribution/distribute"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold text-white fls-gradient-btn"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 90}>
              <Link
                id={service.id}
                to={service.path}
                className="group relative fls-soft-card rounded-2xl p-6 sm:p-7 flex items-start gap-5 hover:shadow-[0_18px_40px_-12px_rgba(238,31,113,0.32)] hover:border-[#ee1f71]/45 hover:-translate-y-1 transition-all duration-300 h-full"
              >
                <div className="w-20 h-20 rounded-2xl fls-icon-squircle flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
                  <ServiceIcon name={service.iconName} variant="pink-on-light" className="w-9 h-9" />
                </div>
                <div className="flex-1 pr-6 pb-4">
                  <h2 className="text-xl font-extrabold text-[#111111]">{service.title}</h2>
                  <p className="mt-2 text-sm text-[#43434e] leading-relaxed">{service.fullDesc}</p>
                </div>
                <span className="absolute right-5 bottom-5 w-8 h-8 rounded-full bg-[#fce3ed] text-[#ee1f71] flex items-center justify-center group-hover:bg-[#ee1f71] group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative bg-[#0b0408] text-white overflow-hidden py-12 my-2">
        <img
          src="/images/mixing-console.jpg"
          alt="Audio mixing console in magenta lighting"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(14,4,10,0.9) 0%, rgba(44,7,24,0.82) 55%, rgba(14,4,10,0.9) 100%)',
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <Reveal direction="left" className="lg:col-span-3">
            <h2 className="text-3xl font-extrabold leading-tight">
              Why
              <span className="block text-[#ff3b88]">Choose Us?</span>
            </h2>
          </Reveal>

          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:divide-x sm:divide-white/20">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.label} delay={idx * 80} className="group flex flex-col items-center text-center px-3">
                  <Icon className="w-8 h-8 text-[#ff3b88] mb-2.5 transition-transform duration-300 group-hover:scale-115" strokeWidth={1.8} />
                  <span className="text-sm font-medium text-white/95 whitespace-pre-line leading-snug">{item.label}</span>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Reveal className="flex items-center gap-6 mb-12">
          <div className="h-px flex-1 bg-[#ee1f71]/45" />
          <h2 className="text-3xl font-extrabold text-[#111111] tracking-tight">
            How We <span className="text-[#ee1f71]">Work</span>
          </h2>
          <div className="h-px flex-1 bg-[#ee1f71]/45" />
        </Reveal>

        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <React.Fragment key={step.title}>
                <Reveal delay={idx * 100} className="group flex-1 flex flex-col items-center text-center max-w-[210px]">
                  <div className="w-16 h-16 rounded-full bg-[#fce7f0] flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                    <div className="w-10 h-10 rounded-full border-2 border-[#ee1f71] flex items-center justify-center text-[#ee1f71] group-hover:bg-[#ee1f71] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" strokeWidth={2} />
                    </div>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#111111]">{step.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-[13px] text-[#4a4a55] leading-relaxed">{step.desc}</p>
                </Reveal>
                {idx < PROCESS_STEPS.length - 1 && (
                  <ArrowRight className="hidden md:block w-5 h-5 text-[#ee1f71] mt-6 shrink-0 animate-fls-arrow" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </section>

      <PartnerBanner
        titleStart="Let’s Create"
        titleHighlight="Something Big"
        subtitle="From music releases to brand growth, we're here to turn your ideas into impact."
      />
    </div>
  );
};
