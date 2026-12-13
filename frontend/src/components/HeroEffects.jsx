import React from 'react';

const PARTICLES = [
  { left: '52%', top: '76%', size: 4, delay: '0s', duration: '6.2s' },
  { left: '60%', top: '82%', size: 5, delay: '1.1s', duration: '7.1s' },
  { left: '69%', top: '72%', size: 3, delay: '0.5s', duration: '5.8s' },
  { left: '77%', top: '86%', size: 5, delay: '1.9s', duration: '7.6s' },
  { left: '84%', top: '75%', size: 4, delay: '1.4s', duration: '6.4s' },
  { left: '90%', top: '80%', size: 6, delay: '0.7s', duration: '7.2s' },
  { left: '64%', top: '60%', size: 3, delay: '2.5s', duration: '6.1s' },
  { left: '81%', top: '62%', size: 4, delay: '2.1s', duration: '6.8s' },
];

export const HeroEffects = () => (
  <>
    {/* Ambient Pulsing Magenta Aura */}
    <div className="absolute right-[10%] top-1/4 w-72 h-72 rounded-full bg-[#ee1f71]/25 blur-[110px] pointer-events-none animate-fls-pulse-glow" />
    <div
      className="absolute right-[26%] bottom-4 w-56 h-56 rounded-full bg-[#ff4c98]/15 blur-[95px] pointer-events-none animate-fls-pulse-glow"
      style={{ animationDelay: '2.2s' }}
    />

    {/* Floating Glowing Particles */}
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className="absolute rounded-full bg-[#ff7bb3] shadow-[0_0_12px_rgba(255,75,147,0.85)] animate-fls-particle"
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

    {/* Animated Bottom Neon Soundwave Ribbon */}
    <div className="absolute bottom-0 left-0 right-0 h-11 pointer-events-none overflow-hidden opacity-65">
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
  </>
);
