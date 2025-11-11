"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import Hero from "@/components/hero";
import Featured from "@/components/featured";
import Promo from "@/components/promo";
import Footer from "@/components/footer";

export default function Home() {
  useEffect(() => {
    // Initialize Lenis for smooth scroll
    const lenis = new Lenis({
      smoothWheel: true,
      smoothTouch: true,
    });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    return () => {
      // Clean up Lenis to prevent double-init errors
      lenis.destroy();
    };
  }, []);

  return (
    <main>
      <Hero />
      <Featured />
      <Promo />
      <Footer />
    </main>
  );
}
