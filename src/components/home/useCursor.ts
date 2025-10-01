'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';

export interface CursorConfig {
  size?: number;
  hideDelay?: number;
  smoothness?: number;
  borderOpacity?: number;
  enableOnTouch?: boolean;
}

export const useCursor = (
  config: CursorConfig = {},
  targetRef?: React.RefObject<HTMLElement>
) => {
  const {
    size = 60,
    hideDelay = 2000,
    smoothness = 0.1,
    borderOpacity = 0.3,
    enableOnTouch = false
  } = config;

  const cursorRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [direction, setDirection] = useState<'prev' | 'next'>('next');
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isTouch = useRef(false);

  // Detect touch device
  useEffect(() => {
    if (typeof window === 'undefined') return;
    isTouch.current = 'ontouchstart' in window;
    if (isTouch.current && !enableOnTouch) {
      return; // Don't initialize on touch devices
    }
  }, [enableOnTouch]);

  const showCursor = useCallback(() => {
    if (!cursorRef.current || (isTouch.current && !enableOnTouch)) return;

    setIsVisible(true);
    gsap.to(cursorRef.current, {
      scale: 1,
      duration: 0.3,
      ease: 'back.out(1.7)'
    });
  }, [enableOnTouch]);

  const hideCursor = useCallback(() => {
    if (!cursorRef.current) return;

    setIsVisible(false);
    gsap.to(cursorRef.current, {
      scale: 0,
      duration: 0.3,
      ease: 'power2.inOut'
    });
  }, []);

  const updatePosition = useCallback(
    (x: number, y: number) => {
      if (!cursorRef.current) return;

      setPosition({ x, y });

      // Smooth cursor tracking
      gsap.to(cursorRef.current, {
        left: x,
        top: y,
        duration: smoothness,
        ease: 'power2.out'
      });

      // Update direction based on target element's center (fallback to window center)
      let midX = window.innerWidth / 2;
      if (targetRef?.current) {
        const rect = targetRef.current.getBoundingClientRect();
        midX = rect.left + rect.width / 2;
      }
      const newDirection = x < midX ? 'prev' : 'next';
      if (newDirection !== direction) {
        setDirection(newDirection);
      }
    },
    [direction, smoothness, targetRef]
  );

  // Mouse move handler scoped to target element (gallery only)
  useEffect(() => {
    if (isTouch.current && !enableOnTouch) return;

    const el: Document | HTMLElement =
      (targetRef?.current as HTMLElement | undefined) || document;

    const handleMouseMove = (e: MouseEvent) => {
      updatePosition(e.clientX, e.clientY);
      showCursor();

      // Reset hide timer
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
        hideTimeoutRef.current = null;
      }

      hideTimeoutRef.current = setTimeout(() => {
        hideCursor();
      }, hideDelay);
    };

    const handleMouseLeave = () => {
      hideCursor();
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
    };

    el.addEventListener('mousemove', handleMouseMove as any);
    el.addEventListener('mouseleave', handleMouseLeave as any);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove as any);
      el.removeEventListener('mouseleave', handleMouseLeave as any);
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
        hideTimeoutRef.current = null;
      }
    };
  }, [showCursor, hideCursor, updatePosition, hideDelay, enableOnTouch, targetRef]);

  return {
    cursorRef,
    isVisible,
    direction,
    position,
    showCursor,
    hideCursor,
    updatePosition
  };
};
