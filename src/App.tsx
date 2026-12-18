import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Gamepad2,
  Home,
  Maximize2,
  Minimize2,
  Trophy,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CrownShape,
  FairyLightsGarland,
  HeroCrownSticker,
  ScallopedDivider,
  SnowflakeShape,
  SparkleShape,
  StarShape,
} from './components/CartoonShapes';
import { AboutSection, SocialsSection } from './components/ExtraSections';
import { FairyAvatar } from './components/FairyAvatar';
import { FlappyFairyGame } from './components/FlappyFairyGame';
import { IntroSplash } from './components/IntroSplash';
import { LeaderboardSection } from './components/LeaderboardSection';
import { MusicBar } from './components/MusicBar';
import { ProfileAccountModal } from './components/ProfileAccountModal';
import { TeamCarousel } from './components/TeamCarousel';
import {
  DEFAULT_CUSTOMIZATION,
  OFFICIAL_LINKS,
  STORAGE_KEYS,
  getBaseInfo,
} from './data/kitzchData';
import type {
  AppView,
  FairyCustomization,
  LeaderboardEntry,
  PlayerAccount,
  SkyTheme,
} from './types';
import { playClick } from './utils/audio';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const VIEW_META: Record<AppView, { label: string; slug: string }> = {
  home: { label: 'Home', slug: '' },
  about: { label: 'About', slug: 'about' },
  socials: { label: 'Socials', slug: 'socials' },
  game: { label: 'Flappy Fairy', slug: 'flappy-fairy' },
  leaderboard: { label: 'Leaderboard', slug: 'leaderboard' },
};

const BG_SNOW = [
  { left: '4%', size: 22, delay: '0s', duration: '14s' },
  { left: '14%', size: 15, delay: '2.5s', duration: '18s' },
  { left: '28%', size: 24, delay: '5s', duration: '15s' },
  { left: '44%', size: 17, delay: '1s', duration: '19s' },
  { left: '61%', size: 20, delay: '3.5s', duration: '16s' },
  { left: '76%', size: 24, delay: '6.5s', duration: '17s' },
  { left: '89%', size: 16, delay: '2s', duration: '20s' },
  { left: '95%', size: 21, delay: '7.5s', duration: '15s' },
];

const HOME_SNOW = [
  { left: '6%', size: 18, delay: '0s', duration: '11s' },
  { left: '18%', size: 14, delay: '2s', duration: '13s' },
  { left: '32%', size: 22, delay: '4s', duration: '12s' },
  { left: '48%', size: 16, delay: '1s', duration: '14s' },
  { left: '63%', size: 20, delay: '3s', duration: '11.5s' },
  { left: '77%', size: 15, delay: '5s', duration: '13.5s' },
  { left: '88%', size: 21, delay: '2.5s', duration: '12.5s' },
];

