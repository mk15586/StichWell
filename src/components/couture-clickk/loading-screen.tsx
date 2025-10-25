"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

interface LoadingScreenProps {
  isLoading: boolean;
}

export function LoadingScreen({ isLoading }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="uvani-loading"
          className="fixed inset-0 z-[999] flex items-center justify-center bg-gradient-to-br from-[#1e102d] to-[#23143a]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <div className="relative flex flex-col items-center gap-8">
            {/* Larger Logo */}
            <motion.div
              className="relative"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <Image
                src="/logo/UVANI logo.png"
                alt="Uvani"
                width={160}
                height={64}
                priority
                className="h-auto w-32 brightness-125 contrast-110 filter"
              />
            </motion.div>

            {/* Elegant Loading Bar */}
            <div className="relative w-48 overflow-hidden">
              <div className="h-px w-full bg-[#C09A6C]/30" />
              <motion.div
                className="absolute top-0 h-px bg-gradient-to-r from-transparent via-[#C09A6C] to-transparent"
                initial={{ left: "-100%", width: "40%" }}
                animate={{ left: "100%" }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>

            {/* Subtle Tagline */}
            <motion.p
              className="font-sans text-sm tracking-[0.3em] text-[#F4E8D8]/80 uppercase"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              Tailoring Excellence
            </motion.p>

            {/* Minimal Progress Indicator */}
            <motion.div
              className="flex gap-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="h-1 w-1 rounded-full bg-[#C09A6C]/60"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}
            </motion.div>
          </div>

          {/* Dark Purple Background Animation */}
          <motion.div
            className="absolute inset-0 -z-10 bg-gradient-to-br from-[#1e102d] via-[#1a0e28] to-[#23143a]"
            animate={{ 
              opacity: [0.9, 1, 0.9],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          
          {/* Subtle Floating Light Orbs */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-[#C09A6C]/10 blur-sm"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{ duration: 3, repeat: Infinity, delay: 0 }}
          />
          <motion.div
            className="absolute bottom-1/3 right-1/3 w-1 h-1 rounded-full bg-[#C09A6C]/5 blur-sm"
            animate={{
              scale: [1, 2, 1],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default LoadingScreen;