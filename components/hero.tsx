"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Header from "@/components/header";

export default function Hero() {
  const container = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0vh", "150vh"]);

  return (
    <motion.section
      ref={container}
      className="relative h-screen overflow-hidden flex flex-col justify-center items-center text-center text-white"
    >
      {/* 🎥 Background Video */}
      <video
        src="/bg-video.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover opacity-80"
      />
      {/* 🧭 Header */}
      <Header />

      {/* ✨ Hero Content */}
      <motion.div
        style={{ y }}
        className="relative z-10 flex flex-col items-center justify-center"
      >
        <h1 className="text-6xl font-bold mb-4">
          {" "}
          <span className="text-red-600"></span>
        </h1>
        <p className="text-gray-300 text-lg">
          
        </p>
      </motion.div>
    </motion.section>
  );
}
