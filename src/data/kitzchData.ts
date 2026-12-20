import type {
  FairyBase,
  FairyCustomization,
  HatStyle,
  TeamMember,
  WandTip,
  WingStyle,
} from '../types';

export const PALETTE = {
  red: '#ba3237',
  green: '#37997b',
  pink: '#deb9d8',
  purple: '#847ec4',
  yellow: '#f9f653',
  blue: '#537cb0',
  ink: '#2a2452',
  cream: '#fbfaff',
  twilight: '#1e193d',
} as const;

export const OFFICIAL_LINKS = {
  interviewForm: 'https://tally.so/r/YjOebN',
  whatsappChannel: 'https://whatsapp.com/channel/0029VbBy8heJP21065ffNI1S',
  officialX: 'https://x.com/KitzchPop',
  memberArchivePadlet: 'https://padlet.com/kitscharchive/kitschpersona',
} as const;

export const STORAGE_KEYS = {
  account: 'kitzchpop_member_account_v1',
  leaderboard: 'kitzchpop_leaderboard_v1',
  soundMuted: 'kitzchpop_sound_muted_v1',
  skyTheme: 'kitzchpop_sky_theme_v1',
} as const;

const teamPhoto = (file: string) => `${import.meta.env.BASE_URL}assets/team/${file}`;

