import {
  loadSave,
  persistSave,
  resetSave,
} from './storage.js';
import { ALL_STAGES } from './stages.js';
import { audio } from './audio.js';
import {
  AuthScreen,
  InGameScreen,
  LobbyScreen,
  SplashScreen,
  StageSelectScreen,
} from './components/Screens.js';
import {
  FriendsModal,
  HousingModal,
  MissionsModal,
  ProfileModal,
  SettingsModal,
  ShopModal,
  TutorialOverlay,
} from './components/Modals.js';

const React = window.React;
const ReactDOM = window.ReactDOM;
const { useState, useEffect, useCallback, useMemo } = React;
const html = window.htm.bind(React.createElement);

function getDefaultSelectedStage(stagesSave) {
  const firstUncleared = ALL_STAGES.find((st) => !stagesSave[st.id]?.cleared);
  return firstUncleared ? firstUncleared.id : ALL_STAGES[ALL_STAGES.length - 1].id;
}

function App() {
  const [save, setSave] = useState(() => loadSave());
  const [screen, setScreen] = useState('splash'); // splash | auth | lobby | stages | game
  const [selectedStageId, setSelectedStageId] = useState(() =>
    getDefaultSelectedStage(loadSave().stages)
  );
  const [activeStageId, setActiveStageId] = useState('1-1');
  const [activeModal, setActiveModal] = useState(null); // null | settings | profile | shop | housing | friends | missions
  const [showTutorial, setShowTutorial] = useState(false);

  const updateSave = useCallback((updater) => {
    setSave((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      persistSave(next);
      return next;
    });
  }, []);

  useEffect(() => {
    audio.setSettings(save.settings);
  }, [save.settings]);

  const bgStars = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 42; i++) {
      arr.push({
        id: i,
        left: `${(i * 37) % 100}%`,
        top: `${(i * 61) % 100}%`,
        size: `${2 + (i % 3)}px`,
        delay: `${(i % 7) * 0.45}s`,
      });
    }
    return arr;
  }, []);

  const handleSplashFinish = useCallback(() => {
    if (save.accountCreated) {
      setScreen('lobby');
      if (!save.tutorialCompleted) {
        setShowTutorial(true);
      }
    } else {
      setScreen('auth');
    }
  }, [save.accountCreated, save.tutorialCompleted]);

  const handleAuthComplete = (nickname) => {
    updateSave((prev) => ({
      ...prev,
      accountCreated: true,
      player: { ...prev.player, nickname },
    }));
    setScreen('lobby');
    if (!save.tutorialCompleted) {
      setShowTutorial(true);
    }
  };

  const handleStartStage = (stageId) => {
    setActiveStageId(stageId);
    setSelectedStageId(stageId);
    updateSave((prev) => ({
      ...prev,
      stats: { ...prev.stats, gamesPlayedToday: prev.stats.gamesPlayedToday + 1 },
    }));
    setScreen('game');
  };

  const handleStageClear = (stageId, stars, finalScore, rewardCoins) => {
    updateSave((prev) => {
      const prevRec = prev.stages[stageId] || { cleared: false, stars: 0, bestScore: 0 };
      const wasCleared = prevRec.cleared;
      const nextExp = prev.player.exp + 25;
      const levelUp = nextExp >= 100;
      const nextStages = {
        ...prev.stages,
        [stageId]: {
          cleared: true,
          stars: Math.max(prevRec.stars, stars),
          bestScore: Math.max(prevRec.bestScore, finalScore),
        },
      };
      return {
        ...prev,
        player: {
          ...prev.player,
          level: prev.player.level + (levelUp ? 1 : 0),
          exp: nextExp % 100,
        },
        currencies: {
          ...prev.currencies,
          coins: prev.currencies.coins + rewardCoins,
        },
        stages: nextStages,
        stats: {
          ...prev.stats,
          stagesClearedTotal: prev.stats.stagesClearedTotal + (wasCleared ? 0 : 1),
        },
      };
    });
  };

  const handleUseBooster = (boosterKey) => {
    updateSave((prev) => ({
      ...prev,
      boosters: {
        ...prev.boosters,
        [boosterKey]: Math.max(0, (prev.boosters[boosterKey] || 0) - 1),
      },
      stats: {
        ...prev.stats,
        boostersUsedTotal: prev.stats.boostersUsedTotal + 1,
      },
    }));
  };

  const handleBlocksMatchedStat = (count) => {
    updateSave((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        blocksMatchedTotal: prev.stats.blocksMatchedTotal + count,
      },
    }));
  };

  const handleBuyExtraMoves = (cost) => {
    updateSave((prev) => ({
      ...prev,
      currencies: {
        ...prev.currencies,
        coins: Math.max(0, prev.currencies.coins - cost),
      },
    }));
  };

  const handleAbandonStage = () => {
    updateSave((prev) => ({
      ...prev,
      currencies: {
        ...prev.currencies,
        hearts: Math.max(0, prev.currencies.hearts - 1),
      },
    }));
    setScreen('stages');
  };

  const handleNextStage = (nextId) => {
    setSelectedStageId(nextId);
    setActiveStageId(nextId);
  };

  return html`
    <div class="app-shell">
      <div class="desktop-cosmos-bg">
        ${bgStars.map(
          (st) => html`
            <span
              key=${st.id}
              class="cosmos-star"
              style=${{
                left: st.left,
                top: st.top,
                width: st.size,
                height: st.size,
                animationDelay: st.delay,
              }}
            />
          `
        )}
      </div>

      <main class="phone-frame" aria-label="LUCID LOOP 게임 화면">
        ${screen === 'splash'
          ? html`<${SplashScreen} onFinish=${handleSplashFinish} />`
          : null}

        ${screen === 'auth'
          ? html`<${AuthScreen} defaultNickname=${save.player.nickname} onComplete=${handleAuthComplete} />`
          : null}

        ${screen === 'lobby'
          ? html`
              <${LobbyScreen}
                save=${save}
                onStartPlay=${() => {
                  setSelectedStageId(getDefaultSelectedStage(save.stages));
                  setScreen('stages');
                }}
                onOpenProfile=${() => setActiveModal('profile')}
                onOpenSettings=${() => setActiveModal('settings')}
                onOpenShop=${() => setActiveModal('shop')}
                onOpenHousing=${() => setActiveModal('housing')}
                onOpenFriends=${() => setActiveModal('friends')}
                onOpenMissions=${() => setActiveModal('missions')}
              />
            `
          : null}

        ${screen === 'stages'
          ? html`
              <${StageSelectScreen}
                save=${save}
                selectedStageId=${selectedStageId}
                onSelectStage=${setSelectedStageId}
                onStartStage=${handleStartStage}
                onBackLobby=${() => setScreen('lobby')}
                onOpenProfile=${() => setActiveModal('profile')}
                onOpenSettings=${() => setActiveModal('settings')}
              />
            `
          : null}

        ${screen === 'game'
          ? html`
              <${InGameScreen}
                save=${save}
                stageId=${activeStageId}
                onStageClear=${handleStageClear}
                onUseBooster=${handleUseBooster}
                onBuyExtraMoves=${handleBuyExtraMoves}
                onAbandonStage=${handleAbandonStage}
                onNextStage=${handleNextStage}
                onGoLobby=${() => setScreen('lobby')}
                onOpenSettings=${() => setActiveModal('settings')}
                onBlocksMatchedStat=${handleBlocksMatchedStat}
              />
            `
          : null}

        ${activeModal === 'settings'
          ? html`
              <${SettingsModal}
                settings=${save.settings}
                inGame=${screen === 'game'}
                onQuitToStages=${() => {
                  setActiveModal(null);
                  setScreen('stages');
                }}
                onUpdateSettings=${(patch) =>
                  updateSave((prev) => ({
                    ...prev,
                    settings: { ...prev.settings, ...patch },
                  }))
                }
                onReplayTutorial=${() => {
                  setActiveModal(null);
                  setShowTutorial(true);
                }}
                onRefillTest=${() => {
                  updateSave((prev) => ({
                    ...prev,
                    currencies: {
                      ...prev.currencies,
                      hearts: prev.currencies.maxHearts,
                      coins: prev.currencies.coins + 1000,
                    },
                    boosters: {
                      hammer: prev.boosters.hammer + 3,
                      bomb: prev.boosters.bomb + 3,
                      shuffle: prev.boosters.shuffle + 3,
                    },
                  }));
                }}
                onResetSave=${() => {
                  const fresh = resetSave();
                  setSave(fresh);
                  setSelectedStageId('1-1');
                  setActiveModal(null);
                  setShowTutorial(false);
                  setScreen('splash');
                }}
                onClose=${() => setActiveModal(null)}
              />
            `
          : null}

        ${activeModal === 'profile'
          ? html`
              <${ProfileModal}
                player=${save.player}
                onSave=${(patch) => {
                  updateSave((prev) => ({
                    ...prev,
                    player: { ...prev.player, ...patch },
                  }));
                  setActiveModal(null);
                }}
                onClose=${() => setActiveModal(null)}
              />
            `
          : null}

        ${activeModal === 'shop'
          ? html`
              <${ShopModal}
                save=${save}
                onBuyBooster=${(key, price) =>
                  updateSave((prev) => ({
                    ...prev,
                    currencies: { ...prev.currencies, coins: prev.currencies.coins - price },
                    boosters: { ...prev.boosters, [key]: (prev.boosters[key] || 0) + 1 },
                  }))
                }
                onBuyHeart=${(price) =>
                  updateSave((prev) => ({
                    ...prev,
                    currencies: {
                      ...prev.currencies,
                      coins: prev.currencies.coins - price,
                      hearts: prev.currencies.maxHearts,
                    },
                  }))
                }
                onClose=${() => setActiveModal(null)}
              />
            `
          : null}

        ${activeModal === 'housing'
          ? html`
              <${HousingModal}
                save=${save}
                onSelectTheme=${(theme) =>
                  updateSave((prev) => {
                    const owned = prev.housing.ownedThemes.includes(theme.id);
                    return {
                      ...prev,
                      currencies: {
                        ...prev.currencies,
                        coins: owned ? prev.currencies.coins : prev.currencies.coins - theme.price,
                      },
                      housing: {
                        ...prev.housing,
                        ownedThemes: owned ? prev.housing.ownedThemes : [...prev.housing.ownedThemes, theme.id],
                        activeTheme: theme.id,
                      },
                    };
                  })
                }
                onClose=${() => setActiveModal(null)}
              />
            `
          : null}

        ${activeModal === 'missions'
          ? html`
              <${MissionsModal}
                save=${save}
                onClaim=${(id, reward) =>
                  updateSave((prev) => ({
                    ...prev,
                    currencies: { ...prev.currencies, coins: prev.currencies.coins + reward },
                    claimedMissions: [...prev.claimedMissions, id],
                  }))
                }
                onClose=${() => setActiveModal(null)}
              />
            `
          : null}

        ${activeModal === 'friends'
          ? html`<${FriendsModal} onClose=${() => setActiveModal(null)} />`
          : null}

        ${showTutorial
          ? html`
              <${TutorialOverlay}
                onComplete=${() => {
                  updateSave((prev) => ({ ...prev, tutorialCompleted: true }));
                  setShowTutorial(false);
                }}
              />
            `
          : null}
      </main>
    </div>
  `;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(html`<${App} />`);
