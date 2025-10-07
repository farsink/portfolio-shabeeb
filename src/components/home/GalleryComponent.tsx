'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import styles from './GalleryComponent.module.css';
import CustomCursor from './CustomCursor';

// Types
interface Slide {
  id: string;
  imageUrl: string;
  title: string;
  subtitle: string;
}

interface GalleryProps {
  slides?: Slide[];
  title?: string;
  description?: string;
  autoPlay?: boolean;
  autoPlayDuration?: number; // ms
  onSlideChange?: (index: number) => void;
  className?: string;
  /**
   * When true, the gallery intercepts wheel/touch/keyboard to navigate slides.
   * When false (e.g., inside page snap scrolling), it will not block page scroll.
   */
  interceptScroll?: boolean;
}

// Default content to preserve current functionality
const defaultSlides: Slide[] = [
  {
    id: '1',
    imageUrl: '/home/horse-1.webp',
    title: 'BETWEEN SHADOW',
    subtitle: 'AND LIGHT',
  },
  {
    id: '2',
    imageUrl: '/home/horse-2.webp',
    title: 'SILENCE SPEAKS',
    subtitle: 'THROUGH FORM',
  },
  {
    id: '3',
    imageUrl: '/home/horse-3.webp',
    title: 'ESSENCE BEYOND',
    subtitle: 'PERCEPTION',
  },
  {
    id: '4',
    imageUrl: '/home/horse-4.webp',
    title: 'TRUTH IN',
    subtitle: 'EMPTINESS',
  },
  {
    id: '5',
    imageUrl: '/home/horse-5.webp',
    title: 'SURRENDER TO',
    subtitle: 'THE VOID',
  },
];

