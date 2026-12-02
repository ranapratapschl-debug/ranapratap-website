"use client";

/**
 * SafeImage — Next.js Image with graceful onError fallback.
 * Use this wherever you need onError in a Server Component page.
 */

import Image from "next/image";

interface SafeImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  loading?: "lazy" | "eager";
  fallbackEmoji?: string;
  fallbackBg?: string;
}

export default function SafeImage({
  src,
  alt,
  fill,
  width,
  height,
  className,
  priority,
  loading,
  fallbackEmoji = "🏫",
  fallbackBg = "linear-gradient(135deg, #315C46, #142B4A)",
}: SafeImageProps) {
  const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const el = e.currentTarget;
    el.style.display = "none";
    const parent = el.parentElement;
    if (parent) {
      parent.style.background = fallbackBg;
      // Only inject fallback if not already done
      if (!parent.querySelector(".safe-img-fallback")) {
        const fb = document.createElement("div");
        fb.className =
          "safe-img-fallback w-full h-full flex items-center justify-center";
        fb.innerHTML = `<span style="font-size:40px">${fallbackEmoji}</span>`;
        parent.appendChild(fb);
      }
    }
  };

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className={className}
        priority={priority}
        loading={loading}
        onError={handleError}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? 400}
      height={height ?? 300}
      className={className}
      priority={priority}
      loading={loading}
      onError={handleError}
    />
  );
}
