import { AVATARS, HOUSING_THEMES } from '../storage.js';
import {
  CHAPTERS,
  getStageById,
  getNextStage,
  isChapterUnlocked,
  isStageUnlocked,
} from '../stages.js';
import {
  BOARD_COLS,
  BOARD_ROWS,
  clearAndRefill,
  createInitialBoard,
  findMatches,
  findPossibleMoves,
  getBombAreaKeys,
  isAdjacent,
  shuffleBoard,
  swapTiles,
} from '../puzzleEngine.js';
import {
  AvatarImg,
  BoosterIcon,
  ButtonBlock,
  LucidLogo,
  NavIcon,
  OpenBookIcon,
  SpriteButton,
  SpriteImg,
  StarIcon,
} from './Icons.js';
import { audio } from '../audio.js';

const React = window.React;
const { useState, useEffect, useRef } = React;
const html = window.htm.bind(React.createElement);

function TopHud({ save, onOpenProfile, onOpenSettings, showSettings = true }) {
  const av = AVATARS.find((a) => a.id === save.player.avatarId) || AVATARS[0];
  return html`
    <div class="top-hud">
      <button type="button" class="profile-pill" onClick=${() => { audio.playClick(); onOpenProfile(); }}>
        <span class="profile-avatar-circle" style=${{ background: av.bg, overflow: 'hidden', padding: 0 }}>
          <${AvatarImg} avatar=${av} size=${30} />
        </span>
        <span class="profile-meta">
          <span class="profile-name">${save.player.nickname}</span>
          <span class="profile-lv-row">
            <span class="lv-badge">Lv.${save.player.level}</span>
            <span class="exp-mini-bar">
              <span class="exp-mini-fill" style=${{ width: `${save.player.exp}%` }} />
            </span>
          </span>
        </span>
      </button>

      <div class="currency-group">
        <span class="currency-chip" title="체력">
          <span class="heart-badge-wrap" style=${{ width: '25px', height: '22px' }}>
            <${SpriteImg} name="heart_blank" style=${{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
            <span class="heart-badge-num">${save.currencies.hearts}</span>
          </span>
        </span>
        <span class="currency-chip" title="유료 재화(다이아)">
          <${SpriteImg} name="diamond" style=${{ width: '16px', height: '16px' }} />
          <span>${save.currencies.diamonds.toLocaleString()}</span>
        </span>
        <span class="currency-chip" title="게임 코인">
          <${SpriteImg} name="coin" style=${{ width: '16px', height: '16px' }} />
          <span>${save.currencies.coins.toLocaleString()}</span>
        </span>
        ${showSettings
          ? html`
              <button
                type="button"
                class="icon-btn"
                style=${{ width: '32px', height: '32px', borderRadius: '50%', padding: 0, border: 'none', background: 'transparent' }}
                onClick=${() => {
                  audio.playClick();
                  onOpenSettings();
                }}
                title="설정"
              >
                <${SpriteImg} name="icon_gear" style=${{ width: '30px', height: '30px' }} />
              </button>
            `
          : null}
      </div>
    </div>
  `;
}

export function SplashScreen({ onFinish }) {
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return Math.min(100, prev + 16);
      });
    }, 170);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const done = setTimeout(onFinish, 300);
      return () => clearTimeout(done);
    }
  }, [progress, onFinish]);

  return html`
    <div class="screen splash-screen" onClick=${() => { if (progress >= 40) onFinish(); }}>
      <div style=${{ marginTop: '14px' }} class="float-slow">
        <${LucidLogo} size=${225} />
      </div>

      <div class="loading-bar-wrap">
        <div class="loading-bar-track">
          <div class="loading-bar-fill" style=${{ width: `${progress}%` }} />
        </div>
        <div style=${{ marginTop: '8px', fontSize: '12px', fontWeight: 700, color: '#EEEBDA', textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
          로딩중... (${progress}%)
        </div>
      </div>
    </div>
  `;
}

