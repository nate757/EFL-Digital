"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Loading() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Small delay so the entrance animation is visible
    const timer = setTimeout(() => {
      setVisible(true);
    }, 50);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-background transition-opacity duration-700 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className={`flex flex-col items-center transition-all duration-1000 ease-out ${
          visible
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-90 translate-y-4"
        }`}
      >
        {/* Logo */}
        <div className="relative w-[280px] h-[90px]">
          <Image
            src="/EFL_Digital_Solutions_Navigation_Logo.svg"
            alt="EFL Digital Solutions"
            fill
            priority
            className="object-contain"
          />
        </div>

        {/* Loading indicator */}
        <div className="mt-8 flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full bg-foreground animate-pulse"
            style={{ animationDelay: "0ms" }}
          />

          <div
            className="w-2 h-2 rounded-full bg-foreground animate-pulse"
            style={{ animationDelay: "200ms" }}
          />

          <div
            className="w-2 h-2 rounded-full bg-foreground animate-pulse"
            style={{ animationDelay: "400ms" }}
          />
        </div>

        {/* Small loading text */}
        <p
          className={`mt-5 text-[10px] uppercase tracking-[0.3em] font-mono text-muted-foreground transition-all duration-1000 delay-500 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-2"
          }`}
        >
          Building your experience
        </p>
      </div>
    </div>
  );
}