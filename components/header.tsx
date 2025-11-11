"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="absolute top-0 left-0 w-full flex justify-between items-center p-6 z-50"
    >
      {/* Logo */}
      <div className="flex items-center gap-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <Image
            src="/rawd-logo.png"
            alt="Rawd Productions Logo"
            width={130}
            height={40}
            className="object-contain"
          />
        </motion.div>
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
        className="flex gap-6 text-gray-300 text-sm"
      >
        <a href="#featured" className="hover:text-white transition">
          Featured
        </a>
        <a href="#promo" className="hover:text-white transition">
          Promo
        </a>
        <a href="#footer" className="hover:text-white transition">
          Contact
        </a>
      </motion.nav>
    </motion.header>
  );
}
