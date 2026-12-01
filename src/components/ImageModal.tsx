"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

interface ImageModalProps {
  src: string | null;
  title: string;
  subtitle?: string;
  onClose: () => void;
}

export default function ImageModal({ src, title, subtitle, onClose }: ImageModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!src) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [src, onClose]);

  if (!mounted || !src) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex h-[100dvh] w-screen items-center justify-center bg-[#111315]/85 p-3 sm:p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="relative flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#343942] bg-[#17191C] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-[#2C3038] px-4 py-3 sm:px-5 sm:py-3.5">
          <div className="min-w-0 pr-4">
            <h3 className="truncate text-sm font-semibold text-[#F7F6F2] sm:text-base">
              {title}
            </h3>
            {subtitle && (
              <p className="mt-0.5 truncate text-xs text-[#A5ABB5]">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="shrink-0 rounded-lg border border-[#343942] bg-[#22262C] p-1.5 text-[#E5E3DC] transition-colors hover:bg-[#F7F6F2] hover:text-[#17191C]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center overflow-hidden bg-[#0F1113] p-3 sm:p-5">
          <img
            src={src}
            alt={title}
            className="max-h-[72dvh] w-auto max-w-full rounded-lg object-contain"
          />
        </div>
      </div>
    </div>,
    document.body
  );
}
