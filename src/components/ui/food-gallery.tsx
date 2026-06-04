'use client';

import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export interface GalleryItem {
  id: string;
  course: string;
  title: string;
  description: string;
  origin: string;
  image: string;
}

interface FoodGalleryProps {
  items: GalleryItem[];
}

export default function FoodGallery({ items }: FoodGalleryProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: 'start',
      loop: false,
      dragFree: true,
      breakpoints: { '(max-width: 768px)': { dragFree: true } },
    },
    [WheelGesturesPlugin({ forceWheelAxis: 'x' })]
  );

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback((api: NonNullable<typeof emblaApi>) => {
    setCanPrev(api.canScrollPrev());
    setCanNext(api.canScrollNext());
    setSelected(api.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="w-full">
      {/* Arrows row */}
      <div className="container-editorial mb-10 flex justify-end gap-3">
        <button
          type="button"
          onClick={() => emblaApi?.scrollPrev()}
          disabled={!canPrev}
          aria-label="Vorheriges Gericht"
          className="flex size-12 items-center justify-center rounded-full border border-ink/20 text-ink transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-gold hover:text-gold disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
        >
          <ArrowLeft className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => emblaApi?.scrollNext()}
          disabled={!canNext}
          aria-label="Nächstes Gericht"
          className="flex size-12 items-center justify-center rounded-full border border-ink/20 text-ink transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-gold hover:text-gold disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
        >
          <ArrowRight className="size-5" />
        </button>
      </div>

      {/* Carousel */}
      <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
        <div className="flex pl-6 sm:pl-8 lg:pl-[max(2rem,calc(50vw-39rem))]">
          {items.map((item) => (
            <div
              key={item.id}
              className="min-w-0 shrink-0 grow-0 basis-[82%] sm:basis-[58%] md:basis-[42%] lg:basis-[32%] pr-5"
            >
              <figure className="group relative h-full min-h-[28rem] md:min-h-[32rem] overflow-hidden rounded-sm">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover select-none pointer-events-none transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
                {/* Gradient for legibility */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(10,9,7,0.1) 0%, rgba(10,9,7,0) 35%, rgba(10,9,7,0.55) 72%, rgba(10,9,7,0.9) 100%)',
                  }}
                />
                {/* Course label top */}
                <span className="absolute top-5 left-5 text-[10px] tracking-[0.32em] uppercase text-cream/80">
                  {item.course}
                </span>
                {/* Text bottom */}
                <figcaption className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                  <p
                    className="text-[10px] tracking-[0.32em] uppercase mb-3"
                    style={{ color: '#C6A063' }}
                  >
                    {item.origin}
                  </p>
                  <h3
                    className="text-3xl md:text-[2.1rem] leading-[1.05] mb-2"
                    style={{
                      fontFamily: 'Fraunces, Georgia, serif',
                      fontWeight: 300,
                      letterSpacing: '-0.03em',
                      color: '#F5F1EA',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-[15px] leading-relaxed max-w-xs"
                    style={{ color: 'rgba(245,241,234,0.7)' }}
                  >
                    {item.description}
                  </p>
                </figcaption>
                {/* Hairline gold frame on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 border border-transparent transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-gold/40"
                />
              </figure>
            </div>
          ))}
        </div>
      </div>

      {/* Dots */}
      <div className="mt-8 flex justify-center gap-2.5">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => emblaApi?.scrollTo(i)}
            aria-label={`Zu Gericht ${i + 1}`}
            className="h-[6px] rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
            style={{
              width: selected === i ? '28px' : '6px',
              background: selected === i ? '#C6A063' : 'rgba(245,241,234,0.25)',
            }}
          />
        ))}
      </div>
    </div>
  );
}
