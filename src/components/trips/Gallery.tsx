"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "@/components/ui/Icons";

interface GalleryProps {
  images: string[];
  title: string;
}

function ZoomIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.35-4.35M11 8v6M8 11h6" />
    </svg>
  );
}

export function Gallery({ images, title }: GalleryProps) {
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState<{ x: number; y: number }>({ x: 50, y: 50 });

  const safeIndex = images.length > 0 ? index % images.length : 0;

  const resetZoom = () => {
    setZoomed(false);
    setOrigin({ x: 50, y: 50 });
  };

  const prev = () => {
    resetZoom();
    setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  };

  const next = () => {
    resetZoom();
    setIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  const openLightbox = () => {
    resetZoom();
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    resetZoom();
    setLightboxOpen(false);
  };

  const getRelativeOrigin = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    return { x, y };
  };

  const handleImageClick = (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    if (zoomed) {
      resetZoom();
    } else {
      setOrigin(getRelativeOrigin(e));
      setZoomed(true);
    }
  };

  const handleImageMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!zoomed) return;
    setOrigin(getRelativeOrigin(e));
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setZoomed(false);
        setOrigin({ x: 50, y: 50 });
        setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
      } else if (e.key === "ArrowRight") {
        setZoomed(false);
        setOrigin({ x: 50, y: 50 });
        setIndex((i) => (i === images.length - 1 ? 0 : i + 1));
      } else if (e.key === "Escape" && lightboxOpen) {
        e.stopPropagation();
        setZoomed(false);
        setOrigin({ x: 50, y: 50 });
        setLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [images.length, lightboxOpen]);

  if (images.length === 0) return null;

  return (
    <div className="space-y-3 select-none">
      {/* Main image stage: all images share the same direct URL so switching is instant */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-ocean-950 sm:aspect-[16/9]">
        {images.map((src, i) => (
          <img
            key={`${src}-${i}`}
            src={src}
            alt={`${title} — photo ${i + 1} of ${images.length}`}
            loading="eager"
            decoding="sync"
            draggable={false}
            aria-hidden={i !== safeIndex}
            className={`pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center ${
              i === safeIndex ? "z-[1] opacity-100" : "z-0 opacity-0"
            }`}
          />
        ))}

        {/* Clickable transparent overlay to open Zoom Lightbox */}
        <button
          type="button"
          onClick={openLightbox}
          aria-label={`Zoom ${title} photo ${safeIndex + 1}`}
          className="absolute inset-0 z-10 cursor-zoom-in bg-transparent focus:outline-none"
        />

        {/* Zoom button badge */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            openLightbox();
          }}
          aria-label="Open zoomed photo viewer"
          className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-ink-900/80 px-3 py-1.5 text-xs font-semibold leading-none text-white shadow-sm backdrop-blur-xs transition hover:bg-ink-900"
        >
          <ZoomIcon className="h-3.5 w-3.5" />
          <span>Zoom</span>
        </button>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous photo"
              className="absolute top-1/2 left-3 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-ink-900 shadow-md transition hover:bg-white active:scale-95"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next photo"
              className={`absolute top-1/2 right-3 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full shadow-md transition active:scale-95 ${
                safeIndex < images.length - 1
                  ? "bg-brand-500 text-white hover:bg-brand-600"
                  : "bg-white/95 text-ink-900 hover:bg-white"
              }`}
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
            <span className="pointer-events-none absolute right-3 bottom-3 z-20 rounded-full bg-ink-900/80 px-3 py-1 text-xs font-semibold leading-none text-white backdrop-blur-xs">
              {safeIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {/* Thumbnails (same cached URLs) */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {images.map((src, i) => (
            <button
              key={`thumb-${src}-${i}`}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`View photo ${i + 1}`}
              aria-current={i === safeIndex ? "true" : undefined}
              className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border-2 bg-ocean-950 transition ${
                i === safeIndex
                  ? "border-brand-500 opacity-100 ring-2 ring-brand-500/30"
                  : "border-transparent opacity-65 hover:opacity-100"
              }`}
            >
              <img
                src={src}
                alt={`${title} thumbnail ${i + 1}`}
                loading="eager"
                decoding="async"
                draggable={false}
                className="pointer-events-none h-full w-full select-none object-cover object-center"
              />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Zoom Lightbox: click any point to zoom right there, move mouse to pan */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[70] flex select-none items-center justify-center bg-black/92 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={`Zoomed view of ${title}`}
          >
            {/* Top controls */}
            <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (zoomed) {
                    resetZoom();
                  } else {
                    setOrigin({ x: 50, y: 50 });
                    setZoomed(true);
                  }
                }}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white/15 px-4 text-xs font-semibold leading-none text-white backdrop-blur-xs transition hover:bg-white/25"
              >
                <ZoomIcon className="h-4 w-4" />
                <span>{zoomed ? "Reset Zoom" : "Zoom In"}</span>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  closeLightbox();
                }}
                aria-label="Close zoomed viewer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition hover:bg-white/25"
              >
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prev();
                  }}
                  aria-label="Previous photo"
                  className="absolute top-1/2 left-4 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-xs transition hover:bg-white/25"
                >
                  <ChevronLeftIcon className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    next();
                  }}
                  aria-label="Next photo"
                  className={`absolute top-1/2 right-4 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full shadow-lg transition ${
                    safeIndex < images.length - 1
                      ? "bg-brand-500 text-white hover:bg-brand-600"
                      : "bg-white/15 text-white backdrop-blur-xs hover:bg-white/25"
                  }`}
                >
                  <ChevronRightIcon className="h-6 w-6" />
                </button>
              </>
            )}

            <div className="relative flex h-[82vh] w-[92vw] max-w-6xl items-center justify-center overflow-hidden rounded-xl">
              <img
                src={images[safeIndex]}
                alt={`${title} — zoomed photo ${safeIndex + 1}`}
                loading="eager"
                decoding="sync"
                draggable={false}
                onClick={handleImageClick}
                onMouseMove={handleImageMouseMove}
                className={`max-h-full max-w-full select-none object-contain transition-transform duration-150 ease-out ${
                  zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                }`}
                style={{
                  transformOrigin: `${origin.x}% ${origin.y}%`,
                  transform: zoomed ? "scale(2.2)" : "scale(1)",
                }}
              />
            </div>

            <span className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold leading-none text-white backdrop-blur-xs">
              {safeIndex + 1} / {images.length} ·{" "}
              {zoomed ? "Move mouse to pan · Click to reset" : "Click anywhere on photo to zoom"}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
