import React, { useMemo, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { getBaseInfo } from '../data/kitzchData';
import type { FairyBase, LeaderboardEntry, PlayerAccount } from '../types';
import { playClick } from '../utils/audio';
import { CrownShape, StarShape } from './CartoonShapes';
import { FairyAvatar } from './FairyAvatar';

interface LeaderboardSectionProps {
  entries: LeaderboardEntry[];
  account: PlayerAccount | null;
  soundMuted: boolean;
  onPlayNow: () => void;
  onClearBoard: () => void;
}

export const LeaderboardSection: React.FC<LeaderboardSectionProps> = ({
  entries,
  account,
  soundMuted,
  onPlayNow,
  onClearBoard,
}) => {
  const [filter, setFilter] = useState<'all' | FairyBase>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const ranked = useMemo(() => {
    const filtered =
      filter === 'all' ? entries : entries.filter((e) => e.customization.base === filter);
    return [...filtered].sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.starsCollected - a.starsCollected;
    });
  }, [entries, filter]);

  const top3 = ranked.slice(0, 3);

  return (
    <section className="space-y-5">
      <div className="rounded-[28px] kp-card bg-[#fbfaff] p-5 sm:p-6 kp-grid-paper">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono font-bold text-[#ba3237] mb-1">
              Hall of Wishes · Local Leaderboard
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#2a2452] leading-tight">
              High Score Leaderboard
            </h2>
            <p className="text-[15px] text-[#2a2452]/80 mt-1">
              Every sparkling flight is kept right here on your device alongside each sprite&apos;s
              holiday wardrobe.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                playClick(soundMuted);
                onPlayNow();
              }}
              className="kp-btn rounded-xl px-4 py-2 text-xs sm:text-sm font-display font-bold bg-[#f9f653] text-[#2a2452] cursor-pointer whitespace-nowrap"
            >
              Play Now
            </button>
            {entries.length > 0 && !confirmClear && (
              <button
                type="button"
                onClick={() => {
                  playClick(soundMuted);
                  setConfirmClear(true);
                }}
                aria-label="Clear leaderboard"
                className="kp-btn rounded-xl p-2 bg-[#f5e6f3] text-[#ba3237] cursor-pointer"
              >
                <Trash2 size={17} />
              </button>
            )}
            {confirmClear && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onClearBoard();
                    setConfirmClear(false);
                  }}
                  className="kp-btn rounded-xl px-3 py-1.5 text-xs font-display font-bold bg-[#ba3237] text-white cursor-pointer"
                >
                  Clear All
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="kp-btn rounded-xl px-3 py-1.5 text-xs font-display font-bold bg-white text-[#2a2452] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {(['all', 'cosmo', 'wanda', 'spark'] as const).map((key) => {
            const active = filter === key;
            const label = key === 'all' ? 'All Fairies' : getBaseInfo(key).label;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  playClick(soundMuted);
                  setFilter(key);
                }}
                className={`kp-btn rounded-xl px-3.5 py-1.5 text-xs font-display font-bold cursor-pointer whitespace-nowrap ${
                  active ? 'bg-[#847ec4] text-white' : 'bg-[#f5e6f3] text-[#2a2452]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {ranked.length === 0 ? (
        <div className="rounded-[26px] kp-card bg-[#fbfaff] p-10 text-center space-y-3">
          <div className="inline-flex justify-center">
            <CrownShape size={46} />
          </div>
          <h3 className="font-display font-bold text-2xl text-[#2a2452]">
            No Wishes Recorded Yet
          </h3>
          <p className="text-[15px] text-[#2a2452]/80 max-w-md mx-auto">
            Take flight past candy canes and ribbons to claim the very first crown upon this
            leaderboard!
          </p>
          <button
            type="button"
            onClick={onPlayNow}
            className="kp-btn rounded-xl px-6 py-2.5 bg-[#f9f653] text-[#2a2452] font-display font-bold text-sm cursor-pointer"
          >
            Start Flappy Fairy
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {top3.map((entry, idx) => {
              const podiumColors = ['#f9f653', '#deb9d8', '#d9ecff'];
              const isMe = account && entry.playerId === account.id;
              return (
                <div
                  key={entry.id}
                  className="rounded-[24px] kp-card kp-gloss p-4 flex items-center gap-3.5"
                  style={{ backgroundColor: podiumColors[idx] ?? '#fbfaff' }}
                >
                  <div className="relative shrink-0">
                    <FairyAvatar
                      customization={entry.customization}
                      size={64}
                      withFrame
                      frameBg="#fbfaff"
                    />
                    <div className="absolute -top-2 -left-2 w-7 h-7 rounded-full bg-[#ba3237] text-white font-mono font-bold text-xs flex items-center justify-center shadow-[0_3px_8px_rgba(42,36,82,0.25)]">
                      {idx + 1}
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-mono font-bold text-[#2a2452]/70">
                      {getBaseInfo(entry.customization.base).label}
                      {isMe ? ' · You' : ''}
                    </div>
                    <div className="font-display font-bold text-lg text-[#2a2452] truncate">
                      {entry.nickname}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-mono font-bold text-xl text-[#2a2452] tabular-nums">
                        {entry.score}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#2a2452]/75">
                        <StarShape size={13} fill="#fbfaff" /> {entry.starsCollected}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-[24px] kp-card bg-[#fbfaff] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#847ec4] text-white font-display text-sm">
                    <th className="py-3 px-4 w-16">Rank</th>
                    <th className="py-3 px-4">Player</th>
                    <th className="py-3 px-4">Fairy</th>
                    <th className="py-3 px-4 text-right">Stars</th>
                    <th className="py-3 px-4 text-right">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {ranked.map((entry, idx) => {
                    const isMe = account && entry.playerId === account.id;
                    return (
                      <tr
                        key={entry.id}
                        className={`border-b border-[#847ec4]/15 last:border-b-0 ${
                          isMe ? 'bg-[#fdfaa2]/55' : idx % 2 === 0 ? 'bg-white' : 'bg-[#f5e6f3]/35'
                        }`}
                      >
                        <td className="py-2.5 px-4 font-mono font-bold text-sm text-[#2a2452] tabular-nums">
                          #{idx + 1}
                        </td>
                        <td className="py-2.5 px-4">
                          <div className="flex items-center gap-2.5">
                            <FairyAvatar customization={entry.customization} size={34} />
                            <div className="min-w-0">
                              <div className="font-display font-bold text-sm text-[#2a2452] truncate">
                                {entry.nickname}
                                {isMe && (
                                  <span className="ml-1.5 font-mono text-[10px] text-[#ba3237]">
                                    (You)
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-[#2a2452]/65">
                                {new Date(entry.createdAt).toLocaleDateString('en-US', {
                                  day: '2-digit',
                                  month: 'short',
                                })}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-2.5 px-4 text-xs text-[#2a2452]/85 whitespace-nowrap">
                          {getBaseInfo(entry.customization.base).label} · {entry.customization.hat}
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono font-bold text-sm text-[#2a2452] tabular-nums">
                          {entry.starsCollected}
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono font-bold text-base text-[#ba3237] tabular-nums">
                          {entry.score}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </section>
  );
};
