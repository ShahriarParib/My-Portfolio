"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

interface ImageModalProps {
  src: string | null;
  title: string;
  subtitle?: string;
  onClose: () => void;
}

export default function ImageModal({ src, title, subtitle, onClose }: ImageModalProps) {
  useEffect(() => {
    if (!src) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [src, onClose]);

  if (!src) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111315]/85 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-[#343942] bg-[#17191C] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#2C3038] px-5 py-3.5">
          <div className="pr-4">
            <h3 className="text-sm font-semibold text-[#F7F6F2] sm:text-base">{title}</h3>
            {subtitle && (
              <p className="mt-0.5 text-xs text-[#A5ABB5]">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="rounded-lg border border-[#343942] bg-[#22262C] p-1.5 text-[#E5E3DC] transition-colors hover:bg-[#F7F6F2] hover:text-[#17191C]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex max-h-[75vh] items-center justify-center bg-[#0F1113] p-3 sm:p-6">
          <img
            src={src}
            alt={title}
            className="max-h-[68vh] w-auto rounded-lg object-contain"
          />
        </div>
      </div>
    </div>
  );
}
