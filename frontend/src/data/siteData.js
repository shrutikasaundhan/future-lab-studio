export const SERVICES = [
  {
    id: 'music-distribution',
    title: 'Music Distribution',
    shortDesc: 'Release your music globally on 100+ platforms.',
    fullDesc:
      'Release your music globally on 100+ streaming platforms like Spotify, Apple Music, YouTube Music, and more.',
    path: '/music-distribution/distribute',
    iconName: 'music',
  },
  {
    id: 'production-content',
    title: 'Production & Content',
    shortDesc: 'End-to-end music & video production solutions.',
    fullDesc:
      'End-to-end music & video production solutions, from concept to final release.',
    path: '/services#production',
    iconName: 'video',
  },
  {
    id: 'influencer-marketing',
    title: 'Influencer Marketing',
    shortDesc: 'Creator-led campaigns that drive real engagement.',
    fullDesc:
      'Creator-led campaigns that drive real engagement and audience growth.',
    path: '/services#influencer',
    iconName: 'megaphone',
  },
  {
    id: 'brand-consultancy',
    title: 'Brand Consultancy',
    shortDesc: 'Creative strategy, branding and digital growth.',
    fullDesc:
      'Creative strategy, positioning, and digital branding for artists and creators.',
    path: '/services#brand',
    iconName: 'layers',
  },
];

export const CLIENT_LOGOS = [
  { id: 'tseries', name: 'T-Series' },
  { id: 'amazon', name: 'Amazon' },
  { id: 'tiktok', name: 'TikTok' },
  { id: 'oppo', name: 'Oppo' },
];

export const TESTIMONIALS = [
  {
    id: 'arjun',
    quote:
      '“Future Lab Studio helped me distribute my music globally and grow my audience.”',
    name: 'Arjun Mehta',
    role: 'Independent Artist',
    image: '/images/artist-arjun.jpg',
  },
  {
    id: 'riya',
    quote:
      '“A great team for creators. Professional, supportive, and result-driven.”',
    name: 'Riya Sharma',
    role: 'Content Creator',
    image: '/images/creator-riya.jpg',
  },
];

export const MUSIC_DISTRIBUTION_DROPDOWN = [
  {
    title: 'Distribute Your Music',
    subtitle: 'Release to 100+ platforms',
    to: '/music-distribution/distribute',
    icon: 'music',
  },
  {
    title: 'Artist Dashboard',
    subtitle: 'Track releases, streams & earnings',
    to: '/music-distribution/dashboard',
    icon: 'dashboard',
  },
  {
    title: 'How It Works',
    subtitle: 'Learn the distribution process',
    to: '/music-distribution/how-it-works',
    icon: 'play',
  },
];
