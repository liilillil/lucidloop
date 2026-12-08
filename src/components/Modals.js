import { AVATARS, HOUSING_THEMES } from '../storage.js';
import { AvatarImg, BoosterIcon, ButtonBlock, SpriteButton, SpriteImg } from './Icons.js';
import { audio } from '../audio.js';

const React = window.React;
const { useState } = React;
const html = window.htm.bind(React.createElement);

function ToggleSwitch({ checked, onChange }) {
  return html`
    <button
      type="button"
      onClick=${() => {
        audio.playClick();
        onChange(!checked);
      }}
      aria-pressed=${checked}
      style=${{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer' }}
    >
      <${SpriteImg}
        name=${checked ? 'toggle_on' : 'toggle_off'}
        alt=${checked ? 'On' : 'Off'}
        style=${{ width: '58px', height: 'auto' }}
      />
    </button>
  `;
}

export function SettingsModal({
  settings,
  onUpdateSettings,
  onClose,
  onReplayTutorial,
  onRefillTest,
  onResetSave,
  inGame = false,
  onQuitToStages,
}) {
  const [confirmReset, setConfirmReset] = useState(false);

  return html`
    <div class="modal-backdrop" onClick=${onClose}>
      <div class="modal-card" onClick=${(e) => e.stopPropagation()}>
        <div class="modal-header">
          <span class="modal-title" style=${{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <${SpriteImg} name="icon_gear" style=${{ width: '24px', height: '24px' }} />
            설정
          </span>
          <button
            type="button"
            onClick=${onClose}
            style=${{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '4px' }}
          >
            <${SpriteImg} name="icon_close" alt="닫기" style=${{ width: '18px', height: '18px' }} />
          </button>
        </div>

        <div style=${{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style=${{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style=${{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 700, fontSize: '14px' }}>
              <${SpriteImg} name="icon_sound" style=${{ width: '22px', height: '22px' }} />
              효과음
            </span>
            <${ToggleSwitch}
              checked=${settings.sfx}
              onChange=${(v) => onUpdateSettings({ sfx: v })}
            />
          </div>

          <div style=${{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style=${{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 700, fontSize: '14px' }}>
              <${SpriteImg} name="icon_music" style=${{ width: '22px', height: '22px' }} />
              배경 음악
            </span>
            <${ToggleSwitch}
              checked=${settings.bgm}
              onChange=${(v) => onUpdateSettings({ bgm: v })}
            />
          </div>

          <div style=${{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style=${{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 700, fontSize: '14px' }}>
              <${SpriteImg} name="icon_vibrate" style=${{ width: '22px', height: '22px' }} />
              진동 효과
            </span>
            <${ToggleSwitch}
              checked=${settings.vibration}
              onChange=${(v) => onUpdateSettings({ vibration: v })}
            />
          </div>

          <div style=${{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style=${{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 700, fontSize: '14px' }}>
              <${SpriteImg} name="icon_globe" style=${{ width: '22px', height: '22px' }} />
              언어
            </span>
            <select
              class="dream-input"
              style=${{ width: '116px', padding: '6px 10px', fontSize: '13px' }}
              value=${settings.language}
              onChange=${(e) => onUpdateSettings({ language: e.target.value })}
            >
              <option value="한국어">한국어</option>
              <option value="English (미리보기)">English (Preview)</option>
            </select>
          </div>
        </div>

        ${inGame
          ? html`
              <div style=${{ marginTop: '14px', textAlign: 'center' }}>
                <${SpriteButton}
                  variant="rect_cream"
                  style=${{ width: '210px', height: '56px', fontSize: '13px' }}
                  onClick=${() => {
                    audio.playClick();
                    onQuitToStages();
                  }}
                >
                  스테이지 선택으로 돌아가기
                <//>
              </div>
            `
          : null}

        <div style=${{ margin: '12px 0 6px' }}>
          <${SpriteImg} name="divider_star" style=${{ width: '100%', height: 'auto', opacity: 0.75 }} />
        </div>

        <div style=${{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style=${{ fontSize: '11px', fontWeight: 800, color: '#FFBE5E' }}>
            PROTOTYPE TEST TOOLS (기획서 7·9장 테스트 기능)
          </div>

          <div style=${{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style=${{ fontSize: '12px', color: '#EEEBDA' }}>전체 스테이지 테스트 해금</span>
            <${ToggleSwitch}
              checked=${Boolean(settings.unlockAllTest)}
              onChange=${(v) => onUpdateSettings({ unlockAllTest: v })}
            />
          </div>

          <div style=${{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <button
              type="button"
              class="btn-dark"
              style=${{ fontSize: '12px', padding: '8px 10px' }}
              onClick=${() => {
                audio.playClick();
                onReplayTutorial();
              }}
            >
              📖 튜토리얼 보기
            </button>
            <button
              type="button"
              class="btn-dark"
              style=${{ fontSize: '12px', padding: '8px 10px' }}
              onClick=${() => {
                audio.playMatch(2);
                onRefillTest();
              }}
            >
              🎁 재화·부스터 충전
            </button>
          </div>

          ${!confirmReset
            ? html`
                <button
                  type="button"
                  class="btn-dark"
                  style=${{ fontSize: '12px', color: '#FF8A8A', borderColor: 'rgba(255,118,118,0.35)' }}
                  onClick=${() => setConfirmReset(true)}
                >
                  🗑 로컬 저장 데이터 초기화
                </button>
              `
            : html`
                <div style=${{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    class="btn-dark"
                    style=${{ flex: 1, fontSize: '12px', background: '#9C2D2D' }}
                    onClick=${() => {
                      audio.playClick();
                      onResetSave();
                    }}
                  >
                    정말 초기화할까요?
                  </button>
                  <button
                    type="button"
                    class="btn-dark"
                    style=${{ fontSize: '12px' }}
                    onClick=${() => setConfirmReset(false)}
                  >
                    취소
                  </button>
                </div>
              `}
        </div>
      </div>
    </div>
  `;
}

export function ProfileModal({ player, onSave, onClose }) {
  const [nickname, setNickname] = useState(player.nickname);
  const [avatarId, setAvatarId] = useState(player.avatarId);
  const [copied, setCopied] = useState(false);

  const selectedAvatar = AVATARS.find((a) => a.id === avatarId) || AVATARS[0];

  return html`
    <div class="modal-backdrop" onClick=${onClose}>
      <div class="modal-card" onClick=${(e) => e.stopPropagation()}>
        <div class="modal-header">
          <span class="modal-title">프로필</span>
          <button
            type="button"
            onClick=${onClose}
            style=${{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '4px' }}
          >
            <${SpriteImg} name="icon_close" alt="닫기" style=${{ width: '18px', height: '18px' }} />
          </button>
        </div>

        <div style=${{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <div
            style=${{
              width: '58px',
              height: '58px',
              borderRadius: '50%',
              background: selectedAvatar.bg,
              border: '2.5px solid #FFBE5E',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            <${AvatarImg} avatar=${selectedAvatar} size=${56} />
          </div>
          <div style=${{ flex: 1 }}>
            <input
              class="dream-input"
              value=${nickname}
              maxLength=${12}
              onChange=${(e) => setNickname(e.target.value)}
              placeholder="닉네임 입력 (2~12자)"
              style=${{ padding: '7px 10px', fontSize: '14px', fontWeight: 700 }}
            />
            <div style=${{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px' }}>
              <span class="lv-badge">Lv.${player.level}</span>
              <div class="exp-mini-bar" style=${{ flex: 1, height: '7px' }}>
                <div class="exp-mini-fill" style=${{ width: `${player.exp}%` }} />
              </div>
              <span style=${{ fontSize: '10px', color: '#B6B5C6' }}>${player.exp}%</span>
            </div>
          </div>
        </div>

        <div
          style=${{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: '#1E202B',
            borderRadius: '10px',
            padding: '7px 10px',
            marginBottom: '12px',
            fontSize: '12px',
            color: '#B6B5C6',
          }}
        >
          <span>ID: ${player.playerId}</span>
          <button
            type="button"
            class="btn-dark"
            style=${{ padding: '4px 8px', fontSize: '11px' }}
            onClick=${() => {
              if (navigator.clipboard) {
                navigator.clipboard.writeText(player.playerId).catch(() => {});
              }
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
          >
            ${copied ? '복사됨!' : '복사'}
          </button>
        </div>

        <div style=${{ fontSize: '12px', fontWeight: 700, marginBottom: '8px', color: '#FFBE5E' }}>
          프로필 아이콘 선택
        </div>
        <div style=${{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '16px' }}>
          ${AVATARS.map(
            (av) => html`
              <button
                key=${av.id}
                type="button"
                onClick=${() => {
                  audio.playSelect();
                  setAvatarId(av.id);
                }}
                style=${{
                  background: av.id === avatarId ? 'rgba(255,190,94,0.22)' : '#212330',
                  border: av.id === avatarId ? '2px solid #FFBE5E' : '1.5px solid rgba(238,235,218,0.18)',
                  borderRadius: '14px',
                  padding: '6px 4px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                  cursor: 'pointer',
                  color: '#EEEBDA',
                }}
              >
                <${AvatarImg} avatar=${av} size=${44} />
                <span style=${{ fontSize: '9px', fontWeight: 700 }}>${av.name}</span>
              </button>
            `
          )}
          ${[1, 2, 3, 4, 5].map(
            (idx) => html`
              <div
                key=${`lock_${idx}`}
                style=${{
                  background: '#191B26',
                  border: '1.5px solid rgba(238,235,218,0.1)',
                  borderRadius: '14px',
                  padding: '8px 4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: 0.55,
                }}
                title="잠금"
              >
                <${SpriteImg} name="icon_lock" style=${{ width: '20px', height: '24px' }} />
              </div>
            `
          )}
        </div>

        <div style=${{ textAlign: 'center' }}>
          <${SpriteButton}
            variant="rect_gold"
            style=${{ width: '140px', height: '56px' }}
            onClick=${() => {
              audio.playClick();
              const trimmed = nickname.trim();
              onSave({ nickname: trimmed.length >= 2 ? trimmed : player.nickname, avatarId });
            }}
          >
            저장
          <//>
        </div>
      </div>
    </div>
  `;
}

export function TutorialOverlay({ onComplete }) {
  const [step, setStep] = useState(0);
  const [finishing, setFinishing] = useState(false);

  const finishTutorial = () => {
    setFinishing(true);
    audio.playClear();
    setTimeout(() => {
      onComplete();
    }, 1050);
  };

  if (finishing) {
    return html`
      <div class="modal-backdrop">
        <div
          class="modal-card"
          style=${{ textAlign: 'center', padding: '30px 20px', borderColor: '#FFBE5E' }}
        >
          <div style=${{ fontSize: '36px', marginBottom: '10px' }}>✨</div>
          <div style=${{ fontSize: '18px', fontWeight: 800, color: '#FFBE5E', marginBottom: '6px' }}>
            튜토리얼 클리어!
          </div>
          <div style=${{ fontSize: '13px', color: '#EEEBDA' }}>
            게임 로비로 이동합니다...
          </div>
        </div>
      </div>
    `;
  }

  return html`
    <div class="modal-backdrop">
      <div class="modal-card" style=${{ borderColor: '#FFBE5E', position: 'relative' }}>
        <div style=${{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <span style=${{ fontSize: '12px', fontWeight: 800, color: '#FFBE5E' }}>
            튜토리얼 (${step + 1}/3)
          </span>
          <button
            type="button"
            class="btn-dark"
            style=${{ padding: '4px 10px', fontSize: '11px' }}
            onClick=${() => {
              audio.playClick();
              finishTutorial();
            }}
          >
            건너뛰기 ⏭
          </button>
        </div>

        ${step === 0
          ? html`
              <div style=${{ textAlign: 'center' }}>
                <div style=${{ fontSize: '16px', fontWeight: 800, marginBottom: '8px' }}>
                  조각을 스와이프해 같은 모양끼리 맞춥니다!
                </div>
                <div
                  style=${{
                    background: '#EEEBDA',
                    color: '#232430',
                    borderRadius: '16px',
                    padding: '14px',
                    margin: '10px 0 14px',
                  }}
                >
                  <div style=${{ display: 'grid', gridTemplateColumns: 'repeat(3, 44px)', gap: '6px', justifyContent: 'center' }}>
                    <div style=${{ opacity: 0.45 }}><${ButtonBlock} type="square" size=${42} /></div>
                    <div><${ButtonBlock} type="heart" size=${42} /></div>
                    <div style=${{ opacity: 0.45 }}><${ButtonBlock} type="triangle" size=${42} /></div>

                    <div style=${{ opacity: 0.45 }}><${ButtonBlock} type="circle" size=${42} /></div>
                    <div><${ButtonBlock} type="heart" size=${42} /></div>
                    <div style=${{ opacity: 0.45 }}><${ButtonBlock} type="gear" size=${42} /></div>

                    <div style=${{ opacity: 0.45 }}><${ButtonBlock} type="triangle" size=${42} /></div>
                    <div style=${{ border: '2px dashed #FFBE5E', borderRadius: '10px', background: 'rgba(255,190,94,0.25)' }}>
                      <${ButtonBlock} type="gear" size=${42} />
                    </div>
                    <div style=${{ transform: 'translateX(-6px)' }}>
                      <${ButtonBlock} type="heart" size=${42} />
                    </div>
                  </div>
                  <div style=${{ fontSize: '12px', fontWeight: 800, marginTop: '8px', color: '#4B483D' }}>
                    👆 드래그(스와이프) 또는 두 블록을 차례로 클릭!
                  </div>
                </div>
                <p style=${{ fontSize: '12px', color: '#B6B5C6', lineHeight: 1.5, margin: '0 0 14px' }}>
                  가로 또는 세로로 같은 단추 3개 이상을 연결하면 제거되며, 연쇄 매칭 시 보너스 점수를 얻어요.
                </p>
              </div>
            `
          : null}

        ${step === 1
          ? html`
              <div style=${{ textAlign: 'center' }}>
                <div style=${{ fontSize: '16px', fontWeight: 800, marginBottom: '8px' }}>
                  이동 횟수 안에 목표 단추를 모으세요!
                </div>
                <div
                  style=${{
                    background: '#202230',
                    border: '1.5px solid rgba(255,190,94,0.35)',
                    borderRadius: '16px',
                    padding: '14px',
                    margin: '10px 0 14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-around',
                  }}
                >
                  <div>
                    <div style=${{ fontSize: '11px', color: '#FFBE5E', fontWeight: 800 }}>남은 이동 횟수</div>
                    <div style=${{ fontSize: '28px', fontWeight: 900 }}>18</div>
                  </div>
                  <div style=${{ width: '1px', height: '42px', background: 'rgba(238,235,218,0.2)' }} />
                  <div style=${{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style=${{ textAlign: 'center' }}>
                      <${ButtonBlock} type="gear" size=${32} />
                      <div style=${{ fontSize: '12px', fontWeight: 800 }}>12</div>
                    </div>
                    <div style=${{ textAlign: 'center' }}>
                      <${ButtonBlock} type="heart" size=${32} />
                      <div style=${{ fontSize: '12px', fontWeight: 800 }}>12</div>
                    </div>
                  </div>
                </div>
                <p style=${{ fontSize: '12px', color: '#B6B5C6', lineHeight: 1.5, margin: '0 0 14px' }}>
                  유효한 블록 교환만 이동 횟수가 1회 차감됩니다. 스테이지를 클리어하면 책 페이지의 별자리가 완성돼요!
                </p>
              </div>
            `
          : null}

        ${step === 2
          ? html`
              <div style=${{ textAlign: 'center' }}>
                <div style=${{ fontSize: '16px', fontWeight: 800, marginBottom: '8px' }}>
                  3가지 부스터로 위기를 돌파하세요!
                </div>
                <div style=${{ display: 'flex', flexDirection: 'column', gap: '8px', margin: '10px 0 14px', textAlign: 'left' }}>
                  <div style=${{ display: 'flex', alignItems: 'center', gap: '10px', background: '#202230', padding: '9px 12px', borderRadius: '12px' }}>
                    <${BoosterIcon} type="hammer" size=${32} />
                    <div>
                      <div style=${{ fontSize: '13px', fontWeight: 800, color: '#FFBE5E' }}>해머 (Hammer)</div>
                      <div style=${{ fontSize: '11px', color: '#B6B5C6' }}>선택한 블록 1개를 즉시 제거합니다.</div>
                    </div>
                  </div>
                  <div style=${{ display: 'flex', alignItems: 'center', gap: '10px', background: '#202230', padding: '9px 12px', borderRadius: '12px' }}>
                    <${BoosterIcon} type="bomb" size=${32} />
                    <div>
                      <div style=${{ fontSize: '13px', fontWeight: 800, color: '#FFBE5E' }}>폭탄 (Bomb)</div>
                      <div style=${{ fontSize: '11px', color: '#B6B5C6' }}>선택한 위치를 중심으로 3×3 영역을 제거합니다.</div>
                    </div>
                  </div>
                  <div style=${{ display: 'flex', alignItems: 'center', gap: '10px', background: '#202230', padding: '9px 12px', borderRadius: '12px' }}>
                    <${BoosterIcon} type="shuffle" size=${32} />
                    <div>
                      <div style=${{ fontSize: '13px', fontWeight: 800, color: '#FFBE5E' }}>셔플 (Shuffle)</div>
                      <div style=${{ fontSize: '11px', color: '#B6B5C6' }}>보드 위 블록의 위치를 무작위로 재배치합니다.</div>
                    </div>
                  </div>
                </div>
              </div>
            `
          : null}

        <div style=${{ display: 'flex', gap: '8px', justifyContent: 'center', alignItems: 'center' }}>
          ${step > 0
            ? html`
                <button
                  type="button"
                  class="btn-dark"
                  style=${{ flex: 1, height: '48px' }}
                  onClick=${() => {
                    audio.playClick();
                    setStep(step - 1);
                  }}
                >
                  이전
                </button>
              `
            : null}
          <${SpriteButton}
            variant="rect_gold"
            style=${{ width: '180px', height: '54px', fontSize: '13px' }}
            onClick=${() => {
              audio.playClick();
              if (step < 2) setStep(step + 1);
              else finishTutorial();
            }}
          >
            ${step < 2 ? '다음 안내 →' : '꿈속 모험 시작하기 ✨'}
          <//>
        </div>
      </div>
    </div>
  `;
}

export function ShopModal({ save, onBuyBooster, onBuyHeart, onClose }) {
  const items = [
    { key: 'hammer', name: '해머 ×1', price: 200 },
    { key: 'bomb', name: '폭탄 ×1', price: 350 },
    { key: 'shuffle', name: '셔플 ×1', price: 250 },
  ];

  return html`
    <div class="modal-backdrop" onClick=${onClose}>
      <div class="modal-card" onClick=${(e) => e.stopPropagation()}>
        <div class="modal-header">
          <span class="modal-title">상점</span>
          <button
            type="button"
            onClick=${onClose}
            style=${{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '4px' }}
          >
            <${SpriteImg} name="icon_close" alt="닫기" style=${{ width: '18px', height: '18px' }} />
          </button>
        </div>

        <div style=${{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '12px' }}>
          <span style=${{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
            <${SpriteImg} name="coin" style=${{ width: '18px', height: '18px' }} />
            <strong style=${{ color: '#FFBE5E' }}>${save.currencies.coins.toLocaleString()}</strong>
          </span>
          <span style=${{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
            <span class="heart-badge-wrap">
              <${SpriteImg} name="heart_blank" style=${{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
              <span class="heart-badge-num">${save.currencies.hearts}</span>
            </span>
            <span>체력 ${save.currencies.hearts}/${save.currencies.maxHearts}</span>
          </span>
        </div>

        <div style=${{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '12px' }}>
          ${items.map((item) => {
            const canBuy = save.currencies.coins >= item.price;
            return html`
              <div key=${item.key} class="shop-arched-card">
                <div style=${{ marginTop: '14px' }}>
                  <${BoosterIcon} type=${item.key} size=${44} />
                </div>
                <div style=${{ fontSize: '11px', fontWeight: 800, textAlign: 'center' }}>
                  ${item.name}
                  <div style=${{ fontSize: '10px', opacity: 0.75 }}>(보유 ${save.boosters[item.key]})</div>
                </div>
                <button
                  type="button"
                  disabled=${!canBuy}
                  onClick=${() => {
                    audio.playMatch(1);
                    onBuyBooster(item.key, item.price);
                  }}
                  style=${{
                    background: 'transparent',
                    border: 'none',
                    fontWeight: 900,
                    fontSize: '11px',
                    color: canBuy ? '#232430' : '#7A6B54',
                    cursor: canBuy ? 'pointer' : 'not-allowed',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '3px',
                    padding: '4px 6px',
                  }}
                >
                  <${SpriteImg} name="coin" style=${{ width: '14px', height: '14px' }} />
                  ${item.price}
                </button>
              </div>
            `;
          })}
        </div>

        <div
          style=${{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: '#222432',
            borderRadius: '14px',
            padding: '10px 12px',
            border: '1px solid rgba(255,118,118,0.28)',
          }}
        >
          <div style=${{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <${SpriteImg} name="heart_blank" style=${{ width: '24px', height: '24px' }} />
            <div>
              <div style=${{ fontSize: '13px', fontWeight: 800 }}>체력 전부 회복</div>
              <div style=${{ fontSize: '11px', color: '#B6B5C6' }}>스테이지 체력을 최대치로 채웁니다.</div>
            </div>
          </div>
          <${SpriteButton}
            variant="rect_gold"
            style=${{ minWidth: '82px', minHeight: '38px', padding: '6px 12px', fontSize: '12px' }}
            disabled=${save.currencies.coins < 150 || save.currencies.hearts >= save.currencies.maxHearts}
            onClick=${() => {
              audio.playMatch(2);
              onBuyHeart(150);
            }}
          >
            <${SpriteImg} name="coin" style=${{ width: '14px', height: '14px' }} />
            150
          <//>
        </div>
      </div>
    </div>
  `;
}

export function HousingModal({ save, onSelectTheme, onClose }) {
  const filterIcons = ['filter_sliders', 'filter_clock', 'filter_chair', 'filter_bed', 'filter_curtain', 'filter_wardrobe', 'filter_lamp', 'filter_bear'];
  return html`
    <div class="modal-backdrop" onClick=${onClose}>
      <div class="modal-card" onClick=${(e) => e.stopPropagation()}>
        <div class="modal-header">
          <span class="modal-title">로비 하우징</span>
          <button
            type="button"
            onClick=${onClose}
            style=${{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '4px' }}
          >
            <${SpriteImg} name="icon_close" alt="닫기" style=${{ width: '18px', height: '18px' }} />
          </button>
        </div>

        <div style=${{ display: 'flex', justifyContent: 'space-between', padding: '6px 8px', background: '#EEEBDA', borderRadius: '10px', marginBottom: '12px' }}>
          ${filterIcons.map(
            (ic) => html`<${SpriteImg} key=${ic} name=${ic} style=${{ width: '20px', height: '20px' }} />`
          )}
        </div>

        <p style=${{ fontSize: '12px', color: '#B6B5C6', margin: '0 0 12px' }}>
          꿈속 방의 테마를 선택해 로비 배경 분위기를 바꿀 수 있습니다.
        </p>
        <div style=${{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          ${HOUSING_THEMES.map((theme) => {
            const owned = save.housing.ownedThemes.includes(theme.id);
            const active = save.housing.activeTheme === theme.id;
            return html`
              <div
                key=${theme.id}
                style=${{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: '#222432',
                  border: active ? '2px solid #FFBE5E' : '1px solid rgba(238,235,218,0.16)',
                  borderRadius: '14px',
                  padding: '10px 12px',
                }}
              >
                <div style=${{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style=${{ width: '28px', height: '28px', borderRadius: '8px', background: theme.accent, border: `2px solid ${theme.lampGlow}` }} />
                  <div>
                    <div style=${{ fontSize: '13px', fontWeight: 800 }}>${theme.name}</div>
                    <div style=${{ fontSize: '11px', color: '#B6B5C6' }}>
                      ${active ? '현재 적용 중' : owned ? '보유 중' : `가격: ${theme.price} 코인`}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  class=${active ? 'btn-dark' : 'btn-gold'}
                  style=${{ padding: '7px 12px', fontSize: '12px' }}
                  disabled=${active || (!owned && save.currencies.coins < theme.price)}
                  onClick=${() => {
                    audio.playClick();
                    onSelectTheme(theme);
                  }}
                >
                  ${active ? '적용됨' : owned ? '적용' : `${theme.price}`}
                </button>
              </div>
            `;
          })}
        </div>
      </div>
    </div>
  `;
}

export function MissionsModal({ save, onClaim, onClose }) {
  const [tab, setTab] = useState('daily');

  const dailyList = [
    { id: 'd_clear1', title: '오늘의 스테이지 1회 클리어', progress: Math.min(save.stats.stagesClearedTotal, 1), target: 1, reward: 200 },
    { id: 'd_boost1', title: '부스터 아이템 1회 사용하기', progress: Math.min(save.stats.boostersUsedTotal, 1), target: 1, reward: 150 },
    { id: 'd_match30', title: '단추 블록 30개 이상 맞추기', progress: Math.min(save.stats.blocksMatchedTotal, 30), target: 30, reward: 250 },
  ];

  const achieveList = [
    { id: 'a_ch1', title: '제1장 별자리 완성 (5스테이지 클리어)', progress: Object.values(save.stages).filter((s) => s.cleared).length, target: 5, reward: 500 },
    { id: 'a_match200', title: '누적 단추 블록 200개 제거', progress: Math.min(save.stats.blocksMatchedTotal, 200), target: 200, reward: 400 },
  ];

  const list = tab === 'daily' ? dailyList : achieveList;

  return html`
    <div class="modal-backdrop" onClick=${onClose}>
      <div class="modal-card" onClick=${(e) => e.stopPropagation()}>
        <div class="modal-header">
          <span class="modal-title">${tab === 'daily' ? '일일 미션' : '업적'}</span>
          <button
            type="button"
            onClick=${onClose}
            style=${{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '4px' }}
          >
            <${SpriteImg} name="icon_close" alt="닫기" style=${{ width: '18px', height: '18px' }} />
          </button>
        </div>

        <div style=${{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
          <button
            type="button"
            class=${tab === 'daily' ? 'btn-gold' : 'btn-dark'}
            style=${{ flex: 1, padding: '8px', fontSize: '13px' }}
            onClick=${() => setTab('daily')}
          >
            일일 미션
          </button>
          <button
            type="button"
            class=${tab === 'achieve' ? 'btn-gold' : 'btn-dark'}
            style=${{ flex: 1, padding: '8px', fontSize: '13px' }}
            onClick=${() => setTab('achieve')}
          >
            업적
          </button>
        </div>

        <div style=${{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
          ${list.map((m) => {
            const claimed = save.claimedMissions.includes(m.id);
            const ready = m.progress >= m.target && !claimed;
            const pct = Math.min(100, Math.round((m.progress / m.target) * 100));
            return html`
              <div
                key=${m.id}
                style=${{
                  background: '#222432',
                  borderRadius: '14px',
                  padding: '10px 12px',
                  border: ready ? '1.5px solid #FFBE5E' : '1px solid rgba(238,235,218,0.14)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <div style=${{ flex: 1 }}>
                  <div style=${{ fontSize: '13px', fontWeight: 700, marginBottom: '5px' }}>${m.title}</div>
                  <div style=${{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style=${{ flex: 1, height: '7px', background: '#161722', borderRadius: '999px', overflow: 'hidden' }}>
                      <div style=${{ width: `${pct}%`, height: '100%', background: '#FFBE5E' }} />
                    </div>
                    <span style=${{ fontSize: '11px', color: '#B6B5C6' }}>${m.progress}/${m.target}</span>
                  </div>
                </div>
                <button
                  type="button"
                  class=${ready ? 'btn-gold' : 'btn-dark'}
                  style=${{ padding: '7px 10px', fontSize: '11px', minWidth: '70px' }}
                  disabled=${!ready}
                  onClick=${() => {
                    audio.playClear();
                    onClaim(m.id, m.reward);
                  }}
                >
                  ${claimed ? '완료' : ready ? `+${m.reward}` : '진행중'}
                </button>
              </div>
            `;
          })}
        </div>
      </div>
    </div>
  `;
}

export function FriendsModal({ onClose }) {
  const friends = [
    { name: '친구0552', stage: '3-5', avatar: AVATARS[0] },
    { name: '친구1428', stage: '2-4', avatar: AVATARS[2] },
    { name: '친구2142', stage: '1-5', avatar: AVATARS[1] },
  ];
  return html`
    <div class="modal-backdrop" onClick=${onClose}>
      <div
        class="modal-card"
        onClick=${(e) => e.stopPropagation()}
        style=${{
          background: "linear-gradient(180deg, rgba(28,31,48,0.86), rgba(22,24,36,0.92)), url('./assets/backgrounds/bg_nightsky.jpg') center/cover no-repeat",
        }}
      >
        <div class="modal-header">
          <span class="modal-title">친구</span>
          <button
            type="button"
            onClick=${onClose}
            style=${{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '4px' }}
          >
            <${SpriteImg} name="icon_close" alt="닫기" style=${{ width: '18px', height: '18px' }} />
          </button>
        </div>
        <p style=${{ fontSize: '11px', color: '#B6B5C6', margin: '0 0 10px' }}>
          기획서 5·6장 기준 UI 미리보기 화면입니다. (실제 서버 연동 제외)
        </p>
        <div style=${{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          ${friends.map(
            (f) => html`
              <div
                key=${f.name}
                style=${{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: 'rgba(26, 28, 42, 0.85)',
                  border: '1px solid rgba(238,235,218,0.16)',
                  borderRadius: '14px',
                  padding: '9px 12px',
                }}
              >
                <div style=${{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <${AvatarImg} avatar=${f.avatar} size=${36} />
                  <div>
                    <div style=${{ fontSize: '13px', fontWeight: 700 }}>${f.name}</div>
                    <div style=${{ fontSize: '11px', color: '#B6B5C6' }}>현재 스테이지 ${f.stage}</div>
                  </div>
                </div>
                <div style=${{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <${SpriteImg} name="heart_send" alt="보내기" style=${{ width: '24px', height: '20px' }} />
                  <${SpriteImg} name="heart_recv" alt="받기" style=${{ width: '24px', height: '20px', opacity: 0.55 }} />
                </div>
              </div>
            `
          )}
        </div>
      </div>
    </div>
  `;
}
