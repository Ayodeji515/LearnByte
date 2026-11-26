import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  href?: string;
}

export function Logo({
  className,
  showWordmark = true,
  size = "md",
  href = "/",
}: LogoProps) {
  const sizeMap = {
    sm: { box: 24, gap: 2.5, radius: 2.5, text: "text-lg" },
    md: { box: 36, gap: 3.5, radius: 4, text: "text-xl" },
    lg: { box: 48, gap: 5, radius: 5, text: "text-2xl" },
    xl: { box: 64, gap: 6, radius: 7, text: "text-3xl" },
  };

  const config = sizeMap[size];

  const content = (
    <div className={cn("inline-flex items-center gap-3 select-none group", className)}>
      {/* 2x2 The Lifted Pixel Icon */}
      <div
        className="relative flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
        style={{ width: config.box, height: config.box }}
      >
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-sm overflow-visible"
        >
          {/* Bottom Left Pixel */}
          <rect
            x="12"
            y="52"
            width="34"
            height="34"
            rx="8"
            className="fill-blue-600 dark:fill-blue-500 transition-colors"
          />
          {/* Bottom Right Pixel */}
          <rect
            x="52"
            y="52"
            width="34"
            height="34"
            rx="8"
            className="fill-blue-600 dark:fill-blue-500 transition-colors"
          />
          {/* Top Left Pixel */}
          <rect
            x="12"
            y="12"
            width="34"
            height="34"
            rx="8"
            className="fill-blue-600 dark:fill-blue-500 transition-colors"
          />
          {/* Top Right The Lifted Pixel: offset up and rotated slightly to represent lifting off */}
          <rect
            x="56"
            y="6"
            width="34"
            height="34"
            rx="8"
            transform="rotate(6 73 23)"
            className="fill-emerald-500 dark:fill-emerald-400 group-hover:translate-y-[-4px] group-hover:translate-x-[2px] transition-transform duration-300"
          />
        </svg>
      </div>

      {/* Wordmark */}
      {showWordmark && (
        <span
          className={cn(
            "font-display font-bold tracking-tight text-text leading-none transition-colors",
            config.text
          )}
        >
          Learn<span className="text-primary">Byte</span>
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl">
        {content}
      </Link>
    );
  }

  return content;
}

