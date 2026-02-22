"use client";

import { ReactNode } from "react";

interface FloatingCardProps {
  icon: ReactNode;   // ✅ FIXED TYPE
  label: string;
  bgColor: string;
  textColor: string;
  className?: string;
}

export default function FloatingCard({
  icon,
  label,
  bgColor,
  textColor,
  className = "",
}: FloatingCardProps) {
  return (
    <div className={className}>
      <div
        className={`flex items-center gap-3 px-8 py-4 rounded-full shadow-xl hover:scale-105 transition-transform cursor-pointer ${bgColor} ${textColor}`}
      >
        {icon}
        <span className="text-2xl font-medium">{label}</span>
      </div>
    </div>
  );
}