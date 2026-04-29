'use client';

import { useEffect, useRef } from 'react';

interface HeartModelProps {
  heartRate?: number;
  isAnimating?: boolean;
}

export function HeartModel({ heartRate = 72, isAnimating = true }: HeartModelProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !isAnimating) return;

    const beatDuration = (60 / heartRate) * 1000;
    const container = containerRef.current;

    const animate = () => {
      container.style.animation = 'none';
      setTimeout(() => {
        container.style.animation = `heartbeat ${beatDuration}ms infinite`;
      }, 10);
    };

    const interval = setInterval(animate, beatDuration);
    animate();

    return () => clearInterval(interval);
  }, [heartRate, isAnimating]);

  return (
    <div className="flex items-center justify-center w-full h-full min-h-80 bg-gradient-to-br from-background to-muted">
      <style>{`
        @keyframes heartbeat {
          0% { transform: scale(1); opacity: 1; }
          25% { transform: scale(1.15); opacity: 0.9; }
          50% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
      <div ref={containerRef} className="relative">
        {/* Heart SVG */}
        <svg
          width="240"
          height="240"
          viewBox="0 0 240 240"
          className="text-primary drop-shadow-lg"
          fill="currentColor"
        >
          <defs>
            <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: 'currentColor', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: 'currentColor', stopOpacity: 0.8 }} />
            </linearGradient>
          </defs>
          <path
            d="M120,210 C120,210 30,160 30,100 C30,75 48,55 70,55 C85,55 100,68 120,85 C140,68 155,55 170,55 C192,55 210,75 210,100 C210,160 120,210 120,210 Z"
            fill="url(#heartGradient)"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.9"
          />
        </svg>

        {/* Pulse indicator */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">{heartRate}</div>
            <div className="text-xs text-muted-foreground mt-1">BPM</div>
          </div>
        </div>
      </div>
    </div>
  );
}
