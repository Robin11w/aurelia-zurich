'use client';
import React from 'react';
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

export const OriginsRing: React.FC<OriginsRingProps> = ({
  items,
  centerTitle = 'Aurelia',
  centerSubtitle = 'Herkünfte',
  size = 'lg',
}) => (
  <CircularRevealHeading
    items={items}
    size={size}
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
