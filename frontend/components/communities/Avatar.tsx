"use client";

import { useState } from "react";

const SIZES = {
  md: "h-11 w-11 text-base",
  xl: "h-28 w-28 text-4xl",
} as const;

export function Avatar({
  url,
  name,
  size = "md",
}: {
  url: string | null | undefined;
  name: string;
  size?: keyof typeof SIZES;
}) {
  // A broken image URL falls back to the initial letter.
  const [failed, setFailed] = useState(false);
  const sizeClass = SIZES[size];

  if (url && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={url}
        alt=""
        onError={() => setFailed(true)}
        className={`${sizeClass} shrink-0 rounded-full object-cover`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} flex shrink-0 items-center justify-center rounded-full bg-[var(--accent)] font-semibold text-[var(--accent-fg)]`}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
}