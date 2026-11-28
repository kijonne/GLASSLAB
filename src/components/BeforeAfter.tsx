import { useState, useCallback, useRef, useEffect } from 'react';
import { Camera, Image, ImageOff } from 'lucide-react';

interface BeforeAfterProps {
  beforeImage?: string;
  afterImage?: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export function BeforeAfter({ beforeLabel = 'До', afterLabel = 'После' }: BeforeAfterProps) {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      let pos = ((clientX - rect.left) / rect.width) * 100;
      pos = Math.max(0, Math.min(100, pos));
      setPosition(pos);
    },
    []
  );

  const handleMouseDown = useCallback(() => {
    setIsDragging(true);
  }, []);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (isDragging) handleMove(e.clientX);
    },
    [isDragging, handleMove]
  );

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (isDragging) handleMove(e.touches[0].clientX);
    },
    [isDragging, handleMove]
  );

  const handleTouchStart = useCallback(() => {
    setIsDragging(true);
  }, []);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('touchend', handleTouchEnd);
    document.addEventListener('touchmove', handleTouchMove);
    return () => {
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('touchend', handleTouchEnd);
      document.removeEventListener('touchmove', handleTouchMove);
    };
  }, [handleMouseUp, handleMouseMove, handleTouchEnd, handleTouchMove]);

  return (
    <section className="py-20 lg:py-28 bg-bg-elevated">
      <div className="Container">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold italic text-text-primary mb-3">До и после</h2>
        </div>

        <div
          ref={containerRef}
          className="relative w-full max-w-[800px] mx-auto h-[500px] rounded-2xl overflow-hidden border border-border shadow-2xl"
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
        >
          {/* Before image - full width */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-bg-secondary to-bg-primary flex flex-col items-center justify-center p-8">
              <div className="w-24 h-24 rounded-2xl bg-bg-primary border-2 border-border flex items-center justify-center mb-3">
                <Camera className="w-10 h-10 text-text-secondary/40" />
              </div>
              <span className="text-text-secondary text-sm mt-2 block">
                Фото: {beforeLabel}
              </span>
            </div>
          </div>

          {/* After image - clipped by position */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `polygon(${position}% 0, 100% 0, 100% 100%, ${position}% 100%)` }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-bg-secondary to-bg-primary flex flex-col items-center justify-center p-8">
              <div className="w-24 h-24 rounded-2xl bg-bg-primary border-2 border-border flex items-center justify-center mb-3">
                <Camera className="w-10 h-10 text-text-secondary/40" />
              </div>
              <span className="text-text-secondary text-sm mt-2 block">
                Фото: {afterLabel}
              </span>
            </div>
          </div>

          {/* Divider */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-accent translate-x-[calc(-50%)] cursor-pointer shadow-[0_0_15px_rgba(255,90,31,0.5)]"
            style={{ left: `${position}%` }}
          >
            <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center shadow-lg border-2 border-bg-primary">
              <div className="w-0.5 h-3 bg-white" />
            </div>
          </div>

          {/* Labels */}
          <div className="absolute top-4 left-4 z-10 bg-accent px-3 py-1.5 rounded text-sm font-bold text-white">
            {beforeLabel}
          </div>
          <div className="absolute top-4 right-4 z-10 bg-accent px-3 py-1.5 rounded text-sm font-bold text-white">
            {afterLabel}
          </div>

          {/* Touch hint */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 bg-bg-primary/90 backdrop-blur px-4 py-2 rounded-lg border border-border text-xs text-text-secondary">
            <span className="mr-1">Потяните ползунок</span>
          </div>
        </div>

        <p className="text-center text-text-secondary text-sm mt-6">
          Оцените результат работы студии. Ползунок позволяет сравнить
          состояние автомобиля до и после детейлинг-процедур.
        </p>
      </div>
    </section>
  );
}
