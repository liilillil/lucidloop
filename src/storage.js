// LocalStorage persistence for LUCID LOOP prototype (GDD Section 7)

export const STORAGE_KEY = 'lucid_loop_save_v1';

export const AVATARS = [
  { id: 'bear', name: '꿈곰 인형', img: './assets/avatars/avatar_bear.png', bg: '#232B42' },
  { id: 'bunny', name: '달토끼', img: './assets/avatars/avatar_bunny.png', bg: '#1D2234' },
  { id: 'doll', name: '바느질 소녀', img: './assets/avatars/avatar_doll.png', bg: '#1E2538' },
];

export const HOUSING_THEMES = [
  { id: 'starlight', name: '별빛 돔 서재 (기본)', price: 0, accent: '#5A78D8', rugColor: '#8B4A58', lampGlow: '#FFBE5E' },
  { id: 'lavender', name: '라벤더 꿈방', price: 600, accent: '#8F6AD6', rugColor: '#6D4B8E', lampGlow: '#FFD59E' },
  { id: 'golden', name: '황금 동화방', price: 900, accent: '#D9933B', rugColor: '#9C5C33', lampGlow: '#FFE68A' },
];

export function createDefaultSave() {
  return {
    accountCreated: false,
    tutorialCompleted: false,
    player: {
      nickname: '탐험가3994',
      playerId: 'G8412134872',
      avatarId: 'bear',
      level: 24,
      exp: 62,
    },
    currencies: {
      hearts: 5,
      maxHearts: 5,
      diamonds: 1000,
      coins: 1500,
    },
    boosters: {
      hammer: 3,
      bomb: 3,
      shuffle: 3,
    },
    // Map of stageId -> { cleared: boolean, stars: number, bestScore: number }
    stages: {},
    housing: {
      ownedThemes: ['starlight'],
      activeTheme: 'starlight',
      bedColor: '#6688D4',
      plushie: true,
    },
    stats: {
      stagesClearedTotal: 0,
      blocksMatchedTotal: 0,
      boostersUsedTotal: 0,
      gamesPlayedToday: 0,
    },
    claimedMissions: [],
    settings: {
      sfx: true,
      bgm: false,
      vibration: true,
      language: '한국어',
      unlockAllTest: false,
    },
  };
}

export function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultSave();
    const parsed = JSON.parse(raw);
    const def = createDefaultSave();
    return {
      ...def,
      ...parsed,
      player: { ...def.player, ...(parsed.player || {}) },
      currencies: { ...def.currencies, ...(parsed.currencies || {}) },
      boosters: { ...def.boosters, ...(parsed.boosters || {}) },
      stages: { ...(parsed.stages || {}) },
      housing: { ...def.housing, ...(parsed.housing || {}) },
      stats: { ...def.stats, ...(parsed.stats || {}) },
      claimedMissions: Array.isArray(parsed.claimedMissions) ? parsed.claimedMissions : [],
      settings: { ...def.settings, ...(parsed.settings || {}) },
    };
  } catch {
    return createDefaultSave();
  }
}

export function persistSave(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function resetSave() {
  const fresh = createDefaultSave();
  persistSave(fresh);
  return fresh;
}
