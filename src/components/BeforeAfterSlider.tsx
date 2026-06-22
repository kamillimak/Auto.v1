import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 to 100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // High quality Unsplash car photos
  // Before: Damaged car bodywork / scratch
  const imageBefore = "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800"; // Close up of textured/aged/scratched metallic car surface
  // After: Beautiful gleaming silver hood / paint job
  const imageAfter = "https://images.unsplash.com/photo-1626847037657-fd3622613ce3?auto=format&fit=crop&q=80&w=800"; // Close up of pristine reflecting car fender/paint

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleTouchStart = () => {
    setIsDragging(true);
  };

  return (
    <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg">
      <div className="flex items-center gap-2 mb-4 justify-between">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-[#f77f00]/10 text-[#f77f00]">
            <Sparkles className="w-4 h-4" />
          </span>
          <h4 className="font-sans font-bold text-white text-sm">Efekt naszych prac (Przed / Po)</h4>
        </div>
        <span className="text-xs font-mono text-neutral-400 bg-white/5 px-2.5 py-1 rounded border border-white/5">
          Suwak interaktywny
        </span>
      </div>

      <p className="text-neutral-300 text-xs mb-4">
        Przesuń suwak w lewo lub w prawo, aby porównać stan elementu karoserii przed naprawą blacharską (zmatowienia, rysy) z efektem finalnym po profesjonalnym polerowaniu i lakierowaniu komorowym.
      </p>

      {/* Main Image Slider Container */}
      <div 
        ref={containerRef}
        className="w-full aspect-[16/9] md:aspect-[21/9] rounded-xl overflow-hidden relative select-none cursor-ew-resize border border-white/10"
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        {/* Before Image (Bottom / Left) */}
        <img 
          src={imageBefore} 
          alt="Przed naprawą blacharską" 
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
        <div className="absolute top-2 left-3 bg-red-600/80 backdrop-blur-md text-white text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow z-10">
          Przed (Uszkodzenie)
        </div>

        {/* After Image (Top / Right overlay) */}
        <div 
          className="absolute inset-y-0 right-0 overflow-hidden pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          <img 
            src={imageAfter} 
            alt="Po lakierowaniu" 
            className="absolute inset-y-0 right-0 h-full object-cover pointer-events-none max-w-none"
            style={{ width: containerRef.current?.getBoundingClientRect().width || '100%' }}
          />
        </div>
        <div className="absolute top-2 right-3 bg-green-600/80 backdrop-blur-md text-white text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow z-10">
          Po (Nowy lakier)
        </div>

        {/* Vertical Separation Handle Slider divider line */}
        <div 
          className="absolute inset-y-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20 cursor-ew-resize pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Circular Button Handle wrapper */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#f77f00] text-white flex items-center justify-center shadow-lg border-2 border-white pointer-events-auto">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
