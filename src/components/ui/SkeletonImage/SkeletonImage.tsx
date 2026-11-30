"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

export default function SkeletonImage({
  className = "",
  priority,
  onLoad,
  ...props
}: ImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <Image
      {...props}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      className={`${className} ${loaded ? "" : "skeleton"}`}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
    />
  );
}