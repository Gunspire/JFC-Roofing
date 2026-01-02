 "use client";

import React from "react";

import { cn } from "../lib/cn";
import { BRAND } from "../lib/brand";

type LogoProps = {
  className?: string;
  alt?: string;
  variant?: "default" | "inverse";
};

export function Logo({ className, alt = BRAND.name, variant = "default" }: LogoProps) {
  const [src, setSrc] = React.useState("/Logo_-_JFC_1.3-01-removebg-previ.png");

  return (
    <img
      src={src}
      alt={alt}
      className={cn(
        "h-12 w-auto",
        variant === "inverse" ? "brightness-0 invert" : undefined,
        className
      )}
      loading="eager"
      decoding="async"
      onError={() => setSrc("/eliteguard-roofing-logo.svg")}
    />
  );
}


