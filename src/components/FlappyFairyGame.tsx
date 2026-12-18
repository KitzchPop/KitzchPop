import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Moon, Pause, Play, RotateCcw, Sun, Volume2, VolumeX } from 'lucide-react';
import { getBaseInfo } from '../data/kitzchData';
import type { FairyCustomization, PlayerAccount, SkyTheme } from '../types';
import { playClick, playFlap, playHit, playScore, playStar } from '../utils/audio';
import { CrownShape, SparkleShape, StarShape } from './CartoonShapes';
import { FairyAvatar } from './FairyAvatar';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';
type ObstacleKind = 'candy' | 'gift' | 'bauble';

interface Obstacle {
  x: number;
  width: number;
  gapY: number;
  gapHeight: number;
  kind: ObstacleKind;
  passed: boolean;
  starY: number | null;
  starCollected: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
  shape: 'star' | 'circle';
}

interface SnowflakeP {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
}

interface FlappyFairyGameProps {
  account: PlayerAccount | null;
  onOpenAccountModal: (reason?: string) => void;
  onRecordScore: (score: number, starsCollected: number) => void;
  soundMuted: boolean;
  onToggleMute: () => void;
  skyTheme: SkyTheme;
  onToggleSkyTheme: () => void;
  onGoLeaderboard: () => void;
}

const LOGICAL_W = 800;
const LOGICAL_H = 480;
const GROUND_H = 52;
const FAIRY_X = 190;
const GRAVITY = 1280;
const FLAP_VEL = -395;
const PIPE_SPEED = 230;
const PIPE_INTERVAL = 1.65;

