import { useState, useRef, useEffect, MouseEvent, TouchEvent } from "react";
import { MoveHorizontal, Sparkles } from "lucide-react";
import { BeforeAfterPair } from "../types";

interface Props {
  pair: BeforeAfterPair;
}

export default function BeforeAfterSlider({ pair }: Props) {
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage (0 - 100)
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchend", handleMouseUp);

    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, []);

  return (
    <div className="flex flex-col items-center bg-white rounded-[32px] p-6 shadow-sm border border-[#F1EFE9] hover:border-[#D4AF37]/50 transition-all duration-300">
      <div className="mb-4 text-center">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FFF0F3] text-[#E11D48] tracking-widest uppercase mb-1">
          <Sparkles className="w-3.5 h-3.5 text-[#E11D48]" /> Real Patient Work
        </span>
        <h4 className="font-serif text-xl font-bold text-[#1A1A1A]">{pair.label}</h4>
        <p className="text-[#78716C] text-sm mt-1">{pair.description}</p>
      </div>

      {/* The slider viewport */}
      <div
        id={`before-after-slider-${pair.id}`}
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        onMouseDown={() => setIsDragging(true)}
        onTouchStart={() => setIsDragging(true)}
        className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden select-none cursor-ew-resize border border-[#F1EFE9]"
      >
        {/* Before Image (underneath, full width) */}
        <img
          src={pair.beforeUrl}
          alt="Before"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 bg-[#1A1A1A]/90 backdrop-blur-xs text-white text-xs font-bold px-3 py-1 rounded-full border border-white/20 uppercase tracking-wider z-10">
          BEFORE
        </div>

        {/* After Image (clipped on top using width percentage) */}
        <div
          className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={pair.afterUrl}
            alt="After"
            className="absolute inset-y-0 left-0 w-full h-full object-cover max-w-none"
            style={{ width: containerRef.current?.offsetWidth || "100%" }}
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute top-4 right-4 bg-[#D4AF37]/90 backdrop-blur-xs text-white text-xs font-bold px-3 py-1 rounded-full border border-[#D4AF37]/40 uppercase tracking-wider z-10">
          AFTER
        </div>

        {/* Golden Slider Divider Bar */}
        <div
          className="absolute inset-y-0 w-1 bg-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.8)]"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Centered Grab Handle */}
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#D4AF37] hover:bg-[#c29d2b] text-white flex items-center justify-center shadow-md border-2 border-white transition-colors cursor-ew-resize">
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-6 text-xs text-[#78716C]">
        <span className="flex items-center gap-1.5 font-medium">
          <span className="w-2.5 h-2.5 rounded-full bg-[#A8A29E] inline-block"></span>
          Drag handle left/right to compare
        </span>
      </div>
    </div>
  );
}
