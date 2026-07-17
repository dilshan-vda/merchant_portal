import { useState } from "react";
import { HiMapPin, HiMinus, HiPlus } from "react-icons/hi2";

export function MapPlaceholder() {
  const [zoom, setZoom] = useState(1);

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/60 bg-white/50 shadow-inner shadow-slate-900/5 backdrop-blur-sm">
      <div
        className="relative h-52 transition-transform duration-300 ease-out sm:h-56"
        style={{ transform: `scale(${1 + zoom * 0.05})` }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(79, 17, 255, 0.04) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(79, 17, 255, 0.04) 1px, transparent 1px),
              radial-gradient(circle at 30% 40%, rgba(79, 17, 255, 0.08) 0%, transparent 50%),
              radial-gradient(circle at 70% 60%, rgba(13, 148, 136, 0.06) 0%, transparent 45%),
              linear-gradient(135deg, rgba(245, 243, 255, 0.9) 0%, rgba(240, 253, 250, 0.8) 100%)
            `,
            backgroundSize: "40px 40px, 40px 40px, auto, auto, auto",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-white/80 shadow-md shadow-brand-500/15 backdrop-blur-sm">
              <HiMapPin className="size-7 text-brand-500" />
            </div>
            <span className="mt-2 size-3 rounded-full bg-brand-500/25 blur-sm" />
          </div>
        </div>
      </div>

      <div className="absolute right-3 bottom-3 flex flex-col overflow-hidden rounded-lg border border-white/70 bg-white/80 shadow-sm backdrop-blur-md">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(z + 1, 4))}
          className="flex size-8 items-center justify-center text-slate-600 transition-colors hover:bg-brand-50/80"
          aria-label="Zoom in"
        >
          <HiPlus className="size-4" />
        </button>
        <div className="h-px bg-slate-200/80" />
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(z - 1, 0))}
          className="flex size-8 items-center justify-center text-slate-600 transition-colors hover:bg-brand-50/80"
          aria-label="Zoom out"
        >
          <HiMinus className="size-4" />
        </button>
      </div>
    </div>
  );
}