function drawStarPolygon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  spikes: number,
  outerR: number,
  innerR: number
) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.lineTo(cx, cy - outerR);
  ctx.closePath();
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function drawFairyFlat(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  vy: number,
  wingPhase: number,
  custom: FairyCustomization
) {
  const base = getBaseInfo(custom.base);
  const tilt = Math.max(-0.42, Math.min(0.55, vy / 700));

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);

  // Flowing flat scarf tail
  const wave = Math.sin(wingPhase * 1.1) * 5;
  ctx.fillStyle = custom.scarfColor;
  ctx.beginPath();
  ctx.moveTo(-6, 8);
  ctx.quadraticCurveTo(-22, 10 + wave, -34, 4 - wave * 0.5);
  ctx.lineTo(-29, 15 - wave * 0.3);
  ctx.quadraticCurveTo(-18, 18 + wave * 0.6, -5, 16);
  ctx.closePath();
  ctx.fill();

  // Flat flapping wing
  const flap = Math.sin(wingPhase * 2.2) * 0.45;
  ctx.save();
  ctx.translate(-8, -2);
  ctx.rotate(-0.35 + flap);
  ctx.fillStyle =
    custom.wingStyle === 'frost'
      ? 'rgba(230,244,255,0.92)'
      : custom.wingStyle === 'ribbon'
        ? 'rgba(245,230,243,0.95)'
        : 'rgba(251,250,255,0.95)';
  ctx.beginPath();
  if (custom.wingStyle === 'frost') {
    ctx.moveTo(0, 0);
    ctx.lineTo(-26, -18);
    ctx.lineTo(-20, -2);
    ctx.lineTo(-28, 10);
    ctx.closePath();
  } else {
    ctx.ellipse(-14, -4, 15, 9, -0.25, 0, Math.PI * 2);
  }
  ctx.fill();
  ctx.restore();

  // Body
  ctx.fillStyle = base.outfitColor;
  drawRoundedRect(ctx, -11, 6, 22, 16, 7);
  ctx.fill();

  // Scarf collar
  ctx.fillStyle = custom.scarfColor;
  drawRoundedRect(ctx, -13, 3, 26, 8, 4);
  ctx.fill();

  // Head
  ctx.fillStyle = '#ffe4cf';
  ctx.beginPath();
  ctx.arc(0, -6, 17, 0, Math.PI * 2);
  ctx.fill();

  // Soft cheek
  ctx.fillStyle = '#deb9d8';
  ctx.beginPath();
  ctx.ellipse(5, -1, 4, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Clean eye
  ctx.fillStyle = '#fbfaff';
  ctx.beginPath();
  ctx.ellipse(7, -8, 4.8, 5.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2a2452';
  ctx.beginPath();
  ctx.arc(8.8, -8, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fbfaff';
  ctx.beginPath();
  ctx.arc(8, -9.5, 1, 0, Math.PI * 2);
  ctx.fill();

  // Smile
  ctx.strokeStyle = '#2a2452';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(6, -1.5, 4.8, 0.15 * Math.PI, 0.7 * Math.PI);
  ctx.stroke();

  // Hair swirl
  ctx.fillStyle = base.hairColor;
  ctx.beginPath();
  if (custom.base === 'cosmo') {
    ctx.moveTo(-16, -6);
    ctx.quadraticCurveTo(-18, -28, 2, -25);
    ctx.quadraticCurveTo(16, -28, 17, -11);
    ctx.quadraticCurveTo(6, -18, -2, -13);
    ctx.quadraticCurveTo(-11, -18, -16, -6);
  } else if (custom.base === 'wanda') {
    ctx.moveTo(-18, -2);
    ctx.quadraticCurveTo(-24, -27, 4, -26);
    ctx.quadraticCurveTo(18, -24, 17, -11);
    ctx.quadraticCurveTo(4, -18, -5, -12);
    ctx.quadraticCurveTo(-12, -10, -18, -2);
  } else {
    ctx.moveTo(-16, -7);
    ctx.lineTo(-14, -24);
    ctx.lineTo(-5, -18);
    ctx.lineTo(2, -28);
    ctx.lineTo(9, -18);
    ctx.lineTo(17, -21);
    ctx.lineTo(16, -9);
    ctx.quadraticCurveTo(4, -17, -16, -7);
  }
  ctx.closePath();
  ctx.fill();

  // Soft glossy hair highlight
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.beginPath();
  ctx.ellipse(-4, -19, 6, 2.2, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Hat
  if (custom.hat === 'crown') {
    ctx.fillStyle = '#f9f653';
    ctx.beginPath();
    ctx.moveTo(-9, -22);
    ctx.lineTo(-12, -35);
    ctx.lineTo(-4, -29);
    ctx.lineTo(1, -39);
    ctx.lineTo(6, -29);
    ctx.lineTo(13, -35);
    ctx.lineTo(10, -22);
    ctx.closePath();
    ctx.fill();
  } else if (custom.hat === 'santa') {
    ctx.fillStyle = '#ba3237';
    ctx.beginPath();
    ctx.moveTo(-14, -19);
    ctx.quadraticCurveTo(-2, -39, 18, -26);
    ctx.lineTo(12, -19);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fbfaff';
    drawRoundedRect(ctx, -15, -23, 30, 7, 3.5);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(19, -25, 4.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (custom.hat === 'elf') {
    ctx.fillStyle = '#37997b';
    ctx.beginPath();
    ctx.moveTo(-13, -19);
    ctx.lineTo(4, -39);
    ctx.lineTo(17, -24);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f9f653';
    drawRoundedRect(ctx, -14, -22, 28, 5, 2.5);
    ctx.fill();
    ctx.fillStyle = '#ba3237';
    ctx.beginPath();
    ctx.arc(17, -24, 4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#c88d5b';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-8, -21);
    ctx.lineTo(-14, -36);
    ctx.moveTo(-11, -29);
    ctx.lineTo(-19, -32);
    ctx.moveTo(6, -21);
    ctx.lineTo(12, -36);
    ctx.moveTo(9, -29);
    ctx.lineTo(17, -32);
    ctx.stroke();
    ctx.fillStyle = '#ba3237';
    ctx.beginPath();
    ctx.arc(-1, -22, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Magic wand
  ctx.lineWidth = 3.4;
  ctx.strokeStyle = '#2a2452';
  ctx.beginPath();
  ctx.moveTo(10, 9);
  ctx.lineTo(29, -8);
  ctx.stroke();

  if (custom.wandTip === 'heart') {
    ctx.fillStyle = '#deb9d8';
    ctx.beginPath();
    ctx.arc(28, -12, 4.5, 0, Math.PI * 2);
    ctx.arc(34, -12, 4.5, 0, Math.PI * 2);
    ctx.moveTo(24, -10);
    ctx.lineTo(31, -3);
    ctx.lineTo(38, -10);
    ctx.closePath();
    ctx.fill();
  } else if (custom.wandTip === 'bauble') {
    ctx.fillStyle = '#ba3237';
    ctx.beginPath();
    ctx.arc(31, -10, 7, 0, Math.PI * 2);
    ctx.fill();
  } else if (custom.wandTip === 'snowflake') {
    ctx.fillStyle = '#d9ecff';
    drawStarPolygon(ctx, 31, -10, 6, 8.5, 4);
    ctx.fill();
  } else {
    ctx.fillStyle = '#f9f653';
    drawStarPolygon(ctx, 31, -10, 5, 9, 4.2);
    ctx.fill();
  }

  ctx.restore();
}

function drawObstacleFlat(ctx: CanvasRenderingContext2D, obs: Obstacle, playH: number) {
  const topH = obs.gapY;
  const botY = obs.gapY + obs.gapHeight;
  const botH = playH - botY;
  const { x, width, kind } = obs;

  const paintPillar = (py: number, ph: number, isTop: boolean) => {
    if (ph <= 0) return;

    if (kind === 'candy') {
      ctx.save();
      drawRoundedRect(ctx, x, py, width, ph, 14);
      ctx.clip();
      ctx.fillStyle = '#fbfaff';
      ctx.fillRect(x, py, width, ph);
      ctx.fillStyle = '#ba3237';
      for (let sy = py - width; sy < py + ph + width; sy += 26) {
        ctx.beginPath();
        ctx.moveTo(x - 10, sy);
        ctx.lineTo(x + width + 10, sy + 20);
        ctx.lineTo(x + width + 10, sy + 32);
        ctx.lineTo(x - 10, sy + 12);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.fillRect(x + 8, py, 9, ph);
      ctx.fillStyle = 'rgba(42,36,82,0.08)';
      ctx.fillRect(x + width - 12, py, 12, ph);
      ctx.restore();

      const capY = isTop ? py + ph - 17 : py;
      ctx.fillStyle = '#f9f653';
      drawRoundedRect(ctx, x - 5, capY, width + 10, 17, 8);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      drawRoundedRect(ctx, x - 1, capY + 3, width + 2, 4, 2);
      ctx.fill();
    } else if (kind === 'gift') {
      ctx.fillStyle = isTop ? '#847ec4' : '#37997b';
      drawRoundedRect(ctx, x, py, width, ph, 10);
      ctx.fill();

      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      ctx.fillRect(x + 6, py, 10, ph);

      ctx.fillStyle = '#f9f653';
      ctx.fillRect(x + width / 2 - 6, py, 12, ph);

      for (let gy = py + 50; gy < py + ph - 20; gy += 62) {
        ctx.fillStyle = isTop ? '#deb9d8' : '#ba3237';
        ctx.fillRect(x, gy, width, 9);
      }

      const capY = isTop ? py + ph - 20 : py;
      ctx.fillStyle = isTop ? '#ba3237' : '#deb9d8';
      drawRoundedRect(ctx, x - 6, capY, width + 12, 20, 8);
      ctx.fill();
      ctx.fillStyle = '#f9f653';
      ctx.beginPath();
      ctx.ellipse(x + width / 2 - 9, isTop ? capY + 20 : capY, 9, 5.5, -0.3, 0, Math.PI * 2);
      ctx.ellipse(x + width / 2 + 9, isTop ? capY + 20 : capY, 9, 5.5, 0.3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const cx = x + width / 2;
      if (isTop) {
        ctx.fillStyle = '#f9f653';
        ctx.fillRect(cx - 3.5, py, 7, Math.max(0, ph - 32));
        const bulbR = width / 2 + 2;
        const bulbCy = Math.max(py + bulbR, py + ph - bulbR);
        ctx.fillStyle = '#ba3237';
        ctx.beginPath();
        ctx.arc(cx, bulbCy, bulbR, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f9f653';
        ctx.fillRect(cx - bulbR + 5, bulbCy - 4, (bulbR - 5) * 2, 8);
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.arc(cx - 10, bulbCy - 12, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f9f653';
        drawRoundedRect(ctx, cx - 10, bulbCy - bulbR - 7, 20, 9, 3);
        ctx.fill();
      } else {
        ctx.fillStyle = '#37997b';
        drawRoundedRect(ctx, x, py, width, ph, 12);
        ctx.fill();
        ctx.strokeStyle = '#f9f653';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        for (let ty = py + 24; ty < py + ph; ty += 36) {
          ctx.beginPath();
          ctx.moveTo(x + 6, ty);
          ctx.quadraticCurveTo(cx, ty + 14, x + width - 6, ty);
          ctx.stroke();
        }
        ctx.fillStyle = '#deb9d8';
        drawRoundedRect(ctx, x - 5, py, width + 10, 15, 7);
        ctx.fill();
      }
    }
  };

  paintPillar(0, topH, true);
  paintPillar(botY, botH, false);
}

export const FlappyFairyGame: React.FC<FlappyFairyGameProps> = ({
  account,
  onOpenAccountModal,
  onRecordScore,
  soundMuted,
  onToggleMute,
  skyTheme,
  onToggleSkyTheme,
  onGoLeaderboard,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [score, setScore] = useState(0);
  const [stars, setStars] = useState(0);
  const [isNewBest, setIsNewBest] = useState(false);

  const stateRef = useRef<GameState>('TITLE_MENU');
  const fairyYRef = useRef(LOGICAL_H * 0.42);
  const fairyVyRef = useRef(0);
  const obstaclesRef = useRef<Obstacle[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const snowRef = useRef<SnowflakeP[]>([]);
  const spawnTimerRef = useRef(0);
  const scoreRef = useRef(0);
  const starsRef = useRef(0);
  const wingPhaseRef = useRef(0);
  const scrollRef = useRef(0);
  const mutedRef = useRef(soundMuted);
  const skyRef = useRef(skyTheme);
  const accountRef = useRef(account);
  const recordScoreRef = useRef(onRecordScore);

  useEffect(() => {
    mutedRef.current = soundMuted;
  }, [soundMuted]);

  useEffect(() => {
    skyRef.current = skyTheme;
  }, [skyTheme]);

  useEffect(() => {
    accountRef.current = account;
  }, [account]);

  useEffect(() => {
    recordScoreRef.current = onRecordScore;
  }, [onRecordScore]);

  useEffect(() => {
    snowRef.current = Array.from({ length: 42 }, () => ({
      x: Math.random() * LOGICAL_W,
      y: Math.random() * (LOGICAL_H - GROUND_H),
      r: 2 + Math.random() * 3.5,
      speed: 24 + Math.random() * 38,
      drift: (Math.random() - 0.5) * 20,
    }));
  }, []);

  const spawnBurst = useCallback((x: number, y: number, color: string, count = 8) => {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 60 + Math.random() * 120;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20,
        size: 4 + Math.random() * 5,
        life: 0,
        maxLife: 0.42 + Math.random() * 0.25,
        color,
        shape: i % 2 === 0 ? 'star' : 'circle',
      });
    }
  }, []);

  const resetWorld = useCallback(() => {
    fairyYRef.current = LOGICAL_H * 0.42;
    fairyVyRef.current = 0;
    obstaclesRef.current = [];
    particlesRef.current = [];
    spawnTimerRef.current = 0.65;
    scoreRef.current = 0;
    starsRef.current = 0;
    setScore(0);
    setStars(0);
    setIsNewBest(false);
  }, []);

  const startGame = useCallback(() => {
    if (!accountRef.current) {
      onOpenAccountModal('Create a member profile first to soar and save your high score.');
      return;
    }
    resetWorld();
    stateRef.current = 'PLAYING';
    setGameState('PLAYING');
    fairyVyRef.current = FLAP_VEL * 0.85;
    playFlap(mutedRef.current);
  }, [onOpenAccountModal, resetWorld]);

  const flap = useCallback(() => {
    if (!accountRef.current) {
      onOpenAccountModal('Create a member profile first to take flight and enter the leaderboard!');
      return;
    }
    if (stateRef.current === 'TITLE_MENU' || stateRef.current === 'GAME_OVER') {
      startGame();
      return;
    }
    if (stateRef.current === 'PAUSED') return;
    fairyVyRef.current = FLAP_VEL;
    playFlap(mutedRef.current);
    spawnBurst(FAIRY_X - 8, fairyYRef.current + 4, '#f9f653', 5);
  }, [onOpenAccountModal, startGame, spawnBurst]);

  const togglePause = useCallback(() => {
    if (stateRef.current === 'PLAYING') {
      playClick(mutedRef.current);
      stateRef.current = 'PAUSED';
      setGameState('PAUSED');
    } else if (stateRef.current === 'PAUSED') {
      playClick(mutedRef.current);
      stateRef.current = 'PLAYING';
      setGameState('PLAYING');
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        flap();
      } else if (e.code === 'KeyP') {
        togglePause();
      } else if (e.code === 'KeyR' && stateRef.current !== 'TITLE_MENU') {
        startGame();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [flap, togglePause, startGame]);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const triggerGameOver = () => {
      if (stateRef.current === 'GAME_OVER') return;
      stateRef.current = 'GAME_OVER';
      setGameState('GAME_OVER');
      playHit(mutedRef.current);
      spawnBurst(FAIRY_X, fairyYRef.current, '#ba3237', 12);
      const finalScore = scoreRef.current;
      const finalStars = starsRef.current;
      if (accountRef.current && finalScore > accountRef.current.bestScore) {
        setIsNewBest(true);
      }
      if (accountRef.current && (finalScore > 0 || finalStars > 0)) {
        recordScoreRef.current(finalScore, finalStars);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.035, (now - lastTime) / 1000);
      lastTime = now;

      const canvas = canvasRef.current;
      if (!canvas) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const playH = LOGICAL_H - GROUND_H;
      const state = stateRef.current;

      if (state === 'PLAYING') {
        wingPhaseRef.current += dt * 7;
        scrollRef.current += PIPE_SPEED * dt;
        fairyVyRef.current += GRAVITY * dt;
        fairyYRef.current += fairyVyRef.current * dt;

        if (fairyYRef.current < 24) {
          fairyYRef.current = 24;
          fairyVyRef.current = 0;
        }
        if (fairyYRef.current > playH - 22) {
          fairyYRef.current = playH - 22;
          triggerGameOver();
        }

        spawnTimerRef.current -= dt;
        if (spawnTimerRef.current <= 0) {
          spawnTimerRef.current = PIPE_INTERVAL;
          const kinds: ObstacleKind[] = ['candy', 'gift', 'bauble'];
          const kind = kinds[Math.floor(Math.random() * kinds.length)];
          const gapHeight = 148;
          const minTop = 58;
          const maxTop = playH - gapHeight - 58;
          const gapY = minTop + Math.random() * Math.max(20, maxTop - minTop);
          obstaclesRef.current.push({
            x: LOGICAL_W + 40,
            width: 62,
            gapY,
            gapHeight,
            kind,
            passed: false,
            starY: Math.random() > 0.25 ? gapY + gapHeight / 2 : null,
            starCollected: false,
          });
        }

        const fairyR = 16;
        obstaclesRef.current.forEach((obs) => {
          obs.x -= PIPE_SPEED * dt;

          if (!obs.passed && obs.x + obs.width < FAIRY_X - fairyR) {
            obs.passed = true;
            scoreRef.current += 1;
            setScore(scoreRef.current);
            playScore(mutedRef.current);
          }

          if (obs.starY !== null && !obs.starCollected) {
            const sx = obs.x + obs.width / 2;
            const sy = obs.starY;
            if (Math.hypot(FAIRY_X - sx, fairyYRef.current - sy) < 34) {
              obs.starCollected = true;
              starsRef.current += 1;
              scoreRef.current += 1;
              setStars(starsRef.current);
              setScore(scoreRef.current);
              playStar(mutedRef.current);
              spawnBurst(sx, sy, '#f9f653', 10);
            }
          }

          const hitX = FAIRY_X + fairyR > obs.x + 5 && FAIRY_X - fairyR < obs.x + obs.width - 5;
          if (hitX && (fairyYRef.current - fairyR < obs.gapY || fairyYRef.current + fairyR > obs.gapY + obs.gapHeight)) {
            triggerGameOver();
          }
        });
        obstaclesRef.current = obstaclesRef.current.filter((o) => o.x + o.width > -40);
      } else if (state === 'TITLE_MENU') {
        wingPhaseRef.current += dt * 4.5;
        scrollRef.current += 48 * dt;
        fairyYRef.current = LOGICAL_H * 0.42 + Math.sin(wingPhaseRef.current * 0.8) * 14;
      }

      if (state !== 'PAUSED') {
        snowRef.current.forEach((s) => {
          s.y += s.speed * dt;
          s.x += (s.drift - (state === 'PLAYING' ? 28 : 8)) * dt;
          if (s.y > playH) {
            s.y = -6;
            s.x = Math.random() * LOGICAL_W;
          }
          if (s.x < -10) s.x = LOGICAL_W + 6;
          if (s.x > LOGICAL_W + 10) s.x = -6;
        });

        particlesRef.current.forEach((p) => {
          p.life += dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 200 * dt;
        });
        particlesRef.current = particlesRef.current.filter((p) => p.life < p.maxLife);
      }

      // ===== FLAT ART SKY BACKGROUND =====
      const isTwilight = skyRef.current === 'twilight';
      const grad = ctx.createLinearGradient(0, 0, 0, playH);
      if (isTwilight) {
        grad.addColorStop(0, '#1e193d');
        grad.addColorStop(0.55, '#534994');
        grad.addColorStop(1, '#847ec4');
      } else {
        grad.addColorStop(0, '#537cb0');
        grad.addColorStop(0.55, '#79a6d6');
        grad.addColorStop(1, '#d9ecff');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, LOGICAL_W, playH);

      // Flying / background stars
      ctx.fillStyle = isTwilight ? '#f9f653' : 'rgba(249,246,83,0.85)';
      const bgStars = [
        [80, 60, 10],
        [240, 95, 7],
        [430, 54, 12],
        [610, 82, 8],
        [720, 130, 11],
        [150, 160, 6],
        [520, 145, 7],
      ];
      bgStars.forEach(([sx, sy, sr]) => {
        const px = (((sx - scrollRef.current * 0.14) % LOGICAL_W) + LOGICAL_W) % LOGICAL_W;
        drawStarPolygon(ctx, px, sy, 5, sr, sr * 0.44);
        ctx.fill();
      });

      // Soft flat distant hills
      ctx.fillStyle = isTwilight ? '#2d245d' : 'rgba(132,126,196,0.55)';
      ctx.beginPath();
      ctx.moveTo(0, playH);
      for (let hx = 0; hx <= LOGICAL_W + 40; hx += 40) {
        const hy =
          playH -
          54 -
          Math.sin((hx + scrollRef.current * 0.25) * 0.01) * 26 -
          Math.cos((hx + scrollRef.current * 0.18) * 0.018) * 14;
        ctx.lineTo(hx, hy);
      }
      ctx.lineTo(LOGICAL_W, playH);
      ctx.closePath();
      ctx.fill();

      // Soft flat snow cloud hills
      ctx.fillStyle = isTwilight ? '#43387d' : '#fbfaff';
      ctx.beginPath();
      ctx.moveTo(0, playH);
      for (let hx = 0; hx <= LOGICAL_W + 60; hx += 60) {
        const hy = playH - 22 - Math.abs(Math.sin((hx + scrollRef.current * 0.45) * 0.016)) * 22;
        ctx.quadraticCurveTo(hx - 30, hy - 14, hx, hy);
      }
      ctx.lineTo(LOGICAL_W, playH);
      ctx.closePath();
      ctx.fill();

      // Snowflakes
      ctx.fillStyle = isTwilight ? '#deb9d8' : 'rgba(255,255,255,0.9)';
      snowRef.current.forEach((s) => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Obstacles & collectible wish stars
      obstaclesRef.current.forEach((obs) => {
        drawObstacleFlat(ctx, obs, playH);
        if (obs.starY !== null && !obs.starCollected) {
          const sx = obs.x + obs.width / 2;
          const bob = Math.sin(wingPhaseRef.current + obs.x * 0.05) * 5;
          ctx.fillStyle = '#f9f653';
          drawStarPolygon(ctx, sx, obs.starY + bob, 5, 14, 6.2);
          ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.45)';
          drawStarPolygon(ctx, sx - 1.5, obs.starY + bob - 2, 5, 6, 2.5);
          ctx.fill();
        }
      });

      // Particles
      particlesRef.current.forEach((p) => {
        const alpha = Math.max(0, 1 - p.life / p.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        if (p.shape === 'star') {
          drawStarPolygon(ctx, p.x, p.y, 4, p.size, p.size * 0.4);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      // Player fairy
      const activeCustom: FairyCustomization = accountRef.current?.customization ?? {
        base: 'cosmo',
        hat: 'santa',
        scarfColor: '#ba3237',
        wandTip: 'star',
        wingStyle: 'classic',
        accentColor: '#f9f653',
      };
      drawFairyFlat(
        ctx,
        FAIRY_X,
        fairyYRef.current,
        fairyVyRef.current,
        wingPhaseRef.current,
        activeCustom
      );

      // Ground candy strip
      ctx.fillStyle = '#37997b';
      ctx.fillRect(0, playH, LOGICAL_W, GROUND_H);
      const dashW = 48;
      const offset = scrollRef.current % (dashW * 2);
      ctx.fillStyle = '#fbfaff';
      for (let gx = -dashW * 2; gx < LOGICAL_W + dashW * 2; gx += dashW * 2) {
        ctx.fillRect(gx - offset, playH + 6, dashW, 11);
      }
      ctx.fillStyle = '#ba3237';
      for (let gx = -dashW; gx < LOGICAL_W + dashW * 2; gx += dashW * 2) {
        ctx.fillRect(gx - offset, playH + 6, dashW, 11);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [spawnBurst]);

  return (
    <section className="space-y-4">
      <div className="rounded-[24px] kp-card bg-[#fbfaff] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {account ? (
            <FairyAvatar customization={account.customization} size={46} withFrame frameBg="#d9ecff" />
          ) : (
            <div className="w-12 h-12 rounded-2xl bg-[#f9f653] flex items-center justify-center shrink-0 shadow-[0_4px_10px_rgba(42,36,82,0.12)]">
              <CrownShape size={26} />
            </div>
          )}
          <div className="min-w-0">
            <div className="font-display font-bold text-lg text-[#2a2452] leading-tight truncate">
              Flappy Fairy Christmas
            </div>
            <div className="text-xs text-[#2a2452]/75 truncate">
              {account
                ? `${account.nickname} · Best ${account.bestScore}`
                : 'No profile yet · Sign in to fly'}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="rounded-xl bg-[#f9f653] px-3 py-1.5 font-mono text-sm font-bold text-[#2a2452] tabular-nums shadow-[0_3px_8px_rgba(42,36,82,0.1)]">
            Score {score}
          </div>
          <div className="rounded-xl bg-[#deb9d8] px-3 py-1.5 font-mono text-sm font-bold text-[#2a2452] tabular-nums flex items-center gap-1.5 shadow-[0_3px_8px_rgba(42,36,82,0.1)]">
            <StarShape size={15} fill="#f9f653" />
            {stars}
          </div>
          <button
            type="button"
            onClick={() => {
              playClick(soundMuted);
              onToggleSkyTheme();
            }}
            aria-label="Toggle sky theme"
            className="kp-btn rounded-xl px-3 py-1.5 text-xs font-display font-bold bg-[#847ec4] text-white flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            {skyTheme === 'winter' ? <Moon size={15} /> : <Sun size={15} />}
            {skyTheme === 'winter' ? 'Twilight' : 'Winter'}
          </button>
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={soundMuted ? 'Unmute audio' : 'Mute audio'}
            className="kp-btn rounded-xl p-2 bg-[#f5e6f3] text-[#2a2452] cursor-pointer"
          >
            {soundMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
        </div>
      </div>

      <div className="rounded-[28px] kp-window bg-white/40 backdrop-blur-sm p-2 sm:p-3 relative overflow-hidden">
        <div className="relative w-full aspect-[5/3] rounded-[22px] overflow-hidden bg-[#537cb0] select-none touch-manipulation">
          <canvas
            ref={canvasRef}
            width={LOGICAL_W}
            height={LOGICAL_H}
            onPointerDown={(e) => {
              e.preventDefault();
              flap();
            }}
            className="w-full h-full block cursor-pointer"
            aria-label="Flappy Fairy Christmas game canvas"
          />

          {gameState === 'TITLE_MENU' && (
            <div className="absolute inset-0 bg-[#2a2452]/25 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 text-center">
              <div className="rounded-[28px] kp-card bg-[#fbfaff]/95 px-6 py-5 max-w-md w-full space-y-3">
                <div className="inline-flex items-center justify-center gap-2">
                  <SparkleShape size={20} fill="#ba3237" />
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#2a2452]">
                    {account ? 'Ready to Fly?' : 'Member Profile Needed'}
                  </h3>
                  <SparkleShape size={20} fill="#37997b" />
                </div>
                <p className="text-[15px] text-[#2a2452]/85 leading-relaxed">
                  {account
                    ? 'Tap the sky or press Space to glide past candy canes, wrapped gifts, and holiday ornaments. Catch golden stars for bonus points.'
                    : 'Choose a nickname and dress up your holiday fairy so every twinkling flight lands on the leaderboard.'}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                  {account ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        startGame();
                      }}
                      className="kp-btn rounded-xl px-6 py-2.5 bg-[#f9f653] text-[#2a2452] font-display font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Play size={16} strokeWidth={2.4} />
                      Start Game
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenAccountModal('Create a quick member profile to play Flappy Fairy and save your score.');
                      }}
                      className="kp-btn rounded-xl px-6 py-2.5 bg-[#f9f653] text-[#2a2452] font-display font-bold text-sm cursor-pointer"
                    >
                      Create Profile & Play
                    </button>
                  )}
                  {account && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenAccountModal();
                      }}
                      className="kp-btn rounded-xl px-4 py-2.5 bg-[#deb9d8] text-[#2a2452] font-display font-bold text-sm cursor-pointer"
                    >
                      Edit Fairy
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {gameState === 'PAUSED' && (
            <div className="absolute inset-0 bg-[#2a2452]/40 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 text-center">
              <div className="rounded-[24px] kp-card bg-[#fbfaff] px-7 py-5 space-y-3">
                <h3 className="font-display font-bold text-2xl text-[#2a2452]">Paused</h3>
                <div className="flex items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={togglePause}
                    className="kp-btn rounded-xl px-5 py-2 bg-[#f9f653] text-[#2a2452] font-display font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Play size={15} />
                    Resume
                  </button>
                  <button
                    type="button"
                    onClick={startGame}
                    className="kp-btn rounded-xl px-5 py-2 bg-[#deb9d8] text-[#2a2452] font-display font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw size={15} />
                    Restart
                  </button>
                </div>
              </div>
            </div>
          )}

          {gameState === 'GAME_OVER' && (
            <div className="absolute inset-0 bg-[#2a2452]/45 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 text-center">
              <div className="rounded-[28px] kp-card bg-[#fbfaff] px-6 py-5 max-w-sm w-full space-y-3">
                {isNewBest && (
                  <div className="text-xs font-mono font-bold text-[#ba3237]">
                    New Personal Best!
                  </div>
                )}
                <h3 className="font-display font-bold text-3xl text-[#2a2452] leading-none">
                  Oh dear! Bumped an Ornament
                </h3>
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <div className="rounded-xl bg-[#f9f653] p-2.5">
                    <div className="text-[11px] text-[#2a2452]/75">Final Score</div>
                    <div className="font-mono font-bold text-2xl text-[#2a2452] tabular-nums">
                      {score}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#deb9d8] p-2.5">
                    <div className="text-[11px] text-[#2a2452]/75">Stars</div>
                    <div className="font-mono font-bold text-2xl text-[#2a2452] tabular-nums">
                      {stars}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={startGame}
                    className="kp-btn rounded-xl px-5 py-2.5 bg-[#37997b] text-white font-display font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw size={15} />
                    Play Again
                  </button>
                  <button
                    type="button"
                    onClick={onGoLeaderboard}
                    className="kp-btn rounded-xl px-4 py-2.5 bg-[#f5e6f3] text-[#2a2452] font-display font-bold text-sm cursor-pointer"
                  >
                    Leaderboard
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={gameState === 'PLAYING' ? togglePause : startGame}
            className="kp-btn rounded-xl px-4 py-2 bg-[#f9f653] text-[#2a2452] font-display font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 cursor-pointer"
          >
            {gameState === 'PLAYING' ? (
              <>
                <Pause size={15} /> Pause
              </>
            ) : (
              <>
                <Play size={15} /> Start
              </>
            )}
          </button>
          <button
            type="button"
            onClick={startGame}
            className="kp-btn rounded-xl px-4 py-2 bg-[#deb9d8] text-[#2a2452] font-display font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw size={15} /> Restart
          </button>
        </div>

        <div className="text-xs text-white/95 drop-shadow-[0_1px_4px_rgba(42,36,82,0.2)]">
          Controls: Tap or Click · Space / Up Arrow · P Pause · R Restart
        </div>
      </div>
    </section>
  );
};
