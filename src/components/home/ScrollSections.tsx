'use client';

import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AboutSection from '@/components/home/AboutSection';
import RecentWorkSection from '@/components/home/RecentWorkSection';
import ContactSection from './ContactSection';

export default function ScrollSections() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const scrollerEl = rootRef.current?.closest(
        '.snap-container'
      ) as HTMLElement | null;
      ScrollTrigger.defaults({
        toggleActions: 'restart pause resume pause',
        scroller: scrollerEl ?? undefined,
      });

      const q = gsap.utils.selector(rootRef);
      const sections = q('.snap-section') as HTMLElement[];
      const slashes = q('.slash') as HTMLElement[];

      slashes.forEach(slash => {
        const triggerSection = slash.closest(
          '.snap-section'
        ) as HTMLElement | null;
        gsap.to(slash, {
          rotation: 380,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: triggerSection ?? sections[0],
            start: 'top center',
          },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      <AboutSection />
      <RecentWorkSection />
      <ContactSection />
    </div>
  );
}