/**
 * TEAM CAROUSEL (Home) — Uses the exact 13 updated identities & Pinterest photos.
 * Never display the total count anywhere in the UI.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-01',
    name: 'Salazar Weiss',
    muse: 'Ahn Keonho',
    pinUrl: 'https://pin.it/4J8qu3G4o',
    photoUrl: teamPhoto('team-01.jpg'),
    cardBg: '#f2dff0',
    accentColor: '#ba3237',
    ornament: 'star',
    vibeNote: 'Keeping the wish-lists sparkling and every snowy corner cozy.',
  },
  {
    id: 'team-02',
    name: 'Ye Burka',
    muse: 'Anton Lee',
    pinUrl: 'https://pin.it/1Xl78vfdh',
    photoUrl: teamPhoto('team-02.jpg'),
    cardBg: '#dcecff',
    accentColor: '#37997b',
    ornament: 'snowflake',
    vibeNote: 'Chasing soft winter melodies across pixelated skies.',
  },
  {
    id: 'team-03',
    name: 'Woon Haki',
    muse: 'Kim Woonhak',
    pinUrl: 'https://pin.it/7ERPVxrnp',
    photoUrl: teamPhoto('team-03.jpg'),
    cardBg: '#fdfaa2',
    accentColor: '#847ec4',
    ornament: 'crown',
    vibeNote: 'Spinning golden tinsel and bright cartoon cheer every season.',
  },
  {
    id: 'team-04',
    name: 'Emiloo Phiers',
    muse: 'Kim Juhoon',
    pinUrl: 'https://pin.it/DBhPPFOQL',
    photoUrl: teamPhoto('team-04.jpg'),
    cardBg: '#d4efe5',
    accentColor: '#ba3237',
    ornament: 'bauble',
    vibeNote: 'Spreading minty candy-cane charm inside the digital playground.',
  },
  {
    id: 'team-05',
    name: 'Aswadh Bajra',
    muse: 'Kim Taeyoung',
    pinUrl: 'https://pin.it/2HrTTEwQ5',
    photoUrl: teamPhoto('team-05.jpg'),
    cardBg: '#e2dff8',
    accentColor: '#37997b',
    ornament: 'holly',
    vibeNote: 'Guiding starry midnight wanderers with evergreen magic.',
  },
  {
    id: 'team-06',
    name: 'Tate Jane',
    muse: 'Kim Nahyun',
    pinUrl: 'https://pin.it/5v25K9kag',
    photoUrl: teamPhoto('team-06.jpg'),
    cardBg: '#f6e6f4',
    accentColor: '#847ec4',
    ornament: 'heart',
    vibeNote: 'Tying pastel ribbons onto every story made after midnight.',
  },
  {
    id: 'team-07',
    name: 'Edenoir Hanoré',
    muse: 'Tokuno Yushi',
    pinUrl: 'https://pin.it/6zo6MNU4W',
    photoUrl: teamPhoto('team-07.jpg'),
    cardBg: '#dee2fb',
    accentColor: '#ba3237',
    ornament: 'crown',
    vibeNote: 'Dressing frosty daydreams in velvet bows and holiday wonder.',
  },
  {
    id: 'team-08',
    name: 'Oz Troja',
    muse: 'Ahn Keonho',
    pinUrl: 'https://pin.it/5lcSgfhzo',
    photoUrl: teamPhoto('team-08.jpg'),
    cardBg: '#fbe6ee',
    accentColor: '#37997b',
    ornament: 'star',
    vibeNote: 'Bringing wish-wand sparks and confetti mischief to the hall.',
  },
  {
    id: 'team-09',
    name: 'Auriga Ekoraj',
    muse: 'Eom Seonghyeon',
    pinUrl: 'https://pin.it/T3wuPH2Ad',
    photoUrl: teamPhoto('team-09.jpg'),
    cardBg: '#dcecff',
    accentColor: '#847ec4',
    ornament: 'snowflake',
    vibeNote: 'Mapping gentle constellations across sky-blue nostalgia.',
  },
  {
    id: 'team-10',
    name: 'Asera Merindu',
    muse: 'Yu Haram',
    pinUrl: 'https://pin.it/XJ74JTNqi',
    photoUrl: teamPhoto('team-10.jpg'),
    cardBg: '#f6e6f4',
    accentColor: '#37997b',
    ornament: 'heart',
    vibeNote: 'Whispering sweet carols and soft pastel promises in the snow.',
  },
  {
    id: 'team-11',
    name: 'Satriabimanyu Lyzovick',
    muse: 'Kwon Ohyul',
    pinUrl: 'https://pin.it/pouMcJcXI',
    photoUrl: teamPhoto('team-11.jpg'),
    cardBg: '#d9f1e9',
    accentColor: '#ba3237',
    ornament: 'bauble',
    vibeNote: 'Ringing crimson ornaments to the beat of retro arcade chimes.',
  },
  {
    id: 'team-12',
    name: 'Ogham Zajne',
    muse: 'Ahn Keonho',
    pinUrl: 'https://pin.it/64QuybIgQ',
    photoUrl: teamPhoto('team-12.jpg'),
    cardBg: '#fdfab2',
    accentColor: '#537cb0',
    ornament: 'holly',
    vibeNote: 'Collecting glowing stickers and warm cocoa smiles all winter.',
  },
  {
    id: 'team-13',
    name: 'Khayr Hmeir',
    muse: 'Tokuno Yushi',
    pinUrl: 'https://pin.it/6JlxovpBo',
    photoUrl: teamPhoto('team-13.jpg'),
    cardBg: '#e2dff8',
    accentColor: '#ba3237',
    ornament: 'star',
    vibeNote: 'Guarding twinkling lanterns where storybook wishes come true.',
  },
];

export const FAIRY_BASES: {
  id: FairyBase;
  label: string;
  hairColor: string;
  hairShade: string;
  outfitColor: string;
  desc: string;
}[] = [
  {
    id: 'cosmo',
    label: 'Cosmo',
    hairColor: '#37997b',
    hairShade: '#28775f',
    outfitColor: '#fbfaff',
    desc: 'Mint-green holiday sprite full of playful mischief',
  },
  {
    id: 'wanda',
    label: 'Wanda',
    hairColor: '#deb9d8',
    hairShade: '#b87eb2',
    outfitColor: '#f9f653',
    desc: 'Lilac-pink fairy brimming with charm and quick wit',
  },
  {
    id: 'spark',
    label: 'Spark',
    hairColor: '#847ec4',
    hairShade: '#5d57a1',
    outfitColor: '#d9ecff',
    desc: 'Periwinkle starlight sprite from the midnight sky',
  },
];

export const HAT_OPTIONS: { id: HatStyle; label: string }[] = [
  { id: 'crown', label: 'Crown' },
  { id: 'santa', label: 'Santa Hat' },
  { id: 'elf', label: 'Elf Cap' },
  { id: 'antlers', label: 'Antlers' },
];

export const WAND_OPTIONS: { id: WandTip; label: string }[] = [
  { id: 'star', label: 'Star' },
  { id: 'snowflake', label: 'Snowflake' },
  { id: 'heart', label: 'Heart' },
  { id: 'bauble', label: 'Bauble' },
];

export const WING_OPTIONS: { id: WingStyle; label: string }[] = [
  { id: 'classic', label: 'Classic' },
  { id: 'frost', label: 'Frost' },
  { id: 'ribbon', label: 'Ribbon' },
];

export const SCARF_COLORS: { name: string; hex: string }[] = [
  { name: 'Crimson', hex: '#ba3237' },
  { name: 'Holly', hex: '#37997b' },
  { name: 'Yellow', hex: '#f9f653' },
  { name: 'Lilac', hex: '#deb9d8' },
  { name: 'Periwinkle', hex: '#847ec4' },
  { name: 'Winter Blue', hex: '#537cb0' },
];

export const DEFAULT_CUSTOMIZATION: FairyCustomization = {
  base: 'cosmo',
  hat: 'santa',
  scarfColor: '#ba3237',
  wandTip: 'star',
  wingStyle: 'classic',
  accentColor: '#f9f653',
};

export const SOCIAL_CHANNELS = [
  {
    id: 'wa',
    platform: 'WhatsApp Channel',
    handle: 'Kitzch Pop Official Channel',
    url: OFFICIAL_LINKS.whatsappChannel,
    bg: '#d4efe5',
    accent: '#37997b',
    note: 'Enchanted announcements, seasonal notices, and cozy whispers from the desk.',
  },
  {
    id: 'x',
    platform: 'Official X',
    handle: '@KitzchPop',
    url: OFFICIAL_LINKS.officialX,
    bg: '#dcecff',
    accent: '#537cb0',
    note: 'Our fluttering timeline of daily sparkle, playful happenings, and community tales.',
  },
  {
    id: 'padlet',
    platform: 'Member Archive',
    handle: 'padlet.com/kitscharchive',
    url: OFFICIAL_LINKS.memberArchivePadlet,
    bg: '#f2dff0',
    accent: '#847ec4',
    note: 'Step into the official persona treasury hosted over on Padlet.',
  },
  {
    id: 'tally',
    platform: 'Interview Form',
    handle: 'tally.so/r/YjOebN',
    url: OFFICIAL_LINKS.interviewForm,
    bg: '#fdfaa2',
    accent: '#ba3237',
    note: 'Knock softly on our golden doorway to begin your official interview.',
  },
];

export function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export function getBaseInfo(base: FairyBase) {
  return FAIRY_BASES.find((b) => b.id === base) ?? FAIRY_BASES[0];
}
