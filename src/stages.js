// Stage & Chapter definitions for LUCID LOOP prototype
// 2 Chapters x 5 Stages = 10 Stages with constellation coordinates & story snippets

export const BLOCK_TYPES = [
  { id: 'gear', name: '별빛 톱니 단추', shortName: '톱니', color: '#F5BA3B' },
  { id: 'heart', name: '하트 단추', shortName: '하트', color: '#3F88E8' },
  { id: 'triangle', name: '나뭇잎 세모 단추', shortName: '세모', color: '#59B847' },
  { id: 'square', name: '몽환 네모 단추', shortName: '네모', color: '#9B4CE8' },
  { id: 'circle', name: '루비 동그라미 단추', shortName: '원형', color: '#E84343' },
];

export const CHAPTERS = [
  {
    id: 1,
    title: '제1장 · 별빛 도서관의 첫 꿈',
    subtitle: '잠든 소녀가 펼친 첫 번째 동화책',
    constellationName: '꿈여우자리',
    skyGradient: 'linear-gradient(180deg, #27345E 0%, #4C5F93 52%, #C9B2A8 100%)',
    stages: [
      {
        id: '1-1',
        chapter: 1,
        index: 1,
        title: '첫 번째 단추 별',
        story: '책장을 넘기자 밤하늘의 흩어진 단추들이 반짝이기 시작했어요.',
        moves: 18,
        allowedTypes: ['gear', 'heart', 'triangle', 'square'],
        goals: [
          { type: 'gear', count: 12 },
          { type: 'heart', count: 12 },
        ],
        starThresholds: [600, 1100, 1600],
        rewardCoins: 250,
        pos: { x: 30, y: 74 },
      },
      {
        id: '1-2',
        chapter: 1,
        index: 2,
        title: '속삭이는 책갈피',
        story: '잃어버린 꿈의 조각을 따라 작은 별자리가 이어집니다.',
        moves: 20,
        allowedTypes: ['gear', 'heart', 'triangle', 'square'],
        goals: [
          { type: 'triangle', count: 15 },
          { type: 'square', count: 15 },
        ],
        starThresholds: [800, 1400, 2000],
        rewardCoins: 300,
        pos: { x: 70, y: 61 },
      },
      {
        id: '1-3',
        chapter: 1,
        index: 3,
        title: '모래시계의 틈새',
        story: '다섯 가지 단추가 모두 깨어나 꿈속 시계가 움직여요.',
        moves: 22,
        allowedTypes: ['gear', 'heart', 'triangle', 'square', 'circle'],
        goals: [
          { type: 'circle', count: 14 },
          { type: 'gear', count: 16 },
        ],
        starThresholds: [950, 1650, 2300],
        rewardCoins: 350,
        pos: { x: 28, y: 47 },
      },
      {
        id: '1-4',
        chapter: 1,
        index: 4,
        title: '별빛 랜턴의 약속',
        story: '어두운 서고 너머로 은은한 금빛 별빛이 길을 밝혀줍니다.',
        moves: 24,
        allowedTypes: ['gear', 'heart', 'triangle', 'square', 'circle'],
        goals: [
          { type: 'heart', count: 18 },
          { type: 'square', count: 18 },
        ],
        starThresholds: [1100, 1850, 2600],
        rewardCoins: 400,
        pos: { x: 68, y: 34 },
      },
      {
        id: '1-5',
        chapter: 1,
        index: 5,
        title: '첫 장의 마침표',
        story: '다섯 별이 이어져 꿈여우자리가 책 위에 완성되려 해요!',
        moves: 25,
        allowedTypes: ['gear', 'heart', 'triangle', 'square', 'circle'],
        goals: [
          { type: 'gear', count: 16 },
          { type: 'triangle', count: 16 },
          { type: 'circle', count: 16 },
        ],
        starThresholds: [1400, 2200, 3000],
        rewardCoins: 500,
        pos: { x: 46, y: 19 },
      },
    ],
  },
  {
    id: 2,
    title: '제2장 · 시계탑 너머의 자장가',
    subtitle: '두 번째 페이지에 기록된 깊은 밤의 이야기',
    constellationName: '은하백조자리',
    skyGradient: 'linear-gradient(180deg, #1B2038 0%, #3E3B6E 55%, #8D6A8E 100%)',
    stages: [
      {
        id: '2-1',
        chapter: 2,
        index: 1,
        title: '은하수 문턱',
        story: '새로운 장을 펼치자 별모래가 바람처럼 흩날립니다.',
        moves: 22,
        allowedTypes: ['gear', 'heart', 'triangle', 'square', 'circle'],
        goals: [
          { type: 'square', count: 20 },
          { type: 'circle', count: 18 },
        ],
        starThresholds: [1200, 1950, 2700],
        rewardCoins: 420,
        pos: { x: 66, y: 74 },
      },
      {
        id: '2-2',
        chapter: 2,
        index: 2,
        title: '잠든 톱니바퀴',
        story: '멈춰 있던 꿈의 톱니바퀴를 다시 맞물리게 해주세요.',
        moves: 23,
        allowedTypes: ['gear', 'heart', 'triangle', 'square', 'circle'],
        goals: [
          { type: 'gear', count: 22 },
          { type: 'triangle', count: 20 },
        ],
        starThresholds: [1300, 2100, 2900],
        rewardCoins: 460,
        pos: { x: 28, y: 60 },
      },
      {
        id: '2-3',
        chapter: 2,
        index: 3,
        title: '유리구슬 회랑',
        story: '투명한 꿈의 회랑에 다채로운 단추들이 수를 놓습니다.',
        moves: 24,
        allowedTypes: ['gear', 'heart', 'triangle', 'square', 'circle'],
        goals: [
          { type: 'heart', count: 18 },
          { type: 'square', count: 18 },
          { type: 'circle', count: 18 },
        ],
        starThresholds: [1500, 2400, 3200],
        rewardCoins: 520,
        pos: { x: 72, y: 45 },
      },
      {
        id: '2-4',
        chapter: 2,
        index: 4,
        title: '달빛의 편지',
        story: '어린 시절의 기억이 적힌 편지가 별빛과 함께 내려앉아요.',
        moves: 25,
        allowedTypes: ['gear', 'heart', 'triangle', 'square', 'circle'],
        goals: [
          { type: 'gear', count: 22 },
          { type: 'heart', count: 22 },
          { type: 'triangle', count: 18 },
        ],
        starThresholds: [1700, 2600, 3500],
        rewardCoins: 580,
        pos: { x: 32, y: 31 },
      },
      {
        id: '2-5',
        chapter: 2,
        index: 5,
        title: '루시드 루프의 새벽',
        story: '모든 별자리가 이어져 마침내 꿈의 고리가 완성됩니다.',
        moves: 26,
        allowedTypes: ['gear', 'heart', 'triangle', 'square', 'circle'],
        goals: [
          { type: 'gear', count: 24 },
          { type: 'square', count: 24 },
          { type: 'circle', count: 20 },
        ],
        starThresholds: [1900, 2900, 4000],
        rewardCoins: 750,
        pos: { x: 52, y: 17 },
      },
    ],
  },
];

export const ALL_STAGES = CHAPTERS.flatMap((c) => c.stages);

export function getStageById(stageId) {
  return ALL_STAGES.find((s) => s.id === stageId) || ALL_STAGES[0];
}

export function getNextStage(stageId) {
  const idx = ALL_STAGES.findIndex((s) => s.id === stageId);
  if (idx >= 0 && idx + 1 < ALL_STAGES.length) {
    return ALL_STAGES[idx + 1];
  }
  return null;
}

export function isChapterUnlocked(chapterId, stagesSave, unlockAllTest = false) {
  if (unlockAllTest || chapterId <= 1) return true;
  const prevChapter = CHAPTERS.find((c) => c.id === chapterId - 1);
  if (!prevChapter) return true;
  return prevChapter.stages.every((st) => Boolean(stagesSave[st.id]?.cleared));
}

export function isStageUnlocked(stageId, stagesSave, unlockAllTest = false) {
  if (unlockAllTest) return true;
  const idx = ALL_STAGES.findIndex((s) => s.id === stageId);
  if (idx <= 0) return true;
  const prevStage = ALL_STAGES[idx - 1];
  return Boolean(stagesSave[prevStage.id]?.cleared);
}
