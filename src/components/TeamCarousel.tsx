import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TEAM_MEMBERS, getInitials } from '../data/kitzchData';
import type { TeamMember } from '../types';
import { playClick } from '../utils/audio';
import { MemberOrnamentIcon, SparkleShape } from './CartoonShapes';

interface TeamCarouselProps {
  soundMuted: boolean;
}

const TeamPhoto: React.FC<{ member: TeamMember; className?: string }> = ({
  member,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-1.5 ${className}`}
        style={{ backgroundColor: member.cardBg }}
      >
        <MemberOrnamentIcon type={member.ornament} color={member.accentColor} size={34} />
        <span className="font-display font-bold text-2xl text-[#2a2452]">
          {getInitials(member.name)}
        </span>
      </div>
    );
  }

  return (
    <img
      src={member.photoUrl}
      alt={`${member.name}, ${member.muse}`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover object-top ${className}`}
    />
  );
};

export const TeamCarousel: React.FC<TeamCarouselProps> = ({ soundMuted }) => {
  const [index, setIndex] = useState(0);
  const current = TEAM_MEMBERS[index];

  const handlePrev = () => {
    playClick(soundMuted);
    setIndex((prev) => (prev - 1 + TEAM_MEMBERS.length) % TEAM_MEMBERS.length);
  };

  const handleNext = () => {
    playClick(soundMuted);
    setIndex((prev) => (prev + 1) % TEAM_MEMBERS.length);
  };

  return (
    <section aria-labelledby="team-heading" className="w-full space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
        <h2
          id="team-heading"
          className="font-display font-bold text-3xl sm:text-4xl kp-title-flat-sm leading-none flex items-center gap-1"
        >
          Team
          <ChevronRight size={28} strokeWidth={2.8} className="text-[#f9f653]" />
        </h2>
        <p className="text-xs sm:text-sm text-white/95 drop-shadow-[0_1px_4px_rgba(42,36,82,0.22)]">
          The whimsical keepers tending every corner of Kitzch Pop
        </p>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous team portrait"
          className="kp-btn w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#f9f653] text-[#2a2452] flex items-center justify-center shrink-0 cursor-pointer"
        >
          <ChevronLeft size={24} strokeWidth={2.6} />
        </button>

        <div className="flex-1 min-w-0 rounded-[28px] kp-card kp-gloss bg-[#deb9d8]/95 backdrop-blur-sm p-4 sm:p-6 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center sm:items-stretch gap-5 sm:gap-6"
            >
              {/* Photo Portrait Box (1:1) */}
              <div
                className="w-56 sm:w-48 aspect-square rounded-2xl overflow-hidden shadow-[0_10px_22px_rgba(42,36,82,0.16)] border border-white/75 relative shrink-0"
                style={{ backgroundColor: current.cardBg }}
              >
                <TeamPhoto member={current} className="w-full h-full" />
                <div className="absolute top-2.5 right-2.5 w-8 h-8 rounded-xl bg-white/85 backdrop-blur-sm flex items-center justify-center shadow-[0_4px_10px_rgba(42,36,82,0.14)]">
                  <MemberOrnamentIcon type={current.ornament} color={current.accentColor} size={18} />
                </div>
              </div>

              {/* Bio & Identity */}
              <div className="flex-1 min-w-0 flex flex-col justify-center text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2 text-xs font-bold text-[#ba3237] mb-1">
                  <SparkleShape size={14} fill="#ba3237" />
                  <span>{current.muse}</span>
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#2a2452] leading-tight">
                  {current.name}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[16px] leading-relaxed text-[#2a2452]/90">
                  {current.vibeNote}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                  <a
                    href={current.pinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kp-btn rounded-xl px-4 py-2 text-xs font-display font-bold bg-[#f9f653] text-[#2a2452] inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    View Reference
                    <ExternalLink size={13} />
                  </a>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="kp-btn rounded-xl px-4 py-2 text-xs font-display font-bold bg-white/90 text-[#2a2452] cursor-pointer whitespace-nowrap"
                  >
                    Next Portrait
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next team portrait"
          className="kp-btn w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#f9f653] text-[#2a2452] flex items-center justify-center shrink-0 cursor-pointer"
        >
          <ChevronRight size={24} strokeWidth={2.6} />
        </button>
      </div>
    </section>
  );
};
