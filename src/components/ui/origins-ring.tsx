'use client';
import React, { useEffect, useState } from 'react';
import { CircularRevealHeading } from './circular-reveal-heading';

interface RingItem {
  text: string;
  image: string;
}

interface OriginsRingProps {
  items: RingItem[];
  centerTitle?: string;
  centerSubtitle?: string;
  size?: 'sm' | 'md' | 'lg';
}

// Responsive size: small phones get the 300px ring, tablets 400px, desktop 500px.
function useResponsiveSize(preferred: 'sm' | 'md' | 'lg') {
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('sm');
  useEffect(() => {
    const pick = () => {
      const w = window.innerWidth;
      if (w < 480) setSize('sm');
      else if (w < 1024) setSize('md');
      else setSize(preferred);
    };
    pick();
    window.addEventListener('resize', pick, { passive: true });
    return () => window.removeEventListener('resize', pick);
  }, [preferred]);
  return size;
}

export const OriginsRing: React.FC<OriginsRingProps> = ({
  items,
  centerTitle = 'Aurelia',
  centerSubtitle = 'Herkünfte',
  size = 'lg',
}) => {
  const responsiveSize = useResponsiveSize(size);
  return (
  <CircularRevealHeading
    items={items}
    size={responsiveSize}
    centerText={
      <div className="text-center">
        <p
          className="text-3xl tracking-tightest"
          style={{
            fontFamily: 'Fraunces, Georgia, serif',
            fontWeight: 300,
            color: '#F5F1EA',
            letterSpacing: '-0.03em',
            fontVariationSettings: "'opsz' 144",
          }}
        >
          {centerTitle}
        </p>
        <p
          className="text-base mt-2"
          style={{
            fontFamily: 'Fraunces, Georgia, serif',
            fontStyle: 'italic',
            fontWeight: 300,
            color: '#C6A063',
            letterSpacing: '0',
            fontVariationSettings: "'opsz' 144, 'SOFT' 100",
          }}
        >
          {centerSubtitle}
        </p>
      </div>
    }
    />
  );
};
