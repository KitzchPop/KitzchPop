import React, { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { OFFICIAL_LINKS, SOCIAL_CHANNELS } from '../data/kitzchData';
import { playClick } from '../utils/audio';
import {
  CrownShape,
  HeartButtonShape,
  HollyShape,
  SnowflakeShape,
  SparkleShape,
  StarShape,
  WandShape,
} from './CartoonShapes';

interface SoundProp {
  soundMuted: boolean;
}

export const AboutSection: React.FC<SoundProp> = () => (
  <section className="space-y-5">
    <div className="rounded-[30px] kp-card bg-[#fbfaff] p-6 sm:p-9 kp-grid-paper relative overflow-hidden">
      <div className="hidden sm:block absolute top-6 right-7 kp-float">
        <CrownShape size={48} />
      </div>
      <div className="hidden sm:block absolute bottom-6 right-10 kp-twinkle opacity-80">
        <SparkleShape size={28} fill="#847ec4" />
      </div>

      <div className="text-xs font-mono font-bold text-[#ba3237] mb-2">
        About Kitzch Pop · Born September 9th, 2025
      </div>
      <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#2a2452] max-w-2xl leading-tight">
        A Colorful Y2K Storybook for Gen Z Muses
      </h2>

      <div className="mt-5 space-y-4 text-[15.5px] sm:text-[17px] text-[#2a2452]/90 max-w-3xl leading-[1.75]">
        <p>
          Born on September 9th, 2025, Kitzch Pop is a NON-OOC roleplay community built around the
          Y2K concept, exclusively for K-pop idol muses born between 1997 - 2012, also known as GEN
          Z. Every generation brings a fresh new experience, inspired by different worlds of
          animation, cartoons, retro games, digital nostalgia, and all things colorful.
        </p>
        <p>
          All original assets and properties of Kitzch Pop, including its name, concepts, designs,
          and creative works, are exclusively owned by Kitzch Pop. Any form of plagiarism,
          unauthorized copying, or imitation of Kitzch Pop&apos;s identity, concepts, and original
          creations is strictly prohibited.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-7">
        <div className="rounded-2xl bg-[#deb9d8]/85 kp-gloss p-5 shadow-[0_6px_18px_rgba(42,36,82,0.08)] space-y-2">
          <div className="flex items-center gap-2.5">
            <WandShape size={26} />
            <h3 className="font-display font-bold text-xl text-[#2a2452]">Our Keepers</h3>
          </div>
          <p className="text-[15px] text-[#2a2452]/85 leading-relaxed">
            The playful team tending our snowy digital parlor, welcoming fresh muses, and keeping
            every corner bright and kind.
          </p>
        </div>

        <div className="rounded-2xl bg-[#d9ecff] kp-gloss p-5 shadow-[0_6px_18px_rgba(42,36,82,0.08)] space-y-2">
          <div className="flex items-center gap-2.5">
            <HeartButtonShape size={26} fill="#ba3237" />
            <h3 className="font-display font-bold text-xl text-[#2a2452]">Member Archive</h3>
          </div>
          <p className="text-[15px] text-[#2a2452]/85 leading-relaxed">
            Every treasured persona resides inside our official Padlet treasury, ready to be
            visited with one gentle tap.
          </p>
          <a
            href={OFFICIAL_LINKS.memberArchivePadlet}
            target="_blank"
            rel="noopener noreferrer"
            className="kp-btn mt-1 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 bg-[#f9f653] text-[#2a2452] font-display font-bold text-xs"
          >
            Open Padlet Archive
            <ExternalLink size={13} />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
        <div className="rounded-2xl bg-[#f9f653] kp-gloss p-3.5 flex items-center gap-3 shadow-[0_4px_12px_rgba(42,36,82,0.08)]">
          <StarShape size={22} fill="#fbfaff" />
          <div className="font-display font-bold text-sm text-[#2a2452]">NON-OOC Collective</div>
        </div>
        <div className="rounded-2xl bg-[#37997b] kp-gloss p-3.5 flex items-center gap-3 text-white shadow-[0_4px_12px_rgba(42,36,82,0.08)]">
          <HollyShape size={22} />
          <div className="font-display font-bold text-sm">Muses 1997 - 2012</div>
        </div>
        <div className="rounded-2xl bg-[#847ec4] kp-gloss p-3.5 flex items-center gap-3 text-white shadow-[0_4px_12px_rgba(42,36,82,0.08)]">
          <SnowflakeShape size={22} />
          <div className="font-display font-bold text-sm">Y2K Digital Nostalgia</div>
        </div>
      </div>
    </div>
  </section>
);

export const SocialsSection: React.FC<SoundProp> = ({ soundMuted }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, url: string) => {
    playClick(soundMuted);
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  };

  return (
    <section className="space-y-5">
      <div className="rounded-[28px] kp-card bg-[#fbfaff] p-5 sm:p-6 kp-grid-paper">
        <div className="text-xs font-mono font-bold text-[#ba3237] mb-1">
          Find Us Here · Enchanted Doors
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#2a2452]">
          Kitzch Pop Social Channels
        </h2>
        <p className="text-[15px] text-[#2a2452]/80 mt-1">
          Wander through our official channels on WhatsApp and X, step into our Padlet treasury, or
          knock on the Tally interview door.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {SOCIAL_CHANNELS.map((ch) => (
          <div
            key={ch.id}
            className="rounded-[26px] kp-card kp-gloss p-5 flex flex-col justify-between gap-4 transition-transform duration-150 hover:-translate-y-1"
            style={{ backgroundColor: ch.bg }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="font-mono text-xs font-bold text-[#2a2452]/70">{ch.platform}</div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#2a2452] truncate">
                  {ch.handle}
                </h3>
                <p className="text-[15px] text-[#2a2452]/85 mt-1.5 leading-relaxed">{ch.note}</p>
              </div>
              <SparkleShape size={24} fill={ch.accent} className="shrink-0" />
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#2a2452]/10">
              <button
                type="button"
                onClick={() => handleCopy(ch.id, ch.url)}
                className="kp-btn rounded-xl px-3.5 py-2 text-xs font-display font-bold bg-white text-[#2a2452] inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copiedId === ch.id ? <Check size={14} /> : <Copy size={14} />}
                {copiedId === ch.id ? 'Copied!' : 'Copy Link'}
              </button>
              <a
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                className="kp-btn rounded-xl px-4 py-2 text-xs font-display font-bold bg-[#f9f653] text-[#2a2452] inline-flex items-center gap-1.5"
              >
                Visit Link
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