export default function GalleryComponent(props: GalleryProps) {
  const {
    slides = defaultSlides,
    title = '',
    description = '',
    autoPlay = true,
    autoPlayDuration = 6000,
    onSlideChange,
    className,
    interceptScroll = true,
  } = props;

  const rootRef = useRef<HTMLDivElement | null>(null);
  const navigateRef = useRef<((direction: number) => void) | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  // State management (non-breaking; animations remain GSAP-driven)
  const [currentIndexState, setCurrentIndexState] = useState(0);
  const [isAnimatingState, setIsAnimatingState] = useState(false);
  const cursorDirectionRef = useRef<'prev' | 'next'>('next');
  const lastTapTimeRef = useRef(0);

  // Synchronous fallback navigation (no GSAP) available immediately on first render
  const navigateFallback = (direction: number) => {
    const rootEl = rootRef.current;
    if (!rootEl) return;
    const els = rootEl.querySelectorAll<HTMLElement>('.slide');
    if (!els.length) return;
    let activeIndex = Array.from(els).findIndex(el =>
      el.classList.contains('active')
    );
    if (activeIndex === -1) activeIndex = 0;
    const nextIndex =
      direction === 1
        ? activeIndex < els.length - 1
          ? activeIndex + 1
          : 0
        : activeIndex > 0
          ? activeIndex - 1
          : els.length - 1;
    const currentSlide = els[activeIndex];
    const nextSlide = els[nextIndex];
    currentSlide.classList.remove('active');
    (currentSlide as HTMLElement).style.visibility = 'hidden';
    nextSlide.classList.add('active');
    (nextSlide as HTMLElement).style.visibility = 'visible';
    setCurrentIndexState(nextIndex);
    onSlideChange?.(nextIndex);
    // Update counter immediately in fallback path (before GSAP is ready)
    try {
      const strip = rootEl.querySelector<HTMLElement>('.counter-strip');
      const formatted =
        nextIndex + 1 < 10 ? `0${nextIndex + 1}` : `${nextIndex + 1}`;
      const currentPanel = strip?.querySelector<HTMLElement>(
        '.flip-panel.current'
      );
      if (currentPanel) {
        const span = currentPanel.querySelector('span');
        if (span) span.textContent = formatted;
      } else {
        const num = strip?.querySelector<HTMLElement>('.counter-number');
        if (num) (num as HTMLElement).textContent = formatted;
      }
    } catch {}
  };

  useEffect(() => {
    if (!rootRef.current) return;
    const root = rootRef.current;
    const slidesEls = root.querySelectorAll<HTMLElement>('.slide');
    const slideImages = root.querySelectorAll<HTMLElement>('.slide__img');
    const counterStrip = root.querySelector<HTMLElement>('.counter-strip');
    const counterContainer =
      root.querySelector<HTMLElement>('.counter-container');

    if (!slidesEls.length) return;

    // Fallback navigate (non-animated) to ensure clicks work before GSAP initializes
    const basicNavigate = (direction: number) => {
      const rootEl = rootRef.current;
      if (!rootEl) return;
      const els = rootEl.querySelectorAll<HTMLElement>('.slide');
      if (!els.length) return;
      let activeIndex = Array.from(els).findIndex(el =>
        el.classList.contains('active')
      );
      if (activeIndex === -1) activeIndex = 0;
      const nextIndex =
        direction === 1
          ? activeIndex < els.length - 1
            ? activeIndex + 1
            : 0
          : activeIndex > 0
            ? activeIndex - 1
            : els.length - 1;
      const currentSlide = els[activeIndex];
      const nextSlide = els[nextIndex];
      currentSlide.classList.remove('active');
      currentSlide.style.visibility = 'hidden';
      nextSlide.classList.add('active');
      nextSlide.style.visibility = 'visible';
      setCurrentIndexState(nextIndex);
      onSlideChange?.(nextIndex);
      // Update counter immediately so number is visible even without animation
      try {
        const strip = rootEl.querySelector<HTMLElement>('.counter-strip');
        const formatted =
          nextIndex + 1 < 10 ? `0${nextIndex + 1}` : `${nextIndex + 1}`;
        const currentPanel = strip?.querySelector<HTMLElement>(
          '.flip-panel.current'
        );
        if (currentPanel) {
          const span = currentPanel.querySelector('span');
          if (span) span.textContent = formatted;
        } else {
          const num = strip?.querySelector<HTMLElement>('.counter-number');
          if (num) (num as HTMLElement).textContent = formatted;
        }
      } catch {}
    };

    // Set fallback navigate immediately; GSAP will overwrite later
    navigateRef.current = basicNavigate;

    const NEXT = 1;
    const PREV = -1;
    const SLIDE_DURATION = 1.5;

    // Scope all GSAP animations to this component for automatic cleanup
    const ctx = gsap.context(() => {
      // Load plugin client-side and then initialize animations
      import('gsap/CustomEase').then(({ CustomEase }) => {
        gsap.registerPlugin(CustomEase as any);

        (CustomEase as any).create('textReveal', '0.77, 0, 0.175, 1');
        (CustomEase as any).create('zoomIn', '0.16, 1, 0.3, 1');
        (CustomEase as any).create('zoomOut', '0.7, 0, 0.3, 1');
        (CustomEase as any).create('bounceOut', '0.22, 1.2, 0.36, 1');
        (CustomEase as any).create('flipOut', '0.33, 0, 0.67, 0');
        (CustomEase as any).create('flipIn', '0.34, 1.56, 0.64, 1');

        // State
        let currentIndex = 0;
        let isAnimating = false;
        let touchStartY = 0;
        let touchStartX = 0;

        const formatNumber = (num: number) => (num < 10 ? `0${num}` : `${num}`);

        const initCounterStrip = () => {
          if (!counterStrip) return;
          counterStrip.innerHTML = '';

          // Build flip structure: two panels layered for 3D flip
          const flipWrap = document.createElement('div');
          flipWrap.className = 'counter-flip';

          const currentPanel = document.createElement('div');
          currentPanel.className = 'flip-panel current';
          const currentSpan = document.createElement('span');
          currentSpan.textContent = formatNumber(1);
          currentPanel.appendChild(currentSpan);

          const nextPanel = document.createElement('div');
          nextPanel.className = 'flip-panel next';
          const nextSpan = document.createElement('span');
          nextSpan.textContent = formatNumber(2);
          nextPanel.appendChild(nextSpan);

          flipWrap.appendChild(currentPanel);
          flipWrap.appendChild(nextPanel);
          counterStrip.appendChild(flipWrap);

          // Initial transforms
          gsap.set(currentPanel, {
            rotateX: 0,
            transformOrigin: 'center bottom',
          });
          gsap.set(nextPanel, { rotateX: 90, transformOrigin: 'center top' });

          // Ensure container has perspective for 3D effect
          if (counterContainer) {
            gsap.set(counterContainer, {
              perspective: 600,
              transformStyle: 'preserve-3d' as any,
            });
          }
        };

        initCounterStrip();

        // Reveal first slide text
        const firstSlideTextLines =
          slidesEls[0]?.querySelectorAll<HTMLElement>('.slide__text-line') ??
          [];
        gsap.to(firstSlideTextLines, {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.1,
          delay: 0.5,
          ease: 'textReveal',
        });

        const animateCounter = (
          targetIndex: number,
          direction: number,
          timeline: any
        ) => {
          if (!counterStrip) return;

          const currentPanel = counterStrip.querySelector<HTMLElement>(
            '.flip-panel.current'
          );
          const nextPanel =
            counterStrip.querySelector<HTMLElement>('.flip-panel.next');
          if (!currentPanel || !nextPanel) return;

          // Set numbers
          const currentNumber = currentPanel.querySelector('span');
          const nextNumber = nextPanel.querySelector('span');
          if (!currentNumber || !nextNumber) return;

          const nextValue = formatNumber(targetIndex + 1);
          nextNumber.textContent = nextValue;

          // Set initial orientation based on direction
          const outAngle = direction === 1 ? -90 : 90;
          const inAngle = direction === 1 ? 90 : -90;

          gsap.set(currentPanel, {
            rotateX: 0,
            transformOrigin: 'center bottom',
          });
          gsap.set(nextPanel, {
            rotateX: inAngle,
            transformOrigin: 'center top',
          });

          // Motion blur via filter for a snappier feel
          gsap.set([currentPanel, nextPanel], {
            willChange: 'transform, filter',
          });

          timeline
            // current flips out
            .to(
              currentPanel,
              {
                rotateX: outAngle,
                ease: 'flipOut',
                duration: 0.5,
                filter: 'blur(0.6px)',
              },
              0.1
            )
            // reset current behind as the upcoming next for subsequent flips
            .set(currentPanel, {
              rotateX: inAngle,
              transformOrigin: 'center top',
            })
            // next flips in
            .to(
              nextPanel,
              {
                rotateX: 0,
                ease: 'flipIn',
                duration: 0.6,
                filter: 'blur(0px)',
              },
              0.12
            )
            // swap roles: after flip, make the next panel the current
            .add(() => {
              currentNumber.textContent = nextValue;
            })
            .add(() => {
              // Swap classes to keep references consistent
              currentPanel.classList.remove('current');
              currentPanel.classList.add('next');
              nextPanel.classList.remove('next');
              nextPanel.classList.add('current');
            });
        };

        const navigate = (direction: number) => {
          if (isAnimating) return;
          const prevIndex = currentIndex;
          currentIndex =
            direction === NEXT
              ? currentIndex < slidesEls.length - 1
                ? currentIndex + 1
                : 0
              : currentIndex > 0
                ? currentIndex - 1
                : slidesEls.length - 1;

          performNavigation(prevIndex, currentIndex, direction);
        };

        const performNavigation = (
          prevIndex: number,
          nextIndex: number,
          direction: number
        ) => {
          const currentSlide = slidesEls[prevIndex];
          const currentImage = slideImages[prevIndex];
          const currentTextLines =
            currentSlide.querySelectorAll<HTMLElement>('.slide__text-line');

          const nextSlide = slidesEls[nextIndex];
          const nextImage = slideImages[nextIndex];
          const nextTextLines =
            nextSlide.querySelectorAll<HTMLElement>('.slide__text-line');

          isAnimating = true;
          setIsAnimatingState(true);

          const tl = gsap.timeline({
            defaults: { duration: SLIDE_DURATION, ease: 'power2.inOut' },
            onComplete: () => {
              gsap.set(currentSlide, { visibility: 'hidden' });
              currentSlide.classList.remove('active');
              nextSlide.classList.add('active');
              isAnimating = false;
              setIsAnimatingState(false);
              setCurrentIndexState(nextIndex);
              onSlideChange?.(nextIndex);
            },
          });
          timelineRef.current = tl;

          animateCounter(nextIndex, direction, tl);

          // Animate out current text
          tl.to(
            currentTextLines,
            {
              y: '-80%',
              opacity: 0,
              duration: 0.7,
              stagger: 0.05,
              ease: 'power2.in',
            },
            0
          );

          const zoomDirection = direction === NEXT ? 1 : -1;

          // Prepare next slide
          gsap.set(nextSlide, {
            visibility: 'visible',
            scale: zoomDirection === 1 ? 0.7 : 1.3,
            opacity: 0,
            y: '0%',
            x: '0%',
            transformOrigin: 'center center',
          });

          gsap.set(nextImage, {
            scale: zoomDirection === 1 ? 1.3 : 0.8,
            opacity: 0.5,
            transformOrigin: 'center center',
          });

          // Animate current slide out
          tl.to(
            currentSlide,
            {
              scale: zoomDirection === 1 ? 1.3 : 0.7,
              opacity: 0,
              ease: 'zoomOut',
            },
            0.2
          );

          // Current image extra effect
          tl.to(
            currentImage,
            {
              scale: zoomDirection === 1 ? 0.8 : 1.3,
              ease: 'zoomOut',
            },
            0.2
          );

          // Animate next slide in
          tl.to(
            nextSlide,
            {
              scale: 1,
              opacity: 1,
              ease: 'bounceOut',
            },
            0.4
          );

          tl.to(
            nextImage,
            {
              scale: 1,
              opacity: 1,
              ease: 'zoomIn',
            },
            0.4
          );

          // Reset next text lines
          gsap.set(nextTextLines, { y: '100%', opacity: 0 });

          // Animate in next text
          tl.to(
            nextTextLines,
            {
              y: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.1,
              ease: 'textReveal',
              delay: 0.3,
            },
            0.7
          );
        };

        // Event handlers: click/tap always enabled, wheel/keyboard gated by interceptScroll
        const onWheel = (e: WheelEvent) => {
          e.preventDefault();
          if (e.deltaY > 0) navigate(NEXT);
          else if (e.deltaY < 0) navigate(PREV);
        };

        const onTouchStart = (e: TouchEvent) => {
          touchStartY = e.changedTouches[0].clientY;
          touchStartX = e.changedTouches[0].clientX;
        };

        const onTouchEnd = (e: TouchEvent) => {
          const touchEndY = e.changedTouches[0].clientY;
          const touchEndX = e.changedTouches[0].clientX;

          const dy = touchStartY - touchEndY;
          const dx = touchStartX - touchEndX;
          const absDy = Math.abs(dy);
          const absDx = Math.abs(dx);

          // Vertical swipe behavior (only when intercepting scroll)
          if (interceptScroll && absDy > 5 && absDy >= absDx) {
            if (dy > 0) navigate(NEXT);
            else navigate(PREV);
            return;
          }

          // Tap behavior: navigate by left/right half
          if (absDx <= 5 && absDy <= 5) {
            const rect = root.getBoundingClientRect();
            const midX = rect.left + rect.width / 2;
            if (touchEndX < midX) navigate(PREV);
            else navigate(NEXT);
            // Mark last tap time to ignore the subsequent ghost click
            try {
              lastTapTimeRef.current = performance.now();
            } catch {
              lastTapTimeRef.current = Date.now();
            }
          }
        };

        const onKeyDown = (e: KeyboardEvent) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') navigate(NEXT);
          else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') navigate(PREV);
          else if (e.key === ' ' || e.key === 'Enter') navigate(NEXT);
        };

        // Always-on listeners for tap/click
        document.addEventListener(
          'touchstart',
          onTouchStart as any,
          { passive: true } as any
        );
        document.addEventListener(
          'touchend',
          onTouchEnd as any,
          { passive: true } as any
        );

        // Conditionally intercept wheel/keyboard
        if (interceptScroll) {
          window.addEventListener('wheel', onWheel, { passive: false } as any);
          document.addEventListener('keydown', onKeyDown as any);
        }

        // Cleanup
        ctx.add(() => {
          document.removeEventListener('touchstart', onTouchStart as any);
          document.removeEventListener('touchend', onTouchEnd as any);
          if (interceptScroll) {
            window.removeEventListener('wheel', onWheel);
            document.removeEventListener('keydown', onKeyDown as any);
          }
        });

        // Expose navigation to outer effects (e.g., autoplay)
        navigateRef.current = navigate;
      });
    }, root);

    return () => {
      // Revert all GSAP effects scoped to this component
      try {
        timelineRef.current?.kill();
      } catch {}
      timelineRef.current = null;
      ctx.revert();
    };
  }, [onSlideChange, interceptScroll]);

  // Optional autoplay
  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(
      () => {
        if (!isAnimatingState) navigateRef.current?.(1);
      },
      Math.max(2000, autoPlayDuration)
    );
    return () => window.clearInterval(id);
  }, [autoPlay, autoPlayDuration, isAnimatingState]);

  // Focus management: keep focus on the active slide for accessibility
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const slidesEls = root.querySelectorAll<HTMLElement>('.slide');
    const active = slidesEls[currentIndexState];
    if (!active) return;
    try {
      // Avoid scrolling the page back to the gallery when slides change
      (active as any).focus?.({ preventScroll: true });
    } catch {
      // Fallback: only allow scroll-into-view when the gallery is intercepting page scroll
      if (interceptScroll) active.focus();
    }
  }, [currentIndexState, interceptScroll]);

  return (
    <div
      className={`${styles.wrapper} ${className ?? ''}`}
      ref={rootRef}
      onClick={e => {
        // Ignore the synthetic click that follows a touch tap
        let now = 0;
        try {
          now = performance.now();
        } catch {
          now = Date.now();
        }
        if (now - lastTapTimeRef.current < 350) return;

        const rect = rootRef.current?.getBoundingClientRect();
        const midX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
        const dir = e.clientX < midX ? -1 : 1;
        if (navigateRef.current) navigateRef.current(dir);
        else navigateFallback(dir);
      }}
      onPointerUp={e => {
        // Ghost-tap guard
        let now = 0;
        try {
          now = performance.now();
        } catch {
          now = Date.now();
        }
        if (now - lastTapTimeRef.current < 350) return;

        const rect = rootRef.current?.getBoundingClientRect();
        const midX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
        const dir = e.clientX < midX ? -1 : 1;
        if (navigateRef.current) navigateRef.current(dir);
        else navigateFallback(dir);
      }}
    >
      {/* Invisible nav zones to reliably capture clicks */}
      <div
        className="nav-zone left"
        onClick={e => {
          e.stopPropagation();
          if (navigateRef.current) navigateRef.current(-1);
          else navigateFallback(-1);
        }}
      />
      <div
        className="nav-zone right"
        onClick={e => {
          e.stopPropagation();
          if (navigateRef.current) navigateRef.current(1);
          else navigateFallback(1);
        }}
      />
      <div
        className="slideshow"
        onClick={e => {
          // Safety: handle clicks on slideshow explicitly and stop bubbling to avoid double-trigger
          e.stopPropagation();
          let now = 0;
          try {
            now = performance.now();
          } catch {
            now = Date.now();
          }
          if (now - lastTapTimeRef.current < 350) return;

          const rect = rootRef.current?.getBoundingClientRect();
          const midX = rect
            ? rect.left + rect.width / 2
            : window.innerWidth / 2;
          const dir = (e as any).clientX < midX ? -1 : 1;
          if (navigateRef.current) navigateRef.current(dir);
          else navigateFallback(dir);
        }}
      >
        {slides.map((s, i) => (
          <div
            key={s.id}
            className={`slide ${i === 0 ? 'active' : ''}`}
            role="img"
            aria-label={`Slide ${i + 1} of ${slides.length}: ${s.title} ${s.subtitle}`}
            aria-live="polite"
            tabIndex={currentIndexState === i ? 0 : -1}
          >
            <div
              className="slide__img"
              style={{
                backgroundImage: s.imageUrl.startsWith('url(')
                  ? s.imageUrl
                  : `url(${s.imageUrl})`,
              }}
              aria-hidden="true"
            />
            <div className="slide__text">
              <span className="slide__text-line">{s.title}</span>
              <span className="slide__text-line">{s.subtitle}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="slide-counter">
        <div className="counter-container">
          <div className="counter-strip">
            <div className="counter-number">01</div>
          </div>
        </div>
        <div className="counter-separator"></div>
        <div className="counter-total">
          {slides.length < 10 ? `0${slides.length}` : `${slides.length}`}
        </div>
      </div>

      <div className="slide-info">
        <div className="slide-info-title">{title}</div>
        <div className="slide-info-desc">{description}</div>
      </div>

      <CustomCursor
        targetRef={rootRef as unknown as React.RefObject<HTMLElement>}
        onDirectionChange={direction => {
          cursorDirectionRef.current = direction;
        }}
        size={60}
        hideDelay={2000}
      />
    </div>
  );
}
