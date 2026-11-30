"use client";

import { useState } from "react";
import { Maximize2 } from "lucide-react";
import ImageModal from "./ImageModal";

interface ZoomableImageProps {
  src: string;
  alt: string;
  subtitle?: string;
  aspectClass?: string;
  objectPosition?: string;
  fit?: "cover" | "contain";
}

export default function ZoomableImage({
  src,
  alt,
  subtitle,
  aspectClass = "aspect-[4/3]",
  objectPosition = "object-center",
  fit = "cover",
}: ZoomableImageProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`group relative flex w-full items-center justify-center overflow-hidden rounded-xl border border-[#E3E0D7] bg-[#F7F6F2] text-left transition-all duration-300 hover:border-[#B8B2A4] hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-[#17191C] ${aspectClass}`}
      >
        <img
          src={src}
          alt={alt}
          className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${objectPosition} ${
            fit === "contain" ? "object-contain p-2" : "object-cover"
          }`}
        />
        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#17191C]/85 px-3 py-1 text-[11px] font-medium text-[#F7F6F2] shadow-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:bg-[#17191C]">
          <Maximize2 className="h-3 w-3" />
          View
        </span>
      </button>

      <ImageModal
        src={open ? src : null}
        title={alt}
        subtitle={subtitle}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
