import { useEffect, useState, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import {
  XIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ZoomInIcon,
  ZoomOutIcon,
  RotateCcwIcon,
} from "./Icons";

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const ZOOM_STEP = 0.25;

export default function LightboxModal({
  isOpen,
  onClose,
  images,
  src,
  initialIndex = 0,
  title,
  maxWidth = "max-w-6xl",
}) {
  const imageList = Array.isArray(images) && images.length > 0 ? images : src ? [src] : [];
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const viewerRef = useRef(null);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const panStartRef = useRef({ x: 0, y: 0 });
  const didDragRef = useRef(false);

  const resetZoom = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const zoomIn = useCallback(() => {
    setZoom((prev) => Math.min(MAX_ZOOM, Number((prev + ZOOM_STEP).toFixed(2))));
  }, []);

  const zoomOut = useCallback(() => {
    setZoom((prev) => {
      const next = Math.max(MIN_ZOOM, Number((prev - ZOOM_STEP).toFixed(2)));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  }, []);

  // Sync currentIndex and reset zoom when modal opens
  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(Math.max(0, Math.min(initialIndex, imageList.length - 1)));
      resetZoom();
    }
  }, [isOpen, initialIndex, imageList.length, resetZoom]);

  // Reset zoom/pan when changing slides
  useEffect(() => {
    resetZoom();
  }, [currentIndex, resetZoom]);

  const hasMultiple = imageList.length > 1;

  const handlePrev = useCallback(
    (e) => {
      e?.stopPropagation();
      setCurrentIndex((prev) => (prev === 0 ? imageList.length - 1 : prev - 1));
    },
    [imageList.length]
  );

  const handleNext = useCallback(
    (e) => {
      e?.stopPropagation();
      setCurrentIndex((prev) => (prev === imageList.length - 1 ? 0 : prev + 1));
    },
    [imageList.length]
  );

  // Body scroll lock & keyboard shortcuts
  useEffect(() => {
    if (!isOpen) return;

    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        if (hasMultiple) handlePrev();
      } else if (e.key === "ArrowRight") {
        if (hasMultiple) handleNext();
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        zoomIn();
      } else if (e.key === "-") {
        e.preventDefault();
        zoomOut();
      } else if (e.key === "0") {
        e.preventDefault();
        resetZoom();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, hasMultiple, handlePrev, handleNext, zoomIn, zoomOut, resetZoom]);

  // Mouse wheel zoom (non-passive so preventDefault works cleanly)
  useEffect(() => {
    const el = viewerRef.current;
    if (!isOpen || !el) return;

    const handleWheel = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const delta = e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP;
      setZoom((prev) => {
        const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number((prev + delta).toFixed(2))));
        if (next === 1) setPan({ x: 0, y: 0 });
        return next;
      });
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [isOpen]);

  // Pointer drag-to-pan handlers when zoomed in
  const handlePointerDown = (e) => {
    if (e.button !== 0) return;
    didDragRef.current = false;
    if (zoom <= 1) return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    panStartRef.current = { ...pan };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      didDragRef.current = true;
    }
    setPan({
      x: panStartRef.current.x + dx,
      y: panStartRef.current.y + dy,
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleImageClick = (e) => {
    e.stopPropagation();
    if (didDragRef.current) return;
    if (zoom === 1) {
      setZoom(2);
    } else {
      resetZoom();
    }
  };

  if (!isOpen || typeof document === "undefined" || imageList.length === 0) return null;

  const currentImage = imageList[currentIndex] || imageList[0];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title || "Image Preview"}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className={`relative ${maxWidth} w-full bg-slate-900 p-4 sm:p-5 rounded-2xl shadow-2xl border border-slate-800 flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Title & Zoom Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800 mb-3">
          <div className="flex items-center gap-2.5 min-w-0 pr-2">
            <h4 className="text-sm sm:text-base font-semibold text-white truncate max-w-[200px] sm:max-w-md lg:max-w-xl">
              {title}
            </h4>
            {hasMultiple && (
              <span className="shrink-0 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                {currentIndex + 1} / {imageList.length}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {/* Zoom Controls */}
            <div className="flex items-center gap-1 bg-slate-800/80 border border-slate-700/70 rounded-lg p-1">
              <button
                type="button"
                onClick={zoomOut}
                disabled={zoom <= MIN_ZOOM}
                aria-label="Zoom out"
                title="Zoom out (-)"
                className="p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-slate-700/80 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ZoomOutIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={resetZoom}
                title="Reset zoom (0)"
                className="px-2 py-0.5 text-xs font-semibold text-slate-200 hover:text-white tabular-nums min-w-[3.25rem] text-center cursor-pointer"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                onClick={zoomIn}
                disabled={zoom >= MAX_ZOOM}
                aria-label="Zoom in"
                title="Zoom in (+)"
                className="p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-slate-700/80 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ZoomInIcon className="w-4 h-4" />
              </button>
              {zoom > 1 && (
                <button
                  type="button"
                  onClick={resetZoom}
                  aria-label="Reset zoom"
                  title="Reset zoom"
                  className="p-1.5 rounded-md text-cyan-400 hover:text-cyan-300 hover:bg-slate-700/80 transition-colors cursor-pointer"
                >
                  <RotateCcwIcon className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close image preview"
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer ml-1"
            >
              <XIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Image View Area with Mouse Wheel Zoom, Drag-to-Pan & Carousel Navigation */}
        <div
          ref={viewerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`relative flex justify-center items-center overflow-hidden h-[75vh] sm:h-[80vh] p-2 bg-slate-950/60 rounded-xl select-none touch-none ${
            zoom > 1 ? (isDragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in"
          }`}
        >
          <img
            key={currentImage}
            src={currentImage}
            alt={`${title} - view ${currentIndex + 1}`}
            onClick={handleImageClick}
            draggable={false}
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
              transition: isDragging ? "none" : "transform 180ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
            className="w-auto h-auto max-h-[75vh] max-w-full object-contain rounded-lg shadow-lg select-none will-change-transform"
          />

          {/* Subtle Hint */}
          <span className="absolute top-3 left-3 text-[11px] font-medium px-2.5 py-1 rounded-full bg-black/55 text-slate-300 backdrop-blur-sm border border-white/10 pointer-events-none">
            {zoom > 1 ? "Drag to pan · Scroll to zoom · Click to reset" : "Scroll or click image to zoom"}
          </span>

          {/* Previous / Next Slide Controls */}
          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                onPointerDown={(e) => e.stopPropagation()}
                aria-label="Previous image (Left Arrow)"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-black/70 hover:bg-black/95 text-white backdrop-blur-md border border-white/10 shadow-xl transition-all duration-150 hover:scale-110 active:scale-95 cursor-pointer z-10"
              >
                <ChevronLeftIcon className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                onPointerDown={(e) => e.stopPropagation()}
                aria-label="Next image (Right Arrow)"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-black/70 hover:bg-black/95 text-white backdrop-blur-md border border-white/10 shadow-xl transition-all duration-150 hover:scale-110 active:scale-95 cursor-pointer z-10"
              >
                <ChevronRightIcon className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

              {/* Bottom Carousel Dots */}
              <div
                onPointerDown={(e) => e.stopPropagation()}
                className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 z-10"
              >
                {imageList.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentIndex(i);
                    }}
                    className={`transition-all duration-200 cursor-pointer rounded-full ${
                      currentIndex === i
                        ? "bg-cyan-400 w-5 h-2"
                        : "bg-white/40 hover:bg-white/80 w-2 h-2"
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
