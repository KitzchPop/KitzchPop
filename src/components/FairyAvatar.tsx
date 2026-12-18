import React from 'react';
import { getBaseInfo } from '../data/kitzchData';
import type { FairyCustomization } from '../types';

interface FairyAvatarProps {
  customization: FairyCustomization;
  size?: number;
  className?: string;
  withFrame?: boolean;
  frameBg?: string;
}

export const FairyAvatar: React.FC<FairyAvatarProps> = ({
  customization,
  size = 96,
  className = '',
  withFrame = false,
  frameBg = '#d9ecff',
}) => {
  const base = getBaseInfo(customization.base);
  const { hat, scarfColor, wandTip, wingStyle } = customization;

  const svg = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-label={`${base.label} fairy avatar`}
    >
      {/* Flat Y2K Wings */}
      {wingStyle === 'frost' ? (
        <g opacity="0.95">
          <polygon points="44,64 10,40 18,62 6,78 44,74" fill="#edf6ff" />
          <polygon points="76,64 110,40 102,62 114,78 76,74" fill="#edf6ff" />
        </g>
      ) : wingStyle === 'ribbon' ? (
        <g opacity="0.95">
          <path d="M46 65 C22 36, 6 58, 22 72 C12 86, 30 92, 46 76 Z" fill="#f5e6f3" />
          <path d="M74 65 C98 36, 114 58, 98 72 C108 86, 90 92, 74 76 Z" fill="#f5e6f3" />
        </g>
      ) : (
        <g opacity="0.95">
          <ellipse cx="28" cy="64" rx="19" ry="11" transform="rotate(-24 28 64)" fill="#fbfaff" />
          <ellipse cx="32" cy="78" rx="12" ry="8" transform="rotate(20 32 78)" fill="#d9ecff" />
          <ellipse cx="92" cy="64" rx="19" ry="11" transform="rotate(24 92 64)" fill="#fbfaff" />
        </g>
      )}

      {/* Scarf tail */}
      <path d="M46 84 L26 96 L36 104 L53 89 Z" fill={scarfColor} />

      {/* Body / Flat Holiday Outfit */}
      <path d="M42 82 C42 78, 78 78, 78 82 L84 108 H36 Z" fill={base.outfitColor} />
      <rect x="55" y="88" width="10" height="16" rx="3" fill={scarfColor} opacity="0.9" />

      {/* Scarf collar */}
      <rect x="38" y="76" width="44" height="12" rx="6" fill={scarfColor} />
      <rect x="46" y="79" width="28" height="2.5" rx="1.25" fill="rgba(255,255,255,0.45)" />

      {/* Wanda back hair swirl */}
      {customization.base === 'wanda' && (
        <path
          d="M36 48 C18 46, 16 74, 34 72 C26 64, 30 56, 38 56 Z"
          fill={base.hairShade}
        />
      )}

      {/* Head */}
      <circle cx="60" cy="56" r="24" fill="#ffe4cf" />
      {/* Soft cheek glow */}
      <ellipse cx="46" cy="63" rx="4.8" ry="2.6" fill="#deb9d8" opacity="0.85" />
      <ellipse cx="74" cy="63" rx="4.8" ry="2.6" fill="#deb9d8" opacity="0.85" />

      {/* Clean flat eyes */}
      <ellipse cx="52" cy="55" rx="5.8" ry="7" fill="#fbfaff" />
      <ellipse cx="68" cy="55" rx="5.8" ry="7" fill="#fbfaff" />
      <circle cx="53.5" cy="55.5" r="3.2" fill="#2a2452" />
      <circle cx="69.5" cy="55.5" r="3.2" fill="#2a2452" />
      <circle cx="52.4" cy="53.8" r="1.2" fill="#fbfaff" />
      <circle cx="68.4" cy="53.8" r="1.2" fill="#fbfaff" />

      {/* Happy flat smile */}
      <path
        d="M52 66 Q60 72.5 68 66"
        stroke="#2a2452"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Signature flat hair */}
      {customization.base === 'cosmo' ? (
        <path
          d="M35 54 C33 34, 48 25, 62 28 C72 22, 85 32, 85 52 C77 41, 66 37, 56 42 C48 36, 40 42, 35 54 Z"
          fill={base.hairColor}
        />
      ) : customization.base === 'wanda' ? (
        <path
          d="M34 55 C28 32, 48 22, 65 26 C84 22, 92 42, 85 55 C76 42, 66 38, 56 45 C47 38, 40 43, 34 55 Z"
          fill={base.hairColor}
        />
      ) : (
        <path
          d="M35 52 L39 30 L51 37 L61 24 L71 36 L83 31 L85 53 C76 41, 65 39, 59 44 C50 38, 42 42, 35 52 Z"
          fill={base.hairColor}
        />
      )}

      {/* Soft gloss highlight on hair */}
      <ellipse cx="52" cy="34" rx="7" ry="2.5" transform="rotate(-14 52 34)" fill="rgba(255,255,255,0.28)" />

      {/* Hat / Headgear (flat art) */}
      {hat === 'crown' && (
        <g>
          <path d="M46 31 L42 13 L53 21 L60 8 L67 21 L78 13 L74 31 Z" fill="#f9f653" />
          <circle cx="53" cy="25" r="2" fill="#ba3237" />
          <circle cx="60" cy="23" r="2.2" fill="#37997b" />
          <circle cx="67" cy="25" r="2" fill="#847ec4" />
        </g>
      )}
      {hat === 'santa' && (
        <g>
          <path d="M39 34 C46 10, 77 10, 88 26 L94 31 L79 34 Z" fill="#ba3237" />
          <rect x="37" y="29" width="46" height="9" rx="4.5" fill="#fbfaff" />
          <circle cx="94" cy="31" r="6" fill="#fbfaff" />
        </g>
      )}
      {hat === 'elf' && (
        <g>
          <path d="M39 33 L62 8 L88 22 L77 33 Z" fill="#37997b" />
          <path d="M37 33 L45 26 L53 33 L61 26 L69 33 L77 26 L83 33 Z" fill="#f9f653" />
          <circle cx="88" cy="22" r="5" fill="#ba3237" />
        </g>
      )}
      {hat === 'antlers' && (
        <g>
          <path
            d="M46 31 L40 12 M42 19 L34 15 M43 16 L47 9 M74 31 L80 12 M78 19 L86 15 M77 16 L73 9"
            stroke="#c88d5b"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <circle cx="60" cy="28" r="5.2" fill="#ba3237" />
          <circle cx="58.5" cy="26.5" r="1.4" fill="rgba(255,255,255,0.55)" />
        </g>
      )}

      {/* Magic Wand */}
      <g>
        <line x1="84" y1="88" x2="101" y2="54" stroke="#2a2452" strokeWidth="4" strokeLinecap="round" />
        {wandTip === 'star' && (
          <path
            d="M103 38L106 45.5L114 46.2L108 51.3L109.7 59L103 55L96.3 59L98 51.3L92 46.2L100 45.5L103 38Z"
            fill="#f9f653"
          />
        )}
        {wandTip === 'heart' && (
          <path
            d="M103 57C103 57 92 50.8 92 43.8C92 40.3 94.8 38 98 38C100.2 38 102 39.2 103 41C104 39.2 105.8 38 108 38C111.2 38 114 40.3 114 43.8C114 50.8 103 57 103 57Z"
            fill="#deb9d8"
          />
        )}
        {wandTip === 'snowflake' && (
          <g strokeLinecap="round">
            <line x1="103" y1="38" x2="103" y2="58" stroke="#d9ecff" strokeWidth="4" />
            <line x1="93" y1="48" x2="113" y2="48" stroke="#d9ecff" strokeWidth="4" />
            <line x1="96" y1="41" x2="110" y2="55" stroke="#d9ecff" strokeWidth="3" />
            <line x1="110" y1="41" x2="96" y2="55" stroke="#d9ecff" strokeWidth="3" />
            <circle cx="103" cy="48" r="4" fill="#f9f653" />
          </g>
        )}
        {wandTip === 'bauble' && (
          <g>
            <circle cx="103" cy="48" r="9.5" fill="#ba3237" />
            <path d="M95 48 Q103 43 111 48" stroke="#f9f653" strokeWidth="2.5" fill="none" />
            <circle cx="99.5" cy="44" r="2" fill="rgba(255,255,255,0.55)" />
          </g>
        )}
      </g>
    </svg>
  );

  if (!withFrame) return svg;

  return (
    <div
      className="inline-flex items-center justify-center rounded-2xl border border-white/75 shadow-[0_6px_16px_rgba(42,36,82,0.12)] shrink-0 overflow-hidden"
      style={{ width: size + 8, height: size + 8, backgroundColor: frameBg }}
    >
      {svg}
    </div>
  );
};
