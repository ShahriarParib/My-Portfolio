"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { TRAVEL_PLACES, type TravelPlace } from "@/data/portfolio";

const REGIONS: Array<"All" | TravelPlace["region"]> = [
  "All",
  "Hills & Trails",
  "Sylhet",
  "Beaches & Chattogram",
];

interface TravelCardProps {
  place: TravelPlace;
  onOpenLightbox: (place: TravelPlace, index: number) => void;
}

function TravelCard({ place, onOpenLightbox }: TravelCardProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const startXRef = useRef<number | null>(null);
  const didSwipeRef = useRef(false);

  const count = place.images.length;
  const hasMultiple = count > 1;

  const goPrev = () => {
    setActiveIdx((i) => (i - 1 + count) % count);
  };

  const goNext = () => {
    setActiveIdx((i) => (i + 1) % count);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    startXRef.current = e.clientX;
    didSwipeRef.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!hasMultiple || startXRef.current === null) return;
    const diff = e.clientX - startXRef.current;
    startXRef.current = null;
    if (Math.abs(diff) > 35) {
      didSwipeRef.current = true;
      if (diff < 0) goNext();
      else goPrev();
    }
  };

  return (
    <article className="card-lift flex h-full flex-col justify-between rounded-2xl border border-[#E3E0D7] bg-[#FFFFFF] p-4">
      <div>
        {/* Swipeable Main Picture */}
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            startXRef.current = null;
          }}
          className="group relative aspect-[4/3] w-full select-none overflow-hidden rounded-xl border border-[#E3E0D7] bg-[#EFECE6] touch-pan-y"
        >
          <button
            type="button"
            onClick={() => {
              if (didSwipeRef.current) {
                didSwipeRef.current = false;
                return;
              }
              onOpenLightbox(place, activeIdx);
            }}
            aria-label={`Open ${place.name} photo ${activeIdx + 1}`}
            className="block h-full w-full focus:outline-none"
          >
            <img
              src={place.images[activeIdx]}
              alt={`${place.name} ${activeIdx + 1}`}
              draggable={false}
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.03]"
            />
          </button>

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label={`Previous ${place.name} photo`}
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-[#17191C]/70 p-1.5 text-[#F7F6F2] opacity-85 backdrop-blur-xs transition-all hover:bg-[#17191C] sm:opacity-0 sm:group-hover:opacity-100"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                aria-label={`Next ${place.name} photo`}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-[#17191C]/70 p-1.5 text-[#F7F6F2] opacity-85 backdrop-blur-xs transition-all hover:bg-[#17191C] sm:opacity-0 sm:group-hover:opacity-100"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              {/* Dot indicators */}
              <div className="pointer-events-none absolute bottom-2.5 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-[#17191C]/50 px-2 py-1 backdrop-blur-xs">
                {place.images.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeIdx ? "w-4 bg-[#FFFFFF]" : "w-1.5 bg-[#FFFFFF]/55"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Title & Location */}
        <div className="mt-3.5">
          <h2 className="text-base font-semibold text-[#17191C]">{place.name}</h2>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-[#5E646E]">
            <MapPin className="h-3 w-3 text-[#9A6E2F]" />
            {place.location}
          </p>
        </div>
      </div>

      {/* Tap Thumbnail -> Switches Main Picture */}
      {hasMultiple && (
        <div className="mt-3.5 grid grid-cols-4 gap-2 border-t border-[#EFECE6] pt-3">
          {place.images.map((src, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={src}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`Show ${place.name} photo ${idx + 1} in main view`}
                aria-pressed={isSelected}
                className={`group overflow-hidden rounded-lg border-2 bg-[#F7F6F2] aspect-[4/3] transition-colors ${
                  isSelected
                    ? "border-[#17191C] ring-1 ring-[#17191C]"
                    : "border-[#E3E0D7] opacity-75 hover:border-[#9A9486] hover:opacity-100"
                }`}
              >
                <img
                  src={src}
                  alt={`${place.name} ${idx + 1}`}
                  className="h-full w-full object-cover object-top"
                />
              </button>
            );
          })}
        </div>
      )}
    </article>
  );
}

