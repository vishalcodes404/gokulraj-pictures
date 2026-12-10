'use client';

import { useEffect, useRef } from 'react';

// Ordered showcase photos — pure visual storytelling, no words on slides
const SHOOT_SLIDES = [
  {
    id: 'slide-1',
    src: '/images/slideshow/01.jpg',
    alt: 'Gokulraj Pictures Showcase 1',
  },
  {
    id: 'slide-2',
    src: '/images/slideshow/02.jpg',
    alt: 'Gokulraj Pictures Showcase 2',
  },
  {
    id: 'slide-3',
    src: '/images/slideshow/03.jpg',
    alt: 'Gokulraj Pictures Showcase 3',
  },
  {
    id: 'slide-4',
    src: '/images/slideshow/04.jpg',
    alt: 'Gokulraj Pictures Showcase 4',
  },
  {
    id: 'slide-5',
    src: '/images/slideshow/05.jpg',
    alt: 'Gokulraj Pictures Showcase 5',
  },
  {
    id: 'slide-6',
    src: '/images/slideshow/06.jpg',
    alt: 'Gokulraj Pictures Showcase 6',
  },
  {
    id: 'slide-7',
    src: '/images/slideshow/07.jpg',
    alt: 'Gokulraj Pictures Showcase 7',
  },
  {
    id: 'slide-8',
    src: '/images/slideshow/08.jpg',
    alt: 'Gokulraj Pictures Showcase 8',
  },
  {
    id: 'slide-9',
    src: '/images/slideshow/09.jpg',
    alt: 'Gokulraj Pictures Showcase 9',
  },
  {
    id: 'slide-10',
    src: '/images/slideshow/10.jpg',
    alt: 'Gokulraj Pictures Showcase 10',
  },
];

// Duplicate slides twice to ensure a seamless infinite scrolling loop
const MARQUEE_SLIDES = [...SHOOT_SLIDES, ...SHOOT_SLIDES];

export default function CinematicSlideshow() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);
  const scrollPosRef = useRef(0);

  useEffect(() => {
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (!scroller || !track) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 55;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isPausedRef.current) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          scrollPosRef.current += speedPxPerSec * dt;
          if (scrollPosRef.current >= halfWidth) {
            scrollPosRef.current -= halfWidth;
          }
          scroller.scrollLeft = scrollPosRef.current;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section
      className="relative w-full py-12 sm:py-16 md:py-20 overflow-hidden bg-[#FAF8F5] border-y border-black/5 select-none"
      aria-label="Continuous Photo Showcase"
    >
      {/* Native Scroll Container — avoids CSS transform GPU texture downsampling so photos stay razor-sharp even when zoomed */}
      <div
        ref={scrollerRef}
        onMouseEnter={() => {
          isPausedRef.current = true;
        }}
        onMouseLeave={() => {
          isPausedRef.current = false;
        }}
        className="w-full overflow-hidden flex"
      >
        <div
          ref={trackRef}
          className="flex gap-3 sm:gap-4 md:gap-5 w-max py-2"
        >
          {MARQUEE_SLIDES.map((slide, index) => (
            <div
              key={`${slide.id}-${index}`}
              className="relative flex-shrink-0 w-[240px] sm:w-[280px] md:w-[320px] lg:w-[340px] h-[380px] sm:h-[440px] md:h-[500px] lg:h-[520px] rounded-xl sm:rounded-2xl overflow-hidden bg-black/5 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 cursor-pointer"
            >
              <img
                src={slide.src}
                alt={slide.alt}
                loading="eager"
                decoding="async"
                draggable={false}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
              />
              {/* Subtle glass hairline border */}
              <div className="absolute inset-0 rounded-xl sm:rounded-2xl ring-1 ring-inset ring-black/10 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
