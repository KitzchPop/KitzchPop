import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { CrownShape, SnowflakeShape, SparkleShape, StarShape } from './CartoonShapes';

interface IntroSplashProps {
  onFinish: () => void;
}

export const IntroSplash: React.FC<IntroSplashProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = window.setTimeout(onFinish, 1950);
    return () => window.clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] kp-outer-bg flex flex-col items-center justify-center p-6 overflow-hidden"
      role="status"
      aria-label="Entering Kitzch Pop"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-[16%] left-[14%] kp-float">
          <SnowflakeShape size={42} fill="#d9ecff" />
        </div>
        <div className="absolute top-[22%] right-[16%] kp-spin-slow">
          <SparkleShape size={34} fill="#f9f653" />
        </div>
        <div className="absolute bottom-[20%] left-[20%] kp-twinkle">
          <StarShape size={36} fill="#f9f653" />
        </div>
        <div className="absolute bottom-[22%] right-[18%] kp-float">
          <SnowflakeShape size={38} fill="#deb9d8" />
        </div>
        <div className="absolute top-[42%] left-[8%] kp-twinkle">
          <SparkleShape size={22} fill="#fbfaff" />
        </div>
        <div className="absolute top-[48%] right-[10%] kp-twinkle">
          <StarShape size={24} fill="#deb9d8" />
        </div>
      </div>

      <motion.div
        initial={{ scale: 0.72, opacity: 0, y: 18 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex flex-col items-center text-center"
      >
        <motion.div
          initial={{ y: -26, rotate: -18, opacity: 0 }}
          animate={{ y: 0, rotate: 10, opacity: 1 }}
          transition={{ delay: 0.18, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-2"
        >
          <CrownShape size={56} />
        </motion.div>

        <div className="rounded-[999px] bg-[#847ec4] kp-gloss px-10 sm:px-14 py-6 sm:py-8 shadow-[0_20px_50px_rgba(34,28,72,0.3)] border border-white/60">
          <h1 className="font-display font-bold text-4xl sm:text-6xl kp-title-flat tracking-tight">
            Kitzch Pop
          </h1>
          <p className="text-xs sm:text-sm text-white/95 mt-1.5 tracking-wide">
            a whimsical winter wonderland since 2025
          </p>
        </div>

        <div className="mt-7 w-56 sm:w-64 h-2.5 rounded-full bg-white/30 backdrop-blur-sm overflow-hidden border border-white/50">
          <div className="h-full w-full rounded-full bg-[#f9f653] kp-loader-fill" />
        </div>

        <button
          type="button"
          onClick={onFinish}
          className="mt-5 px-5 py-1.5 rounded-full bg-white/25 hover:bg-white/40 text-white text-xs font-display font-semibold border border-white/45 transition-colors cursor-pointer"
        >
          Step Inside
        </button>
      </motion.div>
    </motion.div>
  );
};
