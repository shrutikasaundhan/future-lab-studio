import React from 'react';
import { Music, Video, Megaphone, Layers } from 'lucide-react';

export const ServiceIcon = ({
  name,
  variant = 'pink-on-light',
  className = 'w-6 h-6',
}) => {
  const colorClass = variant === 'white-on-pink' ? 'text-white' : 'text-[#ee1f71]';

  switch (name) {
    case 'music':
      return <Music className={`${colorClass} ${className}`} strokeWidth={2.1} />;
    case 'video':
      return <Video className={`${colorClass} ${className}`} strokeWidth={2.1} />;
    case 'megaphone':
      return <Megaphone className={`${colorClass} ${className}`} strokeWidth={2.1} />;
    case 'layers':
      return <Layers className={`${colorClass} ${className}`} strokeWidth={2.1} />;
    default:
      return null;
  }
};
