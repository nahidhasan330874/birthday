"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, Stars } from "lucide-react";
import Link from "next/link";

export default function BirthdayWish() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const generatedHearts = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: Math.floor(Math.random() * 100),
      moveX: Math.floor(Math.random() * 80 - 40),
      duration: 5 + Math.random() * 4,
      delay: Math.random() * 4,
      size: 16 + Math.random() * 18,
    }));

    setHearts(generatedHearts);
  }, []);

  return (
    <div className="min-h-screen overflow-hidden bg-gradient-to-b from-[#ff4d8d] via-[#ff7eb3] to-[#7f5cff] flex items-center justify-center relative px-3">
      {/* Background Glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[250px] h-[250px] bg-pink-300/30 blur-3xl rounded-full" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[250px] h-[250px] bg-purple-300/30 blur-3xl rounded-full" />

      {/* Floating Hearts */}
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: 100, opacity: 0 }}
          animate={{
            y: -900,
            opacity: [0, 1, 0],
            x: [0, heart.moveX],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
          }}
          className="absolute bottom-0 text-pink-100"
          style={{ left: `${heart.left}%` }}
        >
          <Heart fill="currentColor" size={heart.size} />
        </motion.div>
      ))}

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 80 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative w-full max-w-sm rounded-[35px] border border-white/20 bg-white/10 backdrop-blur-2xl shadow-2xl px-6 py-10 text-center"
      >
        {/* Rotating Icons */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
          className="absolute top-4 right-4 text-yellow-300"
        >
          <Sparkles size={28} />
        </motion.div>

        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-4 left-4 text-pink-200"
        >
          <Stars size={28} />
        </motion.div>

        {/* Emoji */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="text-6xl mb-4"
        >
          🎂
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-extrabold text-white leading-snug"
        >
          Happy Birthday Too You 🫵
        </motion.h1>

        {/* Name */}
        <motion.h2
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="mt-3 text-2xl font-bold text-pink-100 leading-relaxed"
        >
         💜Bristy💜
        </motion.h2>

        {/* Message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-6 text-[15px] leading-7 text-white/90"
        >
          May your life always be filled with happiness, beautiful moments and
          endless smiles ✨💕
        </motion.p>

        {/* Cute Button */}
        <Link href="/special">
          <motion.button
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.05 }}
            className="mt-8 rounded-full bg-white px-8 py-3 text-base font-bold text-pink-600 shadow-xl"
          >
            💝 Special For You
          </motion.button>
        </Link>

        {/* Bottom Text */}
        <motion.p
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="mt-6 text-xs text-pink-100"
        >
          Made with ❤️ by someone special
        </motion.p>
      </motion.div>
    </div>
  );
}