const FLYING_STARS = [
  { top: '12%', size: 26, color: '#f9f653', delay: '0s', duration: '11s' },
  { top: '28%', size: 20, color: '#deb9d8', delay: '3.2s', duration: '13s' },
  { top: '42%', size: 24, color: '#f9f653', delay: '6.4s', duration: '12s' },
  { top: '22%', size: 18, color: '#fbfaff', delay: '8.5s', duration: '14s' },
];

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [view, setView] = useState<AppView>('home');
  const [compactFrame, setCompactFrame] = useState(false);

  const [account, setAccount] = useState<PlayerAccount | null>(() =>
    readStorage<PlayerAccount | null>(STORAGE_KEYS.account, null)
  );
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() =>
    readStorage<LeaderboardEntry[]>(STORAGE_KEYS.leaderboard, [])
  );
  const [soundMuted, setSoundMuted] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.soundMuted, false)
  );
  const [skyTheme, setSkyTheme] = useState<SkyTheme>(() =>
    readStorage<SkyTheme>(STORAGE_KEYS.skyTheme, 'winter')
  );

  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [gateReason, setGateReason] = useState<string | undefined>(undefined);
  const [pendingGameRedirect, setPendingGameRedirect] = useState(false);

  useEffect(() => {
    try {
      if (account) window.localStorage.setItem(STORAGE_KEYS.account, JSON.stringify(account));
    } catch {
      // ignore
    }
  }, [account]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.leaderboard, JSON.stringify(leaderboard));
    } catch {
      // ignore
    }
  }, [leaderboard]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.soundMuted, JSON.stringify(soundMuted));
    } catch {
      // ignore
    }
  }, [soundMuted]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.skyTheme, JSON.stringify(skyTheme));
    } catch {
      // ignore
    }
  }, [skyTheme]);

  const finishIntro = useCallback(() => setShowIntro(false), []);

  const navigate = useCallback(
    (target: AppView) => {
      playClick(soundMuted);
      setView(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [soundMuted]
  );

  const openProfileModal = useCallback(
    (reason?: string, goGameAfter = false) => {
      playClick(soundMuted);
      setGateReason(reason);
      setPendingGameRedirect(goGameAfter);
      setProfileModalOpen(true);
    },
    [soundMuted]
  );

  const handleEnterGame = useCallback(() => {
    playClick(soundMuted);
    if (!account) {
      setView('game');
      setGateReason(
        'Choose a nickname and dress up your holiday fairy to play and record your high score.'
      );
      setPendingGameRedirect(true);
      setProfileModalOpen(true);
      return;
    }
    setView('game');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [account, soundMuted]);

  const handleSaveAccount = useCallback(
    (nickname: string, tagline: string, customization: FairyCustomization) => {
      setAccount((prev) =>
        prev
          ? { ...prev, nickname, tagline, customization }
          : {
              id: `player-${Date.now().toString(36)}`,
              nickname,
              tagline,
              customization,
              createdAt: new Date().toISOString(),
              bestScore: 0,
            }
      );
      if (pendingGameRedirect) {
        setPendingGameRedirect(false);
        setView('game');
      }
    },
    [pendingGameRedirect]
  );

  const handleRecordScore = useCallback(
    (score: number, starsCollected: number) => {
      if (!account) return;
      const entry: LeaderboardEntry = {
        id: `run-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        playerId: account.id,
        nickname: account.nickname,
        score,
        starsCollected,
        customization: account.customization,
        createdAt: new Date().toISOString(),
      };
      setLeaderboard((prev) =>
        [...prev, entry]
          .sort((a, b) =>
            b.score !== a.score ? b.score - a.score : b.starsCollected - a.starsCollected
          )
          .slice(0, 50)
      );
      setAccount((prev) => (prev && score > prev.bestScore ? { ...prev, bestScore: score } : prev));
    },
    [account]
  );

  const handleClearLeaderboard = useCallback(() => {
    playClick(soundMuted);
    setLeaderboard([]);
  }, [soundMuted]);

  const topMiniBoard = useMemo(() => leaderboard.slice(0, 3), [leaderboard]);

  return (
    <div className="min-h-screen kp-outer-bg relative overflow-x-hidden py-3 px-2 sm:py-6 sm:px-5 lg:px-8">
      {/* Y2K Web Entrance Splash */}
      <AnimatePresence>{showIntro && <IntroSplash onFinish={finishIntro} />}</AnimatePresence>

      {/* Outer softly falling snowflakes */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        {BG_SNOW.map((s, idx) => (
          <div
            key={idx}
            className="absolute -top-10 kp-snow-fall"
            style={{
              left: s.left,
              animationDelay: s.delay,
              animationDuration: s.duration,
            }}
          >
            <SnowflakeShape size={s.size} fill="rgba(232,243,255,0.85)" />
          </div>
        ))}
      </div>

      {/* Main Flat Y2K Retro Browser Window */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, delay: showIntro ? 0.15 : 0, ease: [0.16, 1, 0.3, 1] }}
        className={`relative z-10 mx-auto rounded-[28px] sm:rounded-[34px] kp-window overflow-hidden transition-all duration-200 ${
          compactFrame ? 'max-w-5xl' : 'max-w-[1220px]'
        }`}
      >
        {/* Top Browser Bar */}
        <header className="bg-[#deb9d8] kp-gloss border-b border-white/60 px-3 sm:px-5 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigate('home')}
              aria-label="Go to Home"
              className={`kp-btn w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer ${
                view === 'home' ? 'bg-[#f9f653] text-[#2a2452]' : 'bg-white/90 text-[#2a2452]'
              }`}
            >
              <Home size={16} strokeWidth={2.4} />
            </button>
            {view !== 'home' && (
              <button
                type="button"
                onClick={() => navigate('home')}
                aria-label="Back to Home"
                className="kp-btn w-9 h-9 rounded-xl bg-white/90 text-[#2a2452] flex items-center justify-center cursor-pointer"
              >
                <ArrowLeft size={16} strokeWidth={2.4} />
              </button>
            )}
          </div>

          <div className="flex-1 min-w-0 max-w-xl rounded-full bg-[#847ec4] kp-gloss px-4 py-1.5 flex items-center gap-2 text-white shadow-[inset_0_2px_6px_rgba(42,36,82,0.18)]">
            <SparkleShape size={14} fill="#f9f653" className="shrink-0" />
            <span className="font-mono text-xs sm:text-[13px] font-medium truncate">
              kitzchpop.christmas/{VIEW_META[view].slug}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSoundMuted((m) => !m)}
              aria-label={soundMuted ? 'Unmute sound' : 'Mute sound'}
              className="kp-btn w-9 h-9 rounded-xl bg-white/90 text-[#2a2452] flex items-center justify-center cursor-pointer"
            >
              {soundMuted ? (
                <VolumeX size={16} strokeWidth={2.4} />
              ) : (
                <Volume2 size={16} strokeWidth={2.4} />
              )}
            </button>
            <button
              type="button"
              onClick={() => openProfileModal()}
              aria-label="Open member profile"
              className="kp-btn h-9 rounded-xl px-2.5 sm:px-3 bg-[#f9f653] text-[#2a2452] font-display font-bold text-xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <User size={15} strokeWidth={2.4} />
              <span className="hidden sm:inline truncate max-w-[96px]">
                {account ? account.nickname : 'Profile'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                playClick(soundMuted);
                setCompactFrame((c) => !c);
              }}
              aria-label={compactFrame ? 'Expand window' : 'Compact window'}
              className="hidden md:flex kp-btn w-9 h-9 rounded-xl bg-[#d9ecff] text-[#2a2452] items-center justify-center cursor-pointer"
            >
              {compactFrame ? <Maximize2 size={15} /> : <Minimize2 size={15} />}
            </button>
          </div>
        </header>

        {/* Soft Y2K Gingham Nav Strip — Member Archive & Interview Form link directly to Padlet & Tally */}
        <nav
          aria-label="Primary sections"
          className="kp-gingham-strip border-b border-white/60 px-3 sm:px-5 py-2 flex items-center gap-2 overflow-x-auto"
        >
          <button
            type="button"
            onClick={() => navigate('home')}
            className={`kp-btn rounded-xl px-3.5 py-1.5 text-xs font-display font-bold cursor-pointer whitespace-nowrap shrink-0 ${
              view === 'home' ? 'bg-[#f9f653] text-[#2a2452]' : 'bg-white/90 text-[#2a2452]'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => navigate('about')}
            className={`kp-btn rounded-xl px-3.5 py-1.5 text-xs font-display font-bold cursor-pointer whitespace-nowrap shrink-0 ${
              view === 'about' ? 'bg-[#f9f653] text-[#2a2452]' : 'bg-white/90 text-[#2a2452]'
            }`}
          >
            About KitzchPop
          </button>
          <button
            type="button"
            onClick={() => navigate('socials')}
            className={`kp-btn rounded-xl px-3.5 py-1.5 text-xs font-display font-bold cursor-pointer whitespace-nowrap shrink-0 ${
              view === 'socials' ? 'bg-[#f9f653] text-[#2a2452]' : 'bg-white/90 text-[#2a2452]'
            }`}
          >
            Socials
          </button>
          <a
            href={OFFICIAL_LINKS.memberArchivePadlet}
            target="_blank"
            rel="noopener noreferrer"
            className="kp-btn rounded-xl px-3.5 py-1.5 text-xs font-display font-bold bg-white/90 text-[#2a2452] whitespace-nowrap shrink-0"
          >
            Member Archive
          </a>
          <a
            href={OFFICIAL_LINKS.interviewForm}
            target="_blank"
            rel="noopener noreferrer"
            className="kp-btn rounded-xl px-3.5 py-1.5 text-xs font-display font-bold bg-white/90 text-[#2a2452] whitespace-nowrap shrink-0"
          >
            Interview Form
          </a>
          <button
            type="button"
            onClick={handleEnterGame}
            className={`kp-btn rounded-xl px-3.5 py-1.5 text-xs font-display font-bold cursor-pointer whitespace-nowrap shrink-0 ${
              view === 'game' ? 'bg-[#f9f653] text-[#2a2452]' : 'bg-[#37997b] text-white'
            }`}
          >
            Flappy Fairy
          </button>
          <button
            type="button"
            onClick={() => navigate('leaderboard')}
            className={`kp-btn rounded-xl px-3.5 py-1.5 text-xs font-display font-bold cursor-pointer whitespace-nowrap shrink-0 ${
              view === 'leaderboard' ? 'bg-[#f9f653] text-[#2a2452]' : 'bg-white/90 text-[#2a2452]'
            }`}
          >
            Leaderboard
          </button>
        </nav>

        {/* Main Window Canvas with Swirling Sky, Falling Snow & Flying Stars */}
        <main className="kp-sky-canvas relative min-h-[70vh] flex flex-col justify-between overflow-hidden">
          <div
            className="absolute inset-0 kp-dots-overlay opacity-45 pointer-events-none"
            aria-hidden="true"
          />

          <svg
            className="absolute inset-x-0 top-0 w-full h-[400px] pointer-events-none opacity-45"
            viewBox="0 0 1200 420"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M160 -20 C110 240, 320 390, 620 260 C890 140, 1020 300, 1240 160"
              fill="none"
              stroke="#d9ecff"
              strokeWidth="96"
              strokeLinecap="round"
            />
            <path
              d="M-40 280 C240 80, 480 420, 860 220"
              fill="none"
              stroke="#deb9d8"
              strokeWidth="48"
              strokeOpacity="0.45"
              strokeLinecap="round"
            />
          </svg>

          {/* In-Window Falling Snow + Flying Stars on Home Menu */}
          {view === 'home' && (
            <div
              className="absolute inset-0 pointer-events-none overflow-hidden z-[5]"
              aria-hidden="true"
            >
              {HOME_SNOW.map((s, idx) => (
                <div
                  key={`hs-${idx}`}
                  className="absolute -top-8 kp-snow-fall"
                  style={{
                    left: s.left,
                    animationDelay: s.delay,
                    animationDuration: s.duration,
                  }}
                >
                  <SnowflakeShape size={s.size} fill="rgba(255,255,255,0.88)" />
                </div>
              ))}

              {FLYING_STARS.map((st, idx) => (
                <div
                  key={`fs-${idx}`}
                  className="absolute left-0 kp-fly-star flex items-center"
                  style={{
                    top: st.top,
                    animationDelay: st.delay,
                    animationDuration: st.duration,
                  }}
                >
                  <div
                    className="w-12 h-1.5 rounded-full mr-[-4px] opacity-65"
                    style={{
                      background: `linear-gradient(90deg, transparent 0%, ${st.color} 100%)`,
                    }}
                  />
                  <StarShape size={st.size} fill={st.color} />
                </div>
              ))}

              <div
                className="absolute top-[6%] left-0 kp-shoot-star flex items-center"
                style={{ animationDuration: '9s', animationDelay: '1s' }}
              >
                <SparkleShape size={20} fill="#f9f653" />
                <div className="w-16 h-1 rounded-full bg-gradient-to-r from-[#f9f653] to-transparent ml-[-3px] opacity-80" />
              </div>
              <div
                className="absolute top-[20%] left-0 kp-shoot-star flex items-center"
                style={{ animationDuration: '11s', animationDelay: '5s' }}
              >
                <SparkleShape size={16} fill="#deb9d8" />
                <div className="w-14 h-1 rounded-full bg-gradient-to-r from-[#deb9d8] to-transparent ml-[-3px] opacity-80" />
              </div>
            </div>
          )}

          {/* Soft glowing holiday lights garland */}
          <div className="relative z-10">
            <FairyLightsGarland />
          </div>

          {/* Routed Content Area */}
          <div className="relative z-10 px-4 sm:px-7 lg:px-10 pt-3 pb-8 flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={view}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-7"
              >
                {view === 'home' && (
                  <>
                    {/* ===== HERO CENTERPIECE ===== */}
                    <section className="relative pt-5 sm:pt-7 pb-2 flex flex-col items-center text-center">
                      <div className="hidden sm:block absolute left-[5%] top-8 kp-float pointer-events-none">
                        <SnowflakeShape size={42} fill="#d9ecff" />
                      </div>
                      <div
                        className="hidden sm:block absolute left-[13%] top-28 kp-twinkle pointer-events-none"
                        style={{ animationDelay: '0.6s' }}
                      >
                        <StarShape size={30} fill="#f9f653" />
                      </div>
                      <div
                        className="hidden sm:block absolute right-[6%] top-12 kp-float pointer-events-none"
                        style={{ animationDelay: '0.9s' }}
                      >
                        <SnowflakeShape size={46} fill="#d9ecff" />
                      </div>
                      <div className="hidden sm:block absolute right-[14%] top-36 kp-twinkle pointer-events-none">
                        <StarShape size={28} fill="#f9f653" />
                      </div>

                      <div className="relative inline-block max-w-full">
                        <HeroCrownSticker className="absolute -top-11 -right-2 sm:-top-14 sm:-right-12 w-28 sm:w-36 h-20 sm:h-26 rotate-[14deg] z-20" />
                        <div className="rounded-[999px] bg-[#847ec4] kp-gloss border border-white/55 px-8 sm:px-16 md:px-20 py-7 sm:py-10 shadow-[0_20px_48px_rgba(34,28,72,0.24)] relative z-10">
                          <h1 className="font-display font-bold text-[clamp(2.4rem,6.5vw,4.6rem)] leading-[0.96] kp-title-flat tracking-tight">
                            Kitzch Pop
                          </h1>
                          <div className="font-display font-bold text-[clamp(1.25rem,2.6vw,2rem)] leading-tight kp-title-flat-sm mt-1">
                            Special Theme
                          </div>
                          <p className="text-xs sm:text-sm text-white/95 mt-1.5 tracking-wide">
                            a whimsical digital playground born September 9th, 2025
                          </p>
                        </div>
                      </div>

                      <div
                        className="flex items-center justify-center gap-3 sm:gap-5 mt-5 mb-4"
                        aria-hidden="true"
                      >
                        <StarShape size={20} fill="#f9f653" />
                        <SparkleShape size={16} fill="#deb9d8" />
                        <SnowflakeShape size={22} fill="#d9ecff" />
                        <StarShape size={22} fill="#f9f653" />
                        <SnowflakeShape size={22} fill="#d9ecff" />
                        <SparkleShape size={16} fill="#deb9d8" />
                        <StarShape size={20} fill="#f9f653" />
                      </div>

                      {/* Exact 4 lilac cards — Member Archive & Interview Form link directly outside */}
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl">
                        <button
                          type="button"
                          onClick={() => navigate('about')}
                          className="kp-btn kp-gloss rounded-[24px] bg-[#deb9d8]/95 px-4 py-4 sm:py-5 text-center cursor-pointer flex items-center justify-center min-h-[78px]"
                        >
                          <span className="font-display font-bold text-lg sm:text-[21px] leading-[1.1] kp-title-flat-dark whitespace-pre-line">
                            {'About\nKitzchPop'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => navigate('socials')}
                          className="kp-btn kp-gloss rounded-[24px] bg-[#deb9d8]/95 px-4 py-4 sm:py-5 text-center cursor-pointer flex items-center justify-center min-h-[78px]"
                        >
                          <span className="font-display font-bold text-lg sm:text-[21px] leading-[1.1] kp-title-flat-dark whitespace-pre-line">
                            {'Socials\nKitzchPop'}
                          </span>
                        </button>

                        <a
                          href={OFFICIAL_LINKS.memberArchivePadlet}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="kp-btn kp-gloss rounded-[24px] bg-[#deb9d8]/95 px-4 py-4 sm:py-5 text-center flex items-center justify-center min-h-[78px]"
                        >
                          <span className="font-display font-bold text-lg sm:text-[21px] leading-[1.1] kp-title-flat-dark whitespace-pre-line">
                            {'Member\narchive'}
                          </span>
                        </a>

                        <a
                          href={OFFICIAL_LINKS.interviewForm}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="kp-btn kp-gloss rounded-[24px] bg-[#deb9d8]/95 px-4 py-4 sm:py-5 text-center flex items-center justify-center min-h-[78px]"
                        >
                          <span className="font-display font-bold text-lg sm:text-[21px] leading-[1.1] kp-title-flat-dark whitespace-pre-line">
                            {'interview\nform'}
                          </span>
                        </a>
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-3 mt-5">
                        <button
                          type="button"
                          onClick={handleEnterGame}
                          className="kp-btn kp-gloss rounded-2xl px-6 py-3 bg-[#f9f653] text-[#2a2452] font-display font-bold text-base inline-flex items-center gap-2 cursor-pointer"
                        >
                          <Gamepad2 size={20} strokeWidth={2.4} />
                          Play Flappy Fairy
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate('leaderboard')}
                          className="kp-btn kp-gloss rounded-2xl px-5 py-3 bg-[#37997b] text-white font-display font-bold text-base inline-flex items-center gap-2 cursor-pointer"
                        >
                          <Trophy size={18} strokeWidth={2.4} />
                          Leaderboard
                        </button>
                      </div>
                    </section>

                    {/* Team Carousel showcasing the 13 updated identities & Pinterest photos */}
                    <TeamCarousel soundMuted={soundMuted} />

                    {/* Member Profile & Arcade Mini-Board Split */}
                    <section className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-5 items-stretch">
                      <div className="rounded-[28px] kp-card bg-[#fbfaff] p-5 flex flex-col justify-between gap-4 kp-grid-paper">
                        <div>
                          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#847ec4]/20">
                            <span className="font-display font-bold text-lg text-[#2a2452]">
                              Holiday Sprite Profile
                            </span>
                            <CrownShape size={22} />
                          </div>

                          <div className="mt-4 flex items-center gap-4">
                            <FairyAvatar
                              customization={account?.customization ?? DEFAULT_CUSTOMIZATION}
                              size={88}
                              withFrame
                              frameBg="#d9ecff"
                            />
                            <div className="min-w-0 flex-1 space-y-1">
                              <h3 className="font-display font-bold text-2xl text-[#2a2452] leading-tight truncate">
                                {account ? account.nickname : 'Wandering Sprite'}
                              </h3>
                              <div className="text-xs font-bold text-[#ba3237]">
                                {account
                                  ? `${getBaseInfo(account.customization.base).label} · ${account.customization.hat}`
                                  : 'No profile saved yet'}
                              </div>
                              <p className="text-sm text-[#2a2452]/80 leading-snug">
                                {account
                                  ? account.tagline || 'Gliding through candy-cane skies!'
                                  : 'Name your sprite and pick a festive outfit to soar in Flappy Fairy.'}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#847ec4]/20">
                          <div className="font-mono text-xs font-bold text-[#2a2452] tabular-nums">
                            Best Score: {account?.bestScore ?? 0}
                          </div>
                          <button
                            type="button"
                            onClick={() => openProfileModal()}
                            className="kp-btn rounded-xl px-4 py-2 bg-[#deb9d8] text-[#2a2452] font-display font-bold text-xs cursor-pointer"
                          >
                            {account ? 'Edit Wardrobe' : 'Create Profile'}
                          </button>
                        </div>
                      </div>

                      <div className="rounded-[28px] kp-card kp-gloss bg-[#847ec4] p-5 text-white flex flex-col justify-between gap-4">
                        <div>
                          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/25">
                            <span className="font-display font-bold text-lg text-[#f9f653]">
                              High Score Board
                            </span>
                            <button
                              type="button"
                              onClick={() => navigate('leaderboard')}
                              className="text-xs underline underline-offset-4 hover:text-[#f9f653] cursor-pointer"
                            >
                              See All Scores
                            </button>
                          </div>

                          {topMiniBoard.length === 0 ? (
                            <div className="mt-4 rounded-2xl bg-white/15 p-5 text-center space-y-2">
                              <StarShape size={26} fill="#f9f653" className="mx-auto" />
                              <div className="font-display font-bold text-base">
                                Waiting for Our First High Flyer
                              </div>
                              <p className="text-xs sm:text-sm text-white/90">
                                Create a sprite profile and glide past peppermint gates to crown
                                the leaderboard!
                              </p>
                            </div>
                          ) : (
                            <div className="mt-4 space-y-2.5">
                              {topMiniBoard.map((entry, idx) => (
                                <div
                                  key={entry.id}
                                  className="rounded-2xl bg-[#fbfaff] text-[#2a2452] px-3 py-2 flex items-center justify-between gap-3 shadow-[0_4px_12px_rgba(34,28,72,0.14)]"
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <span className="w-7 h-7 rounded-full bg-[#f9f653] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                                      #{idx + 1}
                                    </span>
                                    <FairyAvatar customization={entry.customization} size={34} />
                                    <div className="min-w-0">
                                      <div className="font-display font-bold text-sm truncate">
                                        {entry.nickname}
                                      </div>
                                      <div className="text-[11px] text-[#2a2452]/70">
                                        {getBaseInfo(entry.customization.base).label}
                                      </div>
                                    </div>
                                  </div>
                                  <span className="font-mono font-bold text-lg text-[#ba3237] tabular-nums shrink-0">
                                    {entry.score}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={handleEnterGame}
                          className="kp-btn w-full rounded-xl py-2.5 bg-[#f9f653] text-[#2a2452] font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Gamepad2 size={17} strokeWidth={2.4} />
                          Enter Flappy Fairy
                        </button>
                      </div>
                    </section>
                  </>
                )}

                {view === 'about' && <AboutSection soundMuted={soundMuted} />}
                {view === 'socials' && <SocialsSection soundMuted={soundMuted} />}
                {view === 'game' && (
                  <FlappyFairyGame
                    account={account}
                    onOpenAccountModal={(reason) => openProfileModal(reason, true)}
                    onRecordScore={handleRecordScore}
                    soundMuted={soundMuted}
                    onToggleMute={() => setSoundMuted((m) => !m)}
                    skyTheme={skyTheme}
                    onToggleSkyTheme={() =>
                      setSkyTheme((t) => (t === 'winter' ? 'twilight' : 'winter'))
                    }
                    onGoLeaderboard={() => navigate('leaderboard')}
                  />
                )}
                {view === 'leaderboard' && (
                  <LeaderboardSection
                    entries={leaderboard}
                    account={account}
                    soundMuted={soundMuted}
                    onPlayNow={handleEnterGame}
                    onClearBoard={handleClearLeaderboard}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-8">
              <MusicBar soundMuted={soundMuted} />
            </div>
          </div>

          <div className="relative z-10">
            <ScallopedDivider color="#deb9d8" />
            <footer className="bg-[#deb9d8] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#2a2452]">
              <span className="font-bold">Kitzch Pop · All Original Assets Owned by Kitzch Pop</span>
              <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono">
                <a
                  href={OFFICIAL_LINKS.whatsappChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ba3237] transition-colors"
                >
                  WhatsApp
                </a>
                <a
                  href={OFFICIAL_LINKS.officialX}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ba3237] transition-colors"
                >
                  X @KitzchPop
                </a>
                <a
                  href={OFFICIAL_LINKS.memberArchivePadlet}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ba3237] transition-colors"
                >
                  Padlet
                </a>
                <a
                  href={OFFICIAL_LINKS.interviewForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ba3237] transition-colors"
                >
                  Interview Form
                </a>
              </div>
            </footer>
          </div>
        </main>
      </motion.div>

      <ProfileAccountModal
        open={profileModalOpen}
        onClose={() => {
          setProfileModalOpen(false);
          setGateReason(undefined);
        }}
        existingAccount={account}
        onSaveAccount={handleSaveAccount}
        soundMuted={soundMuted}
        gateReason={gateReason}
      />
    </div>
  );
}
