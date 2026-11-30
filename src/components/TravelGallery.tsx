"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, MapPin, Images, X } from "lucide-react";
import { TRAVEL_PLACES, type TravelPlace } from "@/data/portfolio";

const REGIONS: Array<"All" | TravelPlace["region"]> = [
  "All",
  "Hills & Trails",
  "Sylhet",
  "Beaches & Chattogram",
];

export default function TravelGallery() {
  const [region, setRegion] = useState<(typeof REGIONS)[number]>("All");
  const [activePlace, setActivePlace] = useState<TravelPlace | null>(null);
  const [photoIdx, setPhotoIdx] = useState(0);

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
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeGallery();
      if (e.key === "ArrowLeft") prevPhoto();
      if (e.key === "ArrowRight") nextPhoto();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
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
                  : "border border-[#DCD8CE] bg-[#FFFFFF] text-[#464B54] hover:-translate-y-0.5 hover:border-[#17191C] hover:text-[#17191C]"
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
          <article
            key={place.slug}
            className="card-lift flex h-full flex-col justify-between rounded-2xl border border-[#E3E0D7] bg-[#FFFFFF] p-4"
          >
            <div>
              {/* Main Cover */}
              <button
                type="button"
                onClick={() => openGallery(place, 0)}
                className="group relative block w-full overflow-hidden rounded-xl border border-[#E3E0D7] bg-[#EFECE6] aspect-[4/3] focus:outline-none focus:ring-2 focus:ring-[#17191C]"
              >
                <img
                  src={place.cover}
                  alt={place.name}
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#17191C]/85 px-2.5 py-1 font-mono-code text-[11px] font-medium text-[#F7F6F2] backdrop-blur-xs">
                  <Images className="h-3 w-3" />
                  {place.images.length}
                </span>
              </button>

              {/* Title & Location */}
              <div className="mt-3.5 flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-base font-semibold text-[#17191C]">
                    {place.name}
                  </h2>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-[#5E646E]">
                    <MapPin className="h-3 w-3 text-[#9A6E2F]" />
                    {place.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Thumbnail Strip */}
            {place.images.length > 1 && (
              <div className="mt-3.5 grid grid-cols-4 gap-2 border-t border-[#EFECE6] pt-3">
                {place.images.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => openGallery(place, idx)}
                    aria-label={`${place.name} photo ${idx + 1}`}
                    className="group overflow-hidden rounded-lg border border-[#E3E0D7] bg-[#F7F6F2] aspect-[4/3] transition-all hover:border-[#17191C]"
                  >
                    <img
                      src={src}
                      alt={`${place.name} ${idx + 1}`}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Multi-Photo Lightbox Modal */}
      {activePlace && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111315]/90 p-4 backdrop-blur-sm"
          onClick={closeGallery}
          role="dialog"
          aria-modal="true"
          aria-label={activePlace.name}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#343942] bg-[#17191C] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#2C3038] px-5 py-3.5">
              <div>
                <h3 className="text-base font-semibold text-[#F7F6F2]">
                  {activePlace.name}
                </h3>
                <p className="text-xs text-[#A5ABB5]">
                  {activePlace.location} · Photo {photoIdx + 1} of{" "}
                  {activePlace.images.length}
                </p>
              </div>
              <button
                type="button"
                onClick={closeGallery}
                aria-label="Close gallery"
                className="rounded-lg border border-[#343942] bg-[#22262C] p-1.5 text-[#E5E3DC] transition-colors hover:bg-[#F7F6F2] hover:text-[#17191C]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image Viewer */}
            <div className="relative flex h-[68vh] items-center justify-center bg-[#0F1113] p-4">
              <img
                src={activePlace.images[photoIdx]}
                alt={`${activePlace.name} ${photoIdx + 1}`}
                className="max-h-full max-w-full rounded-lg object-contain"
              />

              {activePlace.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevPhoto}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-[#343942] bg-[#17191C]/85 p-2 text-[#F7F6F2] transition-colors hover:bg-[#F7F6F2] hover:text-[#17191C]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextPhoto}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-[#343942] bg-[#17191C]/85 p-2 text-[#F7F6F2] transition-colors hover:bg-[#F7F6F2] hover:text-[#17191C]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Modal Thumbnails */}
            {activePlace.images.length > 1 && (
              <div className="flex justify-center gap-2 border-t border-[#2C3038] bg-[#17191C] px-4 py-3">
                {activePlace.images.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setPhotoIdx(idx)}
                    className={`h-12 w-16 overflow-hidden rounded-lg border-2 transition-all ${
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
        </div>
      )}
    </div>
  );
}
