'use client';
import * as React from 'react';
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from 'framer-motion';

interface SmoothScrollHeroProps {
  /** Scroll distance (px) over which the video reveals/expands. */
  scrollHeight?: number;
  videoSrc: string;
  poster?: string;
  initialClipPercentage?: number;
  finalClipPercentage?: number;
  eyebrow?: string;
  line1?: string;
  line2?: string;
  line3?: string;
  ctaLabel?: string;
  ctaHref?: string;
  note?: string;
  scrollLabel?: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

const SmoothScrollHero: React.FC<SmoothScrollHeroProps> = ({
  scrollHeight = 800,
  videoSrc,
  poster,
  initialClipPercentage = 22,
  finalClipPercentage = 78,
  eyebrow,
  line1 = '',
  line2 = '',
  line3 = '',
  ctaLabel,
  ctaHref = '#',
  note,
  scrollLabel = 'Scroll',
}) => {
  const { scrollY } = useScroll();

  const clipStart = useTransform(scrollY, [0, scrollHeight], [initialClipPercentage, 0]);
  const clipEnd = useTransform(scrollY, [0, scrollHeight], [finalClipPercentage, 100]);
  const clipPath = useMotionTemplate`polygon(${clipStart}% ${clipStart}%, ${clipEnd}% ${clipStart}%, ${clipEnd}% ${clipEnd}%, ${clipStart}% ${clipEnd}%)`;

  const scale = useTransform(scrollY, [0, scrollHeight + 500], [1.18, 1]);
  // Text fades out as the user scrolls into the reveal
  const textOpacity = useTransform(scrollY, [0, scrollHeight * 0.55], [1, 0]);
  const textY = useTransform(scrollY, [0, scrollHeight * 0.55], [0, -40]);

  return (
    <div style={{ height: `calc(${scrollHeight}px + 100svh)` }} className="relative w-full">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#0A0907]">
        {/* Clipped video layer */}
        <motion.div className="absolute inset-0" style={{ clipPath, willChange: 'clip-path' }}>
          <motion.video
            src={videoSrc}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ scale, filter: 'brightness(0.8) saturate(1.08)', willChange: 'transform' }}
          />
          {/* Cinematic gradients */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(10,9,7,0.5) 0%, rgba(10,9,7,0.05) 30%, rgba(10,9,7,0.15) 55%, rgba(10,9,7,0.85) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(120% 80% at 50% 30%, transparent 50%, rgba(10,9,7,0.5) 100%)' }}
          />
        </motion.div>

        {/* Content overlay */}
        <div className="absolute inset-0 z-10 flex flex-col justify-end">
          <motion.div
            style={{ opacity: textOpacity, y: textY }}
            className="mx-auto w-full max-w-[78rem] px-6 sm:px-8 lg:px-12 pb-16 md:pb-20"
          >
            {eyebrow && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.15 }}
                className="inline-flex items-center gap-4 mb-7 md:mb-9"
              >
                <span className="block h-px w-12" style={{ background: '#C6A063' }} />
                <span className="font-sans uppercase text-[11px] font-medium" style={{ letterSpacing: '0.32em', color: '#E4C188' }}>
                  {eyebrow}
                </span>
              </motion.div>
            )}

            <h1
              className="font-display text-[15vw] sm:text-[12vw] md:text-[9.5vw] lg:text-[8vw] leading-[0.92] tracking-tightest font-light max-w-[15ch]"
              style={{ color: '#F5F1EA', fontWeight: 300, textShadow: '0 2px 40px rgba(0,0,0,0.5)' }}
            >
              {[line1, line2, line3].map((line, i) => (
                <span key={i} className="block overflow-hidden" style={{ paddingBottom: '0.06em' }}>
                  <motion.span
                    className="inline-block"
                    style={i === 1 ? { fontStyle: 'italic', color: '#E4C188' } : undefined}
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 1.1, ease, delay: 0.2 + i * 0.14 }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.8 }}
              className="mt-10 md:mt-12 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8"
            >
              {ctaLabel && (
                <a
                  href={ctaHref}
                  className="group inline-flex items-center gap-4 px-10 py-5 text-sm font-medium uppercase transition-all duration-500"
                  style={{ background: '#C6A063', color: '#0A0907', letterSpacing: '0.18em' }}
                >
                  <span>{ctaLabel}</span>
                  <span className="block h-px w-6 bg-current transition-all duration-500 group-hover:w-10" />
                </a>
              )}
              {note && (
                <p className="text-[12px] uppercase" style={{ letterSpacing: '0.32em', color: 'rgba(245,241,234,0.7)' }}>
                  {note}
                </p>
              )}
            </motion.div>
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default SmoothScrollHero;
