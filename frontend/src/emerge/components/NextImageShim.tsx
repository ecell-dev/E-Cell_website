import React, { useState } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

interface NextImageShimProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fill?: boolean;
  priority?: boolean;
  unoptimized?: boolean;
  quality?: number;
  sizes?: string;
  width?: number | string;
  height?: number | string;
}

/**
 * Lightweight Vite-compatible replacement for next/image used by EMERGE components.
 */
export default function NextImageShim({
  src,
  alt,
  fill,
  priority: _priority,
  unoptimized: _unoptimized,
  quality: _quality,
  sizes: _sizes,
  className,
  style,
  width,
  height,
  ...rest
}: NextImageShimProps) {
  const [errored, setErrored] = useState(false);

  if (errored) return null;

  const fillStyle: React.CSSProperties | undefined = fill
    ? {
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        ...style,
      }
    : style;

  return (
    <img
      src={src}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      className={cn(fill ? 'object-cover' : '', className)}
      style={fillStyle}
      onError={() => setErrored(true)}
      {...rest}
    />
  );
}