export function AuthScreen({ defaultNickname, onComplete }) {
  const [mode, setMode] = useState('welcome');
  const [nickname, setNickname] = useState(defaultNickname || '탐험가3994');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = nickname.trim();
    const isKoreanValid = /^[가-힣0-9]{2,6}$/.test(trimmed);
    const isEnglishValid = /^[A-Za-z0-9_가-힣]{2,12}$/.test(trimmed);
    if (!isKoreanValid && !isEnglishValid) {
      setError('한글 2~6자 또는 영문/숫자 2~12자 이내로 입력해 주세요.');
      return;
    }
    audio.playClear();
    onComplete(trimmed);
  };

  return html`
    <div class="screen auth-screen">
      <div style=${{ marginBottom: '18px' }}>
        <${LucidLogo} size=${190} />
      </div>

      ${mode === 'welcome'
        ? html`
            <div class="auth-card">
              <div style=${{ fontSize: '17px', fontWeight: 800, textAlign: 'center', marginBottom: '6px' }}>
                꿈속으로 들어갈 준비가 되셨나요?
              </div>
              <p style=${{ fontSize: '12px', color: '#B6B5C6', textAlign: 'center', margin: '0 0 18px', lineHeight: 1.5 }}>
                프로토타입 버전에서는 별도 서버 가입 없이<br />
                로컬 저장소로 즉시 모험을 시작할 수 있습니다.
              </p>

              <div style=${{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
                <${SpriteButton}
                  variant="stitch_gold"
                  style=${{ width: '236px', height: '82px', fontSize: '15px' }}
                  onClick=${() => {
                    audio.playClick();
                    onComplete(defaultNickname || '탐험가3994');
                  }}
                >
                  바로 시작 (${defaultNickname || '탐험가3994'})
                <//>
                <button
                  type="button"
                  class="btn-dark"
                  style=${{ width: '100%', padding: '12px' }}
                  onClick=${() => {
                    audio.playClick();
                    setMode('nickname');
                  }}
                >
                  ✏️ 닉네임 직접 설정하기
                </button>
              </div>
            </div>
          `
        : html`
            <form class="auth-card" onSubmit=${handleSubmit}>
              <div style=${{ fontSize: '17px', fontWeight: 800, textAlign: 'center', marginBottom: '6px' }}>
                닉네임을 설정해주세요
              </div>
              <div style=${{ fontSize: '11px', color: '#B6B5C6', textAlign: 'center', marginBottom: '14px' }}>
                (한글 2~6자, 영문 3~12자 이내)
              </div>

              <input
                class="dream-input"
                value=${nickname}
                maxLength=${12}
                onChange=${(e) => {
                  setNickname(e.target.value);
                  setError('');
                }}
                placeholder="닉네임 입력"
                autoFocus
              />

              ${error
                ? html`<div style=${{ color: '#FF7676', fontSize: '11px', marginTop: '7px' }}>${error}</div>`
                : null}

              <div style=${{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                <button
                  type="button"
                  class="btn-dark"
                  style=${{ flex: 1 }}
                  onClick=${() => setMode('welcome')}
                >
                  뒤로
                </button>
                <${SpriteButton} type="submit" variant="rect_gold" style=${{ flex: 2, minHeight: '46px' }}>
                  확인 및 시작
                <//>
              </div>
            </form>
          `}
    </div>
  `;
}

export function LobbyScreen({
  save,
  onStartPlay,
  onOpenProfile,
  onOpenSettings,
  onOpenShop,
  onOpenHousing,
  onOpenFriends,
  onOpenMissions,
}) {
  const theme = HOUSING_THEMES.find((t) => t.id === save.housing.activeTheme) || HOUSING_THEMES[0];
  const clearedCount = Object.values(save.stages).filter((s) => s.cleared).length;
  const tintOverlay =
    theme.id === 'lavender'
      ? 'rgba(130, 88, 195, 0.22)'
      : theme.id === 'golden'
      ? 'rgba(235, 165, 65, 0.18)'
      : 'transparent';

  return html`
    <div class="screen lobby-screen">
      <div class="lobby-theme-tint" style=${{ background: tintOverlay }} />

      <${TopHud}
        save=${save}
        onOpenProfile=${onOpenProfile}
        onOpenSettings=${onOpenSettings}
      />

      <div class="lobby-scene-area">
        ${clearedCount > 0
          ? html`
              <div style=${{ textAlign: 'center', marginBottom: '8px', zIndex: 3 }}>
                <span class="chapter-pill" style=${{ background: 'rgba(24,25,38,0.78)' }}>
                  ✨ 별자리 ${clearedCount}개 완성
                </span>
              </div>
            `
          : null}

        <div class="lobby-cta-wrap">
          <${SpriteButton}
            variant="stitch_gold"
            style=${{ width: '200px', height: '70px', fontSize: '21px' }}
            onClick=${() => {
              audio.playClick();
              onStartPlay();
            }}
          >
            시작
          <//>
        </div>
      </div>

      <nav class="bottom-nav" aria-label="메인 메뉴">
        <button type="button" class="nav-item" onClick=${() => { audio.playClick(); onOpenShop(); }}>
          <${NavIcon} name="shop" active=${false} />
          <span>상점</span>
        </button>
        <button type="button" class="nav-item" onClick=${() => { audio.playClick(); onOpenHousing(); }}>
          <${NavIcon} name="housing" active=${false} />
          <span>로비 하우징</span>
        </button>
        <button type="button" class="nav-item active" onClick=${() => audio.playClick()}>
          <${NavIcon} name="home" active=${true} />
          <span>홈</span>
        </button>
        <button type="button" class="nav-item" onClick=${() => { audio.playClick(); onOpenFriends(); }}>
          <${NavIcon} name="friends" active=${false} />
          <span>친구</span>
        </button>
        <button type="button" class="nav-item" onClick=${() => { audio.playClick(); onOpenMissions(); }}>
          <${NavIcon} name="mission" active=${false} />
          <span>미션</span>
        </button>
      </nav>
    </div>
  `;
}

export function StageSelectScreen({
  save,
  selectedStageId,
  onSelectStage,
  onStartStage,
  onBackLobby,
  onOpenProfile,
  onOpenSettings,
}) {
  const initialStage = getStageById(selectedStageId);
  const [chapterIdx, setChapterIdx] = useState(
    Math.max(0, CHAPTERS.findIndex((c) => c.id === initialStage.chapter))
  );
  const [heartWarn, setHeartWarn] = useState(false);

  const chapter = CHAPTERS[chapterIdx] || CHAPTERS[0];
  const nextChapter = CHAPTERS[chapterIdx + 1];
  const canGoPrev = chapterIdx > 0;
  const canGoNext =
    Boolean(nextChapter) &&
    isChapterUnlocked(nextChapter.id, save.stages, save.settings.unlockAllTest);

  const currentSelected = getStageById(selectedStageId);
  const selectedData = save.stages[currentSelected.id];
  const selectedUnlocked = isStageUnlocked(
    currentSelected.id,
    save.stages,
    save.settings.unlockAllTest
  );

  const switchChapter = (newIdx) => {
    audio.playClick();
    setChapterIdx(newIdx);
    const ch = CHAPTERS[newIdx];
    if (ch) {
      const firstOpen =
        ch.stages.find((st) => !save.stages[st.id]?.cleared) || ch.stages[ch.stages.length - 1];
      onSelectStage(firstOpen.id);
    }
  };

  const handlePlayClick = () => {
    if (!selectedUnlocked) return;
    if (save.currencies.hearts <= 0) {
      audio.playInvalid();
      setHeartWarn(true);
      setTimeout(() => setHeartWarn(false), 2400);
      return;
    }
    audio.playClick();
    onStartStage(currentSelected.id);
  };

  return html`
    <div class="screen stage-screen">
      <${TopHud}
        save=${save}
        onOpenProfile=${onOpenProfile}
        onOpenSettings=${onOpenSettings}
      />

      <div class="book-frame">
        <div
          class="book-page-inner"
          style=${{
            background: `${chapter.skyGradient.replace('100%)', '84%)')}, url('./assets/backgrounds/bg_nightsky.jpg') center/cover no-repeat`,
            backgroundBlendMode: 'soft-light',
          }}
        >
          <div class="book-spine-shadow" />

          <div class="chapter-banner">
            <span class="chapter-pill">${chapter.constellationName}</span>
            <h2 class="chapter-title">${chapter.title}</h2>
            <div style=${{ fontSize: '11px', color: 'rgba(238,235,218,0.82)' }}>
              ${chapter.subtitle}
            </div>
          </div>

          <div class="constellation-canvas">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              style=${{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }}
            >
              ${chapter.stages.slice(0, -1).map((st, idx) => {
                const next = chapter.stages[idx + 1];
                const isLit = Boolean(save.stages[st.id]?.cleared);
                return html`
                  <line
                    key=${st.id}
                    x1=${st.pos.x}
                    y1=${st.pos.y}
                    x2=${next.pos.x}
                    y2=${next.pos.y}
                    stroke=${isLit ? '#FFBE5E' : 'rgba(238,235,218,0.45)'}
                    stroke-width=${isLit ? '1.3' : '0.8'}
                    stroke-dasharray=${isLit ? 'none' : '2 2'}
                  />
                `;
              })}
            </svg>

            ${chapter.stages.map((st) => {
              const record = save.stages[st.id];
              const cleared = Boolean(record?.cleared);
              const unlocked = isStageUnlocked(st.id, save.stages, save.settings.unlockAllTest);
              const isSelected = currentSelected.id === st.id;

              return html`
                <div
                  key=${st.id}
                  class="stage-node"
                  style=${{ left: `${st.pos.x}%`, top: `${st.pos.y}%` }}
                  onClick=${() => {
                    if (!unlocked) {
                      audio.playInvalid();
                      return;
                    }
                    audio.playSelect();
                    onSelectStage(st.id);
                  }}
                >
                  <div class=${`stage-orb-sprite ${isSelected ? 'selected' : ''}`}>
                    <${SpriteImg}
                      name=${unlocked ? 'orb_glow_blank' : 'orb_dark_blank'}
                      style=${{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                    />
                    ${unlocked
                      ? html`<span class="stage-orb-text">${st.id}</span>`
                      : html`<${SpriteImg} name="icon_lock" alt="잠금" style=${{ position: 'relative', zIndex: 2, width: '16px', height: '20px' }} />`}
                  </div>
                  <div class="stage-stars">
                    ${[1, 2, 3].map(
                      (n) => html`<${StarIcon} key=${n} filled=${(record?.stars || 0) >= n} size=${14} />`
                    )}
                  </div>
                </div>
              `;
            })}
          </div>

          <div class="stage-info-card">
            <div style=${{ flex: 1, minWidth: 0 }}>
              <div style=${{ fontSize: '12px', fontWeight: 800, color: '#FFBE5E' }}>
                스테이지 ${currentSelected.id} · ${currentSelected.title}
              </div>
              <div style=${{ fontSize: '11px', color: '#EEEBDA', marginTop: '2px', lineHeight: 1.35 }}>
                ${currentSelected.story}
              </div>
              <div style=${{ fontSize: '10px', color: '#B6B5C6', marginTop: '4px' }}>
                이동 ${currentSelected.moves}회 · 최고점수 ${selectedData?.bestScore ? selectedData.bestScore.toLocaleString() : '-'}
              </div>
            </div>
            <div style=${{ display: 'flex', gap: '4px', flexShrink: 0 }}>
              ${currentSelected.goals.map(
                (g) => html`
                  <div key=${g.type} style=${{ textAlign: 'center' }}>
                    <${ButtonBlock} type=${g.type} size=${24} />
                    <div style=${{ fontSize: '10px', fontWeight: 800 }}>${g.count}</div>
                  </div>
                `
              )}
            </div>
          </div>
        </div>
      </div>

      ${heartWarn
        ? html`
            <div style=${{ textAlign: 'center', fontSize: '12px', color: '#FF7676', fontWeight: 800, paddingBottom: '4px' }}>
              ❤️ 체력이 부족합니다! 상점 또는 설정(테스트 충전)에서 보충할 수 있어요.
            </div>
          `
        : null}

      <div class="stage-bottom-bar">
        <div style=${{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            type="button"
            onClick=${() => {
              audio.playClick();
              onBackLobby();
            }}
            style=${{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer' }}
            title="로비로 돌아가기"
          >
            <${SpriteImg} name="btn_door" alt="로비" style=${{ width: '40px', height: '40px' }} />
          </button>
          <button
            type="button"
            disabled=${!canGoPrev}
            onClick=${() => switchChapter(chapterIdx - 1)}
            style=${{
              background: 'transparent',
              border: 'none',
              padding: '2px',
              cursor: canGoPrev ? 'pointer' : 'not-allowed',
              opacity: canGoPrev ? 1 : 0.35,
            }}
            title="이전 챕터"
          >
            <${SpriteImg} name="arrow_next" alt="이전" style=${{ width: '40px', height: 'auto', transform: 'scaleX(-1)' }} />
          </button>
        </div>

        <${SpriteButton}
          variant="stitch_gold"
          style=${{ width: '166px', height: '58px', fontSize: '17px', padding: '0 18px' }}
          disabled=${!selectedUnlocked}
          onClick=${handlePlayClick}
        >
          <${SpriteImg} name="heart_blank" style=${{ width: '20px', height: '18px' }} />
          시작
        <//>

        <button
          type="button"
          disabled=${!canGoNext}
          onClick=${() => switchChapter(chapterIdx + 1)}
          style=${{
            background: 'transparent',
            border: 'none',
            padding: '2px',
            cursor: canGoNext ? 'pointer' : 'not-allowed',
            opacity: canGoNext ? 1 : 0.35,
          }}
          title=${canGoNext ? '다음 챕터로 이동' : '현재 챕터의 모든 스테이지 클리어 시 해금'}
        >
          <${SpriteImg} name="arrow_next" alt="다음" style=${{ width: '40px', height: 'auto' }} />
        </button>
      </div>
    </div>
  `;
}

export function InGameScreen({
  save,
  stageId,
  onStageClear,
  onUseBooster,
  onBuyExtraMoves,
  onAbandonStage,
  onNextStage,
  onGoLobby,
  onOpenSettings,
  onBlocksMatchedStat,
}) {
  const stage = getStageById(stageId);

  const [board, setBoard] = useState(() => createInitialBoard(stage.allowedTypes));
  const [movesLeft, setMovesLeft] = useState(stage.moves);
  const [goalsLeft, setGoalsLeft] = useState(() =>
    Object.fromEntries(stage.goals.map((g) => [g.type, g.count]))
  );
  const [score, setScore] = useState(0);
  const [selectedCell, setSelectedCell] = useState(null);
  const [matchingKeys, setMatchingKeys] = useState(() => new Set());
  const [activeBooster, setActiveBooster] = useState(null);
  const [isBusy, setIsBusy] = useState(false);
  const [boardShake, setBoardShake] = useState(false);
  const [comboText, setComboText] = useState('');
  const [result, setResult] = useState(null);

  const dragRef = useRef(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    setBoard(createInitialBoard(stage.allowedTypes));
    setMovesLeft(stage.moves);
    setGoalsLeft(Object.fromEntries(stage.goals.map((g) => [g.type, g.count])));
    setScore(0);
    setSelectedCell(null);
    setMatchingKeys(new Set());
    setActiveBooster(null);
    setIsBusy(false);
    setComboText('');
    setResult(null);
  }, [stageId]);

  const wait = (ms) => new Promise((res) => setTimeout(res, ms));

  const computeStars = (finalScore) => {
    const [s1, s2, s3] = stage.starThresholds;
    if (finalScore >= s3) return 3;
    if (finalScore >= s2) return 2;
    if (finalScore >= s1) return 1;
    return 1;
  };

  const resolveBoardCascades = async (
    initialBoard,
    initialKeysToClear,
    nextMovesLeft,
    startingGoals,
    startingScore,
    initialCombo = 1
  ) => {
    setIsBusy(true);
    let currBoard = initialBoard;
    let currKeys = initialKeysToClear;
    let currGoals = { ...startingGoals };
    let currScore = startingScore;
    let combo = initialCombo;

    while (currKeys.size > 0) {
      if (!mountedRef.current) return;
      setMatchingKeys(new Set(currKeys));
      audio.playMatch(combo);

      if (combo >= 2) {
        setComboText(`Combo ×${combo}! ✨`);
      }

      await wait(270);
      if (!mountedRef.current) return;

      const { board: refilled, clearedCounts } = clearAndRefill(
        currBoard,
        currKeys,
        stage.allowedTypes
      );

      let totalRemoved = 0;
      Object.entries(clearedCounts).forEach(([t, cnt]) => {
        totalRemoved += cnt;
        if (currGoals[t] !== undefined) {
          currGoals[t] = Math.max(0, currGoals[t] - cnt);
        }
      });

      const gained = totalRemoved * 20 * combo;
      currScore += gained;
      onBlocksMatchedStat(totalRemoved);

      setGoalsLeft({ ...currGoals });
      setScore(currScore);
      setMatchingKeys(new Set());
      setBoard(refilled);

      currBoard = refilled;
      await wait(210);
      if (!mountedRef.current) return;

      currKeys = findMatches(currBoard);
      combo++;
    }

    setComboText('');

    if (findPossibleMoves(currBoard).length === 0) {
      const reshuffled = shuffleBoard(currBoard, stage.allowedTypes);
      setBoard(reshuffled);
    }

    const allGoalsDone = Object.values(currGoals).every((v) => v <= 0);
    if (allGoalsDone) {
      const moveBonus = nextMovesLeft * 45;
      const finalScore = currScore + moveBonus;
      const stars = computeStars(finalScore);
      setScore(finalScore);
      setResult({ type: 'clear', stars, finalScore, coins: stage.rewardCoins });
      audio.playClear();
      onStageClear(stage.id, stars, finalScore, stage.rewardCoins);
      setIsBusy(false);
      return;
    }

    if (nextMovesLeft <= 0) {
      setResult({ type: 'fail' });
      audio.playFail();
    }

    setIsBusy(false);
  };

  const attemptSwap = async (r1, c1, r2, c2) => {
    if (isBusy || result) return;
    if (!isAdjacent(r1, c1, r2, c2)) return;

    audio.playSwap();
    const swapped = swapTiles(board, r1, c1, r2, c2);
    const matches = findMatches(swapped);

    if (matches.size === 0) {
      audio.playInvalid();
      setBoardShake(true);
      setTimeout(() => setBoardShake(false), 320);
      return;
    }

    const nextMoves = Math.max(0, movesLeft - 1);
    setBoard(swapped);
    setMovesLeft(nextMoves);
    await resolveBoardCascades(swapped, matches, nextMoves, goalsLeft, score, 1);
  };

  const handleBoosterTrigger = async (r, c) => {
    if (isBusy || result) return;
    if (activeBooster === 'hammer') {
      if (save.boosters.hammer <= 0) return;
      onUseBooster('hammer');
      setActiveBooster(null);
      audio.playHammer();
      const targets = new Set([`${r},${c}`]);
      await resolveBoardCascades(board, targets, movesLeft, goalsLeft, score, 1);
    } else if (activeBooster === 'bomb') {
      if (save.boosters.bomb <= 0) return;
      onUseBooster('bomb');
      setActiveBooster(null);
      audio.playBomb();
      const targets = getBombAreaKeys(BOARD_ROWS, BOARD_COLS, r, c);
      await resolveBoardCascades(board, targets, movesLeft, goalsLeft, score, 1);
    }
  };

  const handleShuffleBooster = () => {
    if (isBusy || result || save.boosters.shuffle <= 0) return;
    setActiveBooster(null);
    setSelectedCell(null);
    onUseBooster('shuffle');
    audio.playShuffle();
    setBoard((prev) => shuffleBoard(prev, stage.allowedTypes));
  };

  const handleCellPointerDown = (r, c, e) => {
    if (isBusy || result) return;
    if (activeBooster === 'hammer' || activeBooster === 'bomb') {
      handleBoosterTrigger(r, c);
      return;
    }
    dragRef.current = { r, c, x: e.clientX, y: e.clientY, handledSwipe: false };
  };

  const handleCellPointerMove = (e) => {
    const d = dragRef.current;
    if (!d || d.handledSwipe || isBusy || result) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.hypot(dx, dy) < 22) return;

    d.handledSwipe = true;
    let nr = d.r;
    let nc = d.c;
    if (Math.abs(dx) > Math.abs(dy)) {
      nc += dx > 0 ? 1 : -1;
    } else {
      nr += dy > 0 ? 1 : -1;
    }
    setSelectedCell(null);
    if (nr >= 0 && nr < BOARD_ROWS && nc >= 0 && nc < BOARD_COLS) {
      attemptSwap(d.r, d.c, nr, nc);
    }
  };

  const handleCellClick = (r, c) => {
    if (isBusy || result) return;
    if (activeBooster) return;
    if (dragRef.current?.handledSwipe) {
      dragRef.current = null;
      return;
    }
    dragRef.current = null;

    if (!selectedCell) {
      audio.playSelect();
      setSelectedCell({ r, c });
      return;
    }
    if (selectedCell.r === r && selectedCell.c === c) {
      setSelectedCell(null);
      return;
    }
    if (isAdjacent(selectedCell.r, selectedCell.c, r, c)) {
      const prev = selectedCell;
      setSelectedCell(null);
      attemptSwap(prev.r, prev.c, r, c);
    } else {
      audio.playSelect();
      setSelectedCell({ r, c });
    }
  };

  const handleAddExtraMoves = () => {
    if (save.currencies.coins < 500) return;
    audio.playMatch(2);
    onBuyExtraMoves(500);
    setMovesLeft(5);
    setResult(null);
  };

  const nextStage = getNextStage(stage.id);

  return html`
    <div
      class="screen ingame-screen"
      onPointerMove=${handleCellPointerMove}
      onPointerUp=${() => {
        if (dragRef.current && !dragRef.current.handledSwipe) {
          // Click handler handles selection
        } else {
          dragRef.current = null;
        }
      }}
    >
      <!-- Top In-Game HUD matching PDF page 38 #12 -->
      <div class="ingame-header">
        <div class="moves-box">
          <div class="moves-stage-tag">${stage.id}</div>
          <div class=${`moves-number ${movesLeft <= 5 ? 'low' : ''}`}>${movesLeft}</div>
        </div>

        <div class="goals-box">
          <div class="goals-title">목표 · 점수 ${score.toLocaleString()}</div>
          <div class="goals-row">
            ${stage.goals.map((g) => {
              const rem = goalsLeft[g.type] ?? 0;
              return html`
                <div key=${g.type} class="goal-item">
                  <${ButtonBlock} type=${g.type} size=${30} />
                  <span class=${`goal-count ${rem === 0 ? 'done' : ''}`}>
                    ${rem === 0 ? '✓' : rem}
                  </span>
                </div>
              `;
            })}
          </div>
        </div>
      </div>

      ${activeBooster
        ? html`
            <div class="booster-hint-pill">
              ${activeBooster === 'hammer'
                ? '🔨 해머 활성화: 제거할 블록을 클릭하세요 (다시 누르면 취소)'
                : '💣 폭탄 활성화: 3×3 범위 중심 블록을 클릭하세요 (다시 누르면 취소)'}
            </div>
          `
        : null}

      <!-- Puzzle Board -->
      <div class=${`board-outer-frame ${boardShake ? 'board-shake' : ''}`}>
        ${comboText ? html`<div class="combo-banner">${comboText}</div>` : null}
        <div class="board-inner-frame">
          <div class="puzzle-grid">
            ${board.map((row, r) =>
              row.map((tile, c) => {
                const key = `${r},${c}`;
                const isLight = (r + c) % 2 === 0;
                const isSel = selectedCell?.r === r && selectedCell?.c === c;
                const isMatch = matchingKeys.has(key);
                return html`
                  <div
                    key=${key}
                    class=${`puzzle-cell ${isLight ? 'light' : 'dark'} ${isSel ? 'selected' : ''} ${activeBooster ? 'booster-target' : ''} ${isMatch ? 'matching' : ''}`}
                    onPointerDown=${(e) => handleCellPointerDown(r, c, e)}
                    onClick=${() => handleCellClick(r, c)}
                  >
                    ${tile
                      ? html`
                          <div key=${tile.uid} class="tile-wrapper">
                            <${ButtonBlock} type=${tile.type} size=${42} />
                          </div>
                        `
                      : null}
                  </div>
                `;
              })
            )}
          </div>
        </div>
      </div>

      <!-- Bottom Bar matching PDF page 38 #12: [Settings Gear] + [Hammer] [Bomb] [Shuffle] -->
      <div class="booster-bar">
        <button
          type="button"
          class="icon-btn"
          style=${{ width: '48px', height: '56px', borderRadius: '14px', border: 'none', background: 'transparent' }}
          onClick=${() => {
            audio.playClick();
            onOpenSettings();
          }}
          title="설정"
        >
          <${SpriteImg} name="icon_gear" style=${{ width: '38px', height: '38px' }} />
        </button>

        <button
          type="button"
          class=${`booster-btn ${activeBooster === 'hammer' ? 'active' : ''}`}
          disabled=${isBusy || save.boosters.hammer <= 0}
          onClick=${() => {
            audio.playSelect();
            setSelectedCell(null);
            setActiveBooster(activeBooster === 'hammer' ? null : 'hammer');
          }}
        >
          <span class="booster-count-badge">${save.boosters.hammer}</span>
          <${BoosterIcon} type="hammer" size=${30} />
          <span class="booster-label">해머</span>
        </button>

        <button
          type="button"
          class=${`booster-btn ${activeBooster === 'bomb' ? 'active' : ''}`}
          disabled=${isBusy || save.boosters.bomb <= 0}
          onClick=${() => {
            audio.playSelect();
            setSelectedCell(null);
            setActiveBooster(activeBooster === 'bomb' ? null : 'bomb');
          }}
        >
          <span class="booster-count-badge">${save.boosters.bomb}</span>
          <${BoosterIcon} type="bomb" size=${30} />
          <span class="booster-label">폭탄</span>
        </button>

        <button
          type="button"
          class="booster-btn"
          disabled=${isBusy || save.boosters.shuffle <= 0}
          onClick=${handleShuffleBooster}
        >
          <span class="booster-count-badge">${save.boosters.shuffle}</span>
          <${BoosterIcon} type="shuffle" size=${30} />
          <span class="booster-label">셔플</span>
        </button>
      </div>

      <!-- CLEAR Overlay matching PDF page 38 #13 -->
      ${result?.type === 'clear'
        ? html`
            <div class="result-overlay">
              <div style=${{ alignSelf: 'flex-start', marginBottom: '6px' }}>
                <span class="currency-chip">
                  <${SpriteImg} name="coin" style=${{ width: '16px', height: '16px' }} />
                  ${save.currencies.coins.toLocaleString()}
                </span>
              </div>

              <div style=${{ display: 'flex', gap: '8px', marginBottom: '4px', alignItems: 'flex-end' }}>
                <${StarIcon} filled=${result.stars >= 1} size=${40} />
                <${StarIcon} filled=${result.stars >= 2} size=${52} />
                <${StarIcon} filled=${result.stars >= 3} size=${40} />
              </div>
              <div class="result-title-clear">CLEAR!</div>
              <${OpenBookIcon} glowing=${true} width=${166} />

              <div class="result-box">
                <div style=${{ fontSize: '13px', color: '#B6B5C6', fontWeight: 700 }}>
                  스테이지 ${stage.id} 점수: <strong style=${{ color: '#FFBE5E', fontSize: '16px' }}>${result.finalScore.toLocaleString()}</strong>
                </div>
                <div style=${{ display: 'flex', alignItems: 'center', gap: '24px', marginTop: '4px' }}>
                  <div style=${{ textAlign: 'center' }}>
                    <${SpriteImg} name="coin" style=${{ width: '34px', height: '34px', margin: '0 auto 2px' }} />
                    <div style=${{ fontSize: '13px', fontWeight: 800, color: '#FFBE5E' }}>+${result.coins}</div>
                  </div>
                  <div style=${{ textAlign: 'center' }}>
                    <${SpriteImg} name="star_gold" style=${{ width: '34px', height: '34px', margin: '0 auto 2px' }} />
                    <div style=${{ fontSize: '13px', fontWeight: 800, color: '#EEEBDA' }}>별자리 +1</div>
                  </div>
                </div>
              </div>

              <div style=${{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
                ${nextStage
                  ? html`
                      <${SpriteButton}
                        variant="rect_gold"
                        style=${{ width: '220px', height: '66px', fontSize: '16px' }}
                        onClick=${() => {
                          audio.playClick();
                          onNextStage(nextStage.id);
                        }}
                      >
                        다음 스테이지 (${nextStage.id})
                      <//>
                    `
                  : html`
                      <div style=${{ textAlign: 'center', color: '#FFBE5E', fontSize: '13px', fontWeight: 800 }}>
                        🎉 준비된 모든 챕터 스테이지를 클리어했습니다!
                      </div>
                    `}
                <${SpriteButton}
                  variant="rect_cream"
                  style=${{ width: '220px', height: '62px', fontSize: '16px' }}
                  onClick=${() => {
                    audio.playClick();
                    onGoLobby();
                  }}
                >
                  로비
                <//>
              </div>
            </div>
          `
        : null}

      <!-- FAIL Overlay matching PDF page 38 #14 -->
      ${result?.type === 'fail'
        ? html`
            <div class="result-overlay">
              <div style=${{ alignSelf: 'flex-start', marginBottom: '6px' }}>
                <span class="currency-chip">
                  <${SpriteImg} name="coin" style=${{ width: '16px', height: '16px' }} />
                  ${save.currencies.coins.toLocaleString()}
                </span>
              </div>

              <div style=${{ display: 'flex', gap: '8px', marginBottom: '4px', alignItems: 'flex-end' }}>
                <${StarIcon} filled=${false} size=${40} />
                <${StarIcon} filled=${false} size=${52} />
                <${StarIcon} filled=${false} size=${40} />
              </div>
              <div class="result-title-fail">FAIL</div>
              <${OpenBookIcon} glowing=${false} width=${160} />

              <div class="result-box">
                <div style=${{ fontSize: '12px', color: '#B6B5C6', fontWeight: 700 }}>
                  현재 점수 ${score.toLocaleString()} · 남은 클리어 목표
                </div>
                <div style=${{ display: 'flex', alignItems: 'center', gap: '18px', marginTop: '4px' }}>
                  ${stage.goals.map((g) => {
                    const rem = goalsLeft[g.type] ?? 0;
                    return html`
                      <div key=${g.type} style=${{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <${ButtonBlock} type=${g.type} size=${34} />
                        <span style=${{ fontSize: '16px', fontWeight: 800, color: rem === 0 ? '#58C268' : '#EEEBDA' }}>
                          ${rem === 0 ? '완료' : rem}
                        </span>
                      </div>
                    `;
                  })}
                </div>
              </div>

              <div style=${{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
                <${SpriteButton}
                  variant="rect_gold"
                  style=${{ width: '226px', height: '66px', fontSize: '15px' }}
                  disabled=${save.currencies.coins < 500}
                  onClick=${handleAddExtraMoves}
                >
                  이동 횟수 +5
                  <${SpriteImg} name="coin" style=${{ width: '18px', height: '18px' }} />
                  500
                <//>
                ${save.currencies.coins < 500
                  ? html`
                      <div style=${{ textAlign: 'center', fontSize: '11px', color: '#FF8A8A' }}>
                        코인이 부족하여 이동 횟수를 추가할 수 없습니다.
                      </div>
                    `
                  : null}
                <${SpriteButton}
                  variant="rect_cream"
                  style=${{ width: '226px', height: '62px', fontSize: '15px' }}
                  onClick=${() => {
                    audio.playClick();
                    onAbandonStage();
                  }}
                >
                  포기
                  <${SpriteImg} name="heart_blank" style=${{ width: '18px', height: '17px' }} />
                  -1
                <//>
              </div>
            </div>
          `
        : null}
    </div>
  `;
}
