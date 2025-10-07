'use client';

import React from 'react';
import { useCursor } from './useCursor';

interface CursorProps {
  onDirectionChange?: (direction: 'prev' | 'next') => void;
  className?: string;
  size?: number;
  hideDelay?: number;
  arrows?: {
    prev: string;
    next: string;
  };
  targetRef?: React.RefObject<HTMLElement>;
}

export const CustomCursor: React.FC<CursorProps> = ({
  onDirectionChange,
  className = '',
  size = 60,
  hideDelay = 2000,
  arrows = { prev: '←', next: '→' },
  targetRef,
}) => {
  const { cursorRef, isVisible, direction } = useCursor(
    {
      size,
      hideDelay,
    },
    targetRef
  );

  React.useEffect(() => {
    onDirectionChange?.(direction);
  }, [direction, onDirectionChange]);

  const cursorStyle = {
    width: `${size}px`,
    height: `${size}px`,
    marginTop: `${-size / 2}px`,
    marginLeft: `${-size / 2}px`,
    // Allow clicks to pass through to underlying gallery
    pointerEvents: 'none',
  } as React.CSSProperties;

  return (
    <div
      ref={cursorRef}
      className={`cursor ${direction} ${isVisible ? 'active' : ''} ${className}`}
      style={cursorStyle}
    >
      <div className="cursor-arrow prev">{arrows.prev}</div>
      <div className="cursor-arrow next">{arrows.next}</div>
    </div>
  );
};

export default CustomCursor;
