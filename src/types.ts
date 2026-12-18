export type AppView =
  | 'home'
  | 'about'
  | 'socials'
  | 'game'
  | 'leaderboard';

export type FairyBase = 'cosmo' | 'wanda' | 'spark';
export type HatStyle = 'crown' | 'santa' | 'elf' | 'antlers';
export type WandTip = 'star' | 'snowflake' | 'heart' | 'bauble';
export type WingStyle = 'classic' | 'frost' | 'ribbon';
export type SkyTheme = 'winter' | 'twilight';

export interface FairyCustomization {
  base: FairyBase;
  hat: HatStyle;
  scarfColor: string;
  wandTip: WandTip;
  wingStyle: WingStyle;
  accentColor: string;
}

export interface PlayerAccount {
  id: string;
  nickname: string;
  tagline: string;
  customization: FairyCustomization;
  createdAt: string;
  bestScore: number;
}

export interface LeaderboardEntry {
  id: string;
  playerId: string;
  nickname: string;
  score: number;
  starsCollected: number;
  customization: FairyCustomization;
  createdAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  muse: string;
  pinUrl: string;
  photoUrl: string;
  cardBg: string;
  accentColor: string;
  ornament: 'star' | 'snowflake' | 'crown' | 'heart' | 'bauble' | 'holly';
  vibeNote: string;
}
