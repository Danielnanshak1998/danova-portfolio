import React from "react";

export function CardBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      <div className="absolute inset-0 bg-[#f2ede2] dark:bg-[#070b12] transition-colors duration-300" />

      <img
        src="/assets/business-card-bg.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-25 dark:opacity-35"
      />

      <div className="absolute inset-0 bg-[#f2ede2]/75 dark:bg-[#070b12]/70" />

      <div className="absolute -bottom-32 -right-24 h-[34rem] w-[34rem] rounded-full bg-blue-600/20 dark:bg-blue-500/25 blur-3xl" />

      <svg
        viewBox="0 0 500 500"
        className="absolute -left-20 top-24 h-[34rem] w-[34rem] md:h-[42rem] md:w-[42rem] opacity-[0.16] dark:opacity-[0.24]"
        fill="none"
      >
        <defs>
          <linearGradient id="daHexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2dd4bf" />
            <stop offset="55%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        <polygon
          points="250,35 445,147 445,353 250,465 55,353 55,147"
          stroke="url(#daHexGrad)"
          strokeWidth="12"
        />
        <text
          x="250"
          y="305"
          textAnchor="middle"
          fill="url(#daHexGrad)"
          fontSize="175"
          fontWeight="900"
          letterSpacing="-6"
        >
          DA
        </text>
      </svg>
    </div>
  );
}