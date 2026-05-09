"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function SpecialPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-500 via-rose-400 to-purple-600 flex items-center justify-center px-4 overflow-hidden relative">

      {/* Floating Hearts */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: 100, opacity: 0 }}
          animate={{
            y: -700,
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            delay: i * 0.5,
          }}
          className="absolute bottom-0 text-pink-100"
          style={{ left: `${i * 10}%` }}
        >
          <Heart fill="currentColor" />
        </motion.div>
      ))}

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="w-full max-w-sm rounded-[35px] bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl p-6 text-center"
      >

        {/* Image */}
        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
          className="flex justify-center"
        >
          <Image
            src="/image.jpg"
            alt="Bristy"
            width={220}
            height={220}
            className="rounded-3xl object-cover border-4 border-white shadow-2xl"
          />
        </motion.div>

        {/* Name */}
        <h1 className="mt-6 text-3xl font-extrabold text-white">
         Mst Rukcana Akter Bristy 💖
        </h1>

        {/* Message */}
        <p className="mt-4 text-white/90 leading-7 text-sm">
          You are one of the most beautiful parts of my life ✨
          <br />
          Your smile makes everything brighter 🌸
        </p>

        {/* Love Text */}
        <motion.p
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="mt-6 text-pink-100 text-sm"
        >
          Forever Special 💕
        </motion.p>
      </motion.div>
    </div>
  );
}