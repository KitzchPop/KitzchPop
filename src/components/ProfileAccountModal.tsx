import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  DEFAULT_CUSTOMIZATION,
  FAIRY_BASES,
  HAT_OPTIONS,
  SCARF_COLORS,
  WAND_OPTIONS,
  WING_OPTIONS,
} from '../data/kitzchData';
import type { FairyCustomization, PlayerAccount } from '../types';
import { playClick } from '../utils/audio';
import { CrownShape, SparkleShape } from './CartoonShapes';
import { FairyAvatar } from './FairyAvatar';

interface ProfileAccountModalProps {
  open: boolean;
  onClose: () => void;
  existingAccount: PlayerAccount | null;
  onSaveAccount: (nickname: string, tagline: string, customization: FairyCustomization) => void;
  soundMuted: boolean;
  gateReason?: string;
}

export const ProfileAccountModal: React.FC<ProfileAccountModalProps> = ({
  open,
  onClose,
  existingAccount,
  onSaveAccount,
  soundMuted,
  gateReason,
}) => {
  const [nickname, setNickname] = useState(existingAccount?.nickname ?? '');
  const [tagline, setTagline] = useState(existingAccount?.tagline ?? '');
  const [custom, setCustom] = useState<FairyCustomization>(
    existingAccount?.customization ?? DEFAULT_CUSTOMIZATION
  );
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setNickname(existingAccount?.nickname ?? '');
      setTagline(existingAccount?.tagline ?? '');
      setCustom(existingAccount?.customization ?? DEFAULT_CUSTOMIZATION);
      setError('');
    }
  }, [open, existingAccount]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nickname.trim();
    if (cleaned.length < 2) {
      setError('Please choose a name with at least 2 letters.');
      return;
    }
    if (cleaned.length > 22) {
      setError('Names may be up to 22 letters long.');
      return;
    }
    playClick(soundMuted);
    onSaveAccount(cleaned, tagline.trim(), custom);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2a2452]/55 backdrop-blur-[4px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] kp-window bg-[#fbfaff] relative">
        <div className="bg-[#deb9d8] kp-gloss px-5 py-3.5 flex items-center justify-between gap-3 sticky top-0 z-10 border-b border-white/60">
          <div className="flex items-center gap-2 min-w-0">
            <CrownShape size={24} />
            <h2
              id="profile-modal-title"
              className="font-display font-bold text-lg sm:text-xl text-[#2a2452] truncate"
            >
              {existingAccount ? 'Dress Your Holiday Sprite' : 'Create Member Profile'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              playClick(soundMuted);
              onClose();
            }}
            aria-label="Close modal"
            className="kp-btn w-9 h-9 rounded-xl bg-[#f9f653] text-[#2a2452] flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5">
          {gateReason && (
            <div className="rounded-2xl bg-[#fdfaa2] px-4 py-2.5 text-sm text-[#2a2452] flex items-center gap-2.5">
              <SparkleShape size={18} fill="#ba3237" />
              <span>{gateReason}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-5 items-stretch">
            <div className="rounded-3xl bg-gradient-to-b from-[#537cb0] to-[#847ec4] p-4 flex flex-col items-center justify-center text-center relative overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]">
              <div className="absolute top-3 left-3 opacity-90">
                <SparkleShape size={17} fill="#f9f653" />
              </div>
              <div className="absolute bottom-3 right-3 opacity-90">
                <SparkleShape size={15} fill="#deb9d8" />
              </div>
              <div className="kp-float">
                <FairyAvatar customization={custom} size={126} />
              </div>
              <div className="mt-2 font-display font-bold text-[#f9f653] text-lg leading-tight break-words max-w-full">
                {nickname.trim() || 'Your Name'}
              </div>
              <div className="text-xs text-white/95 mt-0.5 truncate max-w-full">
                {FAIRY_BASES.find((b) => b.id === custom.base)?.label} ·{' '}
                {HAT_OPTIONS.find((h) => h.id === custom.hat)?.label}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="member-nickname"
                  className="block font-display font-semibold text-sm text-[#2a2452] mb-1.5"
                >
                  Nickname <span className="text-[#ba3237]">*</span>
                </label>
                <input
                  id="member-nickname"
                  type="text"
                  maxLength={22}
                  value={nickname}
                  onChange={(e) => {
                    setNickname(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Snowbell, Starlight, Sugarplum..."
                  className="w-full rounded-xl border border-[#847ec4]/35 bg-white px-3.5 py-2.5 text-[#2a2452] placeholder:text-[#847ec4]/65 shadow-[inset_0_1px_3px_rgba(42,36,82,0.06)] focus:outline-none focus:ring-2 focus:ring-[#847ec4]"
                />
                {error && <p className="mt-1.5 text-xs font-bold text-[#ba3237]">{error}</p>}
              </div>

              <div>
                <label
                  htmlFor="member-tagline"
                  className="block font-display font-semibold text-sm text-[#2a2452] mb-1.5"
                >
                  Short Bio (optional)
                </label>
                <input
                  id="member-tagline"
                  type="text"
                  maxLength={40}
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="Drifting on candy-cane wishes..."
                  className="w-full rounded-xl border border-[#847ec4]/35 bg-white px-3.5 py-2.5 text-sm text-[#2a2452] placeholder:text-[#847ec4]/65 shadow-[inset_0_1px_3px_rgba(42,36,82,0.06)] focus:outline-none focus:ring-2 focus:ring-[#847ec4]"
                />
              </div>

              <div>
                <div className="font-display font-semibold text-sm text-[#2a2452] mb-1.5">
                  Choose Your Fairy
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {FAIRY_BASES.map((base) => {
                    const active = custom.base === base.id;
                    return (
                      <button
                        key={base.id}
                        type="button"
                        onClick={() => {
                          playClick(soundMuted);
                          setCustom((prev) => ({ ...prev, base: base.id }));
                        }}
                        className={`kp-btn rounded-xl py-2 px-2 text-xs font-display font-bold cursor-pointer whitespace-nowrap ${
                          active ? 'bg-[#f9f653] text-[#2a2452]' : 'bg-[#f5e6f3] text-[#2a2452]'
                        }`}
                      >
                        <span
                          className="inline-block w-2.5 h-2.5 rounded-full mr-1.5 align-middle"
                          style={{ backgroundColor: base.hairColor }}
                        />
                        {base.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div>
              <div className="font-display font-semibold text-sm text-[#2a2452] mb-1.5">
                Headgear
              </div>
              <div className="grid grid-cols-2 gap-2">
                {HAT_OPTIONS.map((hat) => {
                  const active = custom.hat === hat.id;
                  return (
                    <button
                      key={hat.id}
                      type="button"
                      onClick={() => {
                        playClick(soundMuted);
                        setCustom((prev) => ({ ...prev, hat: hat.id }));
                      }}
                      className={`kp-btn rounded-xl py-1.5 px-2 text-xs cursor-pointer whitespace-nowrap ${
                        active ? 'bg-[#847ec4] text-white' : 'bg-[#f1effa] text-[#2a2452]'
                      }`}
                    >
                      {hat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="font-display font-semibold text-sm text-[#2a2452] mb-1.5">
                Wand Tip
              </div>
              <div className="grid grid-cols-2 gap-2">
                {WAND_OPTIONS.map((wand) => {
                  const active = custom.wandTip === wand.id;
                  return (
                    <button
                      key={wand.id}
                      type="button"
                      onClick={() => {
                        playClick(soundMuted);
                        setCustom((prev) => ({ ...prev, wandTip: wand.id }));
                      }}
                      className={`kp-btn rounded-xl py-1.5 px-2 text-xs cursor-pointer whitespace-nowrap ${
                        active ? 'bg-[#37997b] text-white' : 'bg-[#eef6f3] text-[#2a2452]'
                      }`}
                    >
                      {wand.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="font-display font-semibold text-sm text-[#2a2452] mb-1.5">
                Wing Style
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-1 gap-2">
                {WING_OPTIONS.map((wing) => {
                  const active = custom.wingStyle === wing.id;
                  return (
                    <button
                      key={wing.id}
                      type="button"
                      onClick={() => {
                        playClick(soundMuted);
                        setCustom((prev) => ({ ...prev, wingStyle: wing.id }));
                      }}
                      className={`kp-btn rounded-xl py-1.5 px-2 text-xs cursor-pointer whitespace-nowrap ${
                        active ? 'bg-[#ba3237] text-white' : 'bg-[#f9ecec] text-[#2a2452]'
                      }`}
                    >
                      {wing.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <div className="font-display font-semibold text-sm text-[#2a2452] mb-2">
              Scarf & Sash Ribbon
            </div>
            <div className="flex flex-wrap gap-2">
              {SCARF_COLORS.map((swatch) => {
                const active = custom.scarfColor === swatch.hex;
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    onClick={() => {
                      playClick(soundMuted);
                      setCustom((prev) => ({ ...prev, scarfColor: swatch.hex }));
                    }}
                    className={`kp-btn rounded-xl px-3 py-1.5 text-xs flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                      active ? 'bg-[#f9f653] text-[#2a2452]' : 'bg-white text-[#2a2452]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    {swatch.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-3 border-t border-[#847ec4]/20">
            <button
              type="button"
              onClick={() => {
                playClick(soundMuted);
                onClose();
              }}
              className="kp-btn rounded-xl px-5 py-2.5 text-sm font-display font-bold bg-[#f5e6f3] text-[#2a2452] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="kp-btn rounded-xl px-6 py-2.5 text-sm font-display font-bold bg-[#f9f653] text-[#2a2452] cursor-pointer"
            >
              {existingAccount ? 'Save Changes' : 'Create Account & Play'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
