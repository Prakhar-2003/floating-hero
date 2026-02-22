"use client";

import { useState } from "react";
import FloatingCard from "@/components/FloatingCard";
import PortalCard from "@/components/PortalCard";
import {
  Briefcase,
  CreditCard,
  ListTodo,
  FileText,
  Sun,
  Moon,
} from "lucide-react";

export default function Home() {
  const [dark, setDark] = useState(false);

  return (
    <div
      className={`relative w-full min-h-screen transition-colors duration-300 overflow-hidden font-sans ${
        dark ? "bg-[#0f172a]" : "bg-[#f8faff]"
      }`}
    >
      {/* 🌙 / ☀️ Theme Toggle Button */}
      <button
        onClick={() => setDark(!dark)}
        className="fixed top-6 right-6 z-50 p-3 rounded-full 
                   bg-white shadow-lg 
                   hover:scale-110 transition-all duration-300"
      >
        {dark ? (
          <Sun size={22} className="text-yellow-400" />
        ) : (
          <Moon size={22} className="text-gray-800" />
        )}
      </button>

      {/* Background Decorative Shapes */}
      <div className="absolute top-1/4 -left-10 w-48 h-12 bg-[#ebf2ff] rounded-full blur-sm opacity-60 -rotate-12"></div>
      <div className="absolute bottom-1/4 -left-20 w-80 h-16 bg-[#ebf2ff] rounded-full blur-sm opacity-60 rotate-6"></div>
      <div className="absolute top-1/4 -right-10 w-64 h-14 bg-[#ebf2ff] rounded-full blur-sm opacity-60 rotate-12"></div>
      <div className="absolute bottom-1/3 -right-20 w-72 h-16 bg-[#ebf2ff] rounded-full blur-sm opacity-60 -rotate-12"></div>

      <div className="max-w-7xl mx-auto px-6 pt-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT TEXT */}
          <div className="max-w-xl">
            <h1
              className={`text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight ${
                dark ? "text-gray-200" : "text-[#5c5c8a]"
              }`}
            >
              A single platform to <br />
              <span
                className={`font-bold ${
                  dark ? "text-white" : "text-[#3d3d66]"
                }`}
              >
                manage every part of
              </span>{" "}
              <br />
              your legal work
            </h1>

            <p
              className={`mt-8 text-lg md:text-xl leading-relaxed max-w-md ${
                dark ? "text-blue-400" : "text-[#7a7ab8]"
              }`}
            >
              Track matters, coordinate schedules, manage clients,
              centralize documents, and handle communication – all in one system.
            </p>
          </div>

          {/* RIGHT FLOATING AREA */}
          <div className="relative h-125 w-full mt-12 lg:mt-0">

            <FloatingCard
              icon={<CreditCard size={24} />}
              label="Billing"
              bgColor="bg-[#2563eb]"
              textColor="text-white"
              className="absolute top-0 right-10 md:right-20 -rotate-12 animate-float-slow"
            />

            <FloatingCard
              icon={<Briefcase size={24} />}
              label="Matters"
              bgColor="bg-[#e67e22]"
              textColor="text-white"
              className="absolute top-36 left-0 md:left-10 -rotate-6 animate-float-medium"
            />

            <PortalCard className="absolute top-48 right-12 md:right-24 rotate-3 animate-float-fast" />

            <FloatingCard
              icon={<ListTodo size={24} className="text-[#e67e22]" />}
              label="Tasks"
              bgColor="bg-[#2d2d44]"
              textColor="text-white"
              className="absolute bottom-24 left-24 md:left-40 rotate-6 animate-float-slow"
            />

            <FloatingCard
              icon={<FileText size={24} className="text-[#e67e22]" />}
              label="Documents"
              bgColor="bg-[#251b33]"
              textColor="text-white"
              className="absolute bottom-10 right-0 md:right-8 -rotate-12 animate-float-medium"
            />

          </div>
        </div>
      </div>
    </div>
  );
}