export default function TravelGallery() {
  const [mounted, setMounted] = useState(false);
  const [region, setRegion] = useState<(typeof REGIONS)[number]>("All");
  const [activePlace, setActivePlace] = useState<TravelPlace | null>(null);
  const [photoIdx, setPhotoIdx] = useState(0);
  const modalStartXRef = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filtered =
    region === "All"
      ? TRAVEL_PLACES
      : TRAVEL_PLACES.filter((p) => p.region === region);

  const openGallery = (place: TravelPlace, index = 0) => {
    setActivePlace(place);
    setPhotoIdx(index);
  };

  const closeGallery = useCallback(() => {
    setActivePlace(null);
  }, []);

  const prevPhoto = useCallback(() => {
    if (!activePlace) return;
    setPhotoIdx((i) => (i - 1 + activePlace.images.length) % activePlace.images.length);
  }, [activePlace]);

  const nextPhoto = useCallback(() => {
    if (!activePlace) return;
    setPhotoIdx((i) => (i + 1) % activePlace.images.length);
  }, [activePlace]);

  useEffect(() => {
    if (!activePlace) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeGallery();
      if (e.key === "ArrowLeft") prevPhoto();
      if (e.key === "ArrowRight") nextPhoto();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activePlace, closeGallery, prevPhoto, nextPhoto]);

  return (
    <div>
      {/* Region Filter */}
      <div className="flex flex-wrap gap-2 border-b border-[#E3E0D7] pb-5">
        {REGIONS.map((item) => {
          const active = region === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setRegion(item)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                active
                  ? "bg-[#17191C] text-[#F7F6F2]"
                  : "border border-[#DCD8CE] bg-[#FFFFFF] text-[#464B54] hover:border-[#17191C] hover:text-[#17191C]"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {/* Places Grid */}
      <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((place) => (
          <TravelCard
            key={place.slug}
            place={place}
            onOpenLightbox={openGallery}
          />
        ))}
      </div>

      {/* Multi-Photo Lightbox Modal rendered cleanly at document.body */}
      {mounted &&
        activePlace &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex h-[100dvh] w-screen items-center justify-center bg-[#111315]/90 p-3 sm:p-4 backdrop-blur-sm"
            onClick={closeGallery}
            role="dialog"
            aria-modal="true"
            aria-label={activePlace.name}
          >
            <div
              className="relative flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#343942] bg-[#17191C] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex shrink-0 items-center justify-between border-b border-[#2C3038] px-4 py-3 sm:px-5 sm:py-3.5">
                <div className="min-w-0 pr-4">
                  <h3 className="truncate text-sm font-semibold text-[#F7F6F2] sm:text-base">
                    {activePlace.name}
                  </h3>
                  <p className="truncate text-xs text-[#A5ABB5]">
                    {activePlace.location}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeGallery}
                  aria-label="Close gallery"
                  className="shrink-0 rounded-lg border border-[#343942] bg-[#22262C] p-1.5 text-[#E5E3DC] transition-colors hover:bg-[#F7F6F2] hover:text-[#17191C]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Image Viewer */}
              <div
                onPointerDown={(e) => {
                  modalStartXRef.current = e.clientX;
                }}
                onPointerUp={(e) => {
                  if (modalStartXRef.current === null || activePlace.images.length <= 1)
                    return;
                  const diff = e.clientX - modalStartXRef.current;
                  modalStartXRef.current = null;
                  if (Math.abs(diff) > 40) {
                    if (diff < 0) nextPhoto();
                    else prevPhoto();
                  }
                }}
                className="relative flex flex-1 select-none items-center justify-center overflow-hidden bg-[#0F1113] p-3 sm:p-4 touch-pan-y"
              >
                <img
                  src={activePlace.images[photoIdx]}
                  alt={`${activePlace.name} ${photoIdx + 1}`}
                  draggable={false}
                  className="max-h-[62dvh] w-auto max-w-full rounded-lg object-contain"
                />

                {activePlace.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevPhoto}
                      aria-label="Previous photo"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 rounded-full border border-[#343942] bg-[#17191C]/85 p-2 text-[#F7F6F2] transition-colors hover:bg-[#F7F6F2] hover:text-[#17191C]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={nextPhoto}
                      aria-label="Next photo"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full border border-[#343942] bg-[#17191C]/85 p-2 text-[#F7F6F2] transition-colors hover:bg-[#F7F6F2] hover:text-[#17191C]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Modal Thumbnails */}
              {activePlace.images.length > 1 && (
                <div className="flex shrink-0 justify-center gap-2 overflow-x-auto border-t border-[#2C3038] bg-[#17191C] px-4 py-2.5 sm:py-3">
                  {activePlace.images.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setPhotoIdx(idx)}
                      className={`h-11 w-14 shrink-0 overflow-hidden rounded-lg border-2 transition-all sm:h-12 sm:w-16 ${
                        idx === photoIdx
                          ? "border-[#F7F6F2] opacity-100"
                          : "border-transparent opacity-50 hover:opacity-85"
                      }`}
                    >
                      <img
                        src={src}
                        alt={`${activePlace.name} thumbnail ${idx + 1}`}
                        className="h-full w-full object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
