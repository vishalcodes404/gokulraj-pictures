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
  const sectionRef = useRef<HTMLElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);
  const isVisibleRef = useRef(true);
  const halfWidthRef = useRef(0);
  const scrollPosRef = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (!section || !scroller || !track) return;

    // Cache halfWidth via ResizeObserver so rAF never triggers synchronous layout reflows
    const updateWidth = () => {
      halfWidthRef.current = track.scrollWidth / 2;
    };
    updateWidth();
    const resizeObserver = new ResizeObserver(updateWidth);
    resizeObserver.observe(track);

    // Pause animation when scrolled off-screen to save CPU/GPU
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { rootMargin: '150px 0px' }
    );
    intersectionObserver.observe(section);

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 55;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isPausedRef.current && isVisibleRef.current && halfWidthRef.current > 0) {
        scrollPosRef.current += speedPxPerSec * dt;
        if (scrollPosRef.current >= halfWidthRef.current) {
          scrollPosRef.current -= halfWidthRef.current;
        }
        scroller.scrollLeft = scrollPosRef.current;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-12 sm:py-16 md:py-20 overflow-hidden bg-[#FAF8F5] border-y border-black/5 select-none"
      style={{ contain: 'layout paint' }}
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
              className="relative flex-shrink-0 w-[240px] sm:w-[280px] md:w-[320px] lg:w-[340px] h-[380px] sm:h-[440px] md:h-[500px] lg:h-[520px] rounded-xl sm:rounded-2xl overflow-hidden bg-black/5 shadow-md hover:shadow-xl transition-transform duration-500 hover:-translate-y-1.5 cursor-pointer"
            >
              <img
                src={slide.src}
                alt={slide.alt}
                loading={index < 6 ? 'eager' : 'lazy'}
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
