"use client";

import Image from "next/image";
import { useState } from "react";

type MockupImageProps = {
  src: string;
  srcCandidates?: string[];
  alt: string;
  containerClassName: string;
  imageClassName?: string;
  fallbackLabel?: string;
  priority?: boolean;
  sizes?: string;
};

export default function MockupImage({
  src,
  srcCandidates = [],
  alt,
  containerClassName,
  imageClassName = "",
  fallbackLabel = "Image coming soon",
  priority = false,
  sizes = "100vw",
}: MockupImageProps) {
  const sources = [src, ...srcCandidates];
  const [sourceIndex, setSourceIndex] = useState(0);
  const hasError = sourceIndex >= sources.length;
  const currentSrc = hasError ? src : sources[sourceIndex];

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-emerald-200 via-emerald-100 to-slate-200 ${containerClassName}`}
    >
      {!hasError ? (
        <Image
          fill
          src={currentSrc}
          alt={alt}
          sizes={sizes}
          priority={priority}
          className={`object-cover ${imageClassName}`}
          onError={() => setSourceIndex((index) => index + 1)}
        />
      ) : null}

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.38),transparent_45%)]" />

      {hasError ? (
        <div className="absolute inset-0 flex items-end p-4">
          <p className="rounded-lg bg-white/90 px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm">
            {fallbackLabel}
          </p>
        </div>
      ) : null}
    </div>
  );
}
