// Sprite-backed UI & Asset Components using sliced PNGs from 2024001100 김소연 개인 UI.pdf
const React = window.React;
const html = window.htm.bind(React.createElement);

export function SpriteImg({ name, alt = '', className = '', style = {} }) {
  return html`
    <img
      src=${`./assets/sprites/${name}.png`}
      alt=${alt}
      class=${className}
      draggable="false"
      style=${{ display: 'block', objectFit: 'contain', ...style }}
    />
  `;
}

export function AvatarImg({ avatar, size = 30, style = {} }) {
  return html`
    <img
      src=${avatar.img}
      alt=${avatar.name}
      draggable="false"
      style=${{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        objectFit: 'cover',
        display: 'block',
        ...style,
      }}
    />
  `;
}

export function LucidLogo({ size = 210 }) {
  return html`
    <${SpriteImg}
      name="logo_lucid_loop"
      alt="LUCID LOOP"
      style=${{ width: `${size}px`, height: 'auto', margin: '0 auto' }}
    />
  `;
}

export function ButtonBlock({ type, size = 40 }) {
  return html`
    <${SpriteImg}
      name=${`block_${type}`}
      alt=${type}
      style=${{ width: `${size}px`, height: `${size}px` }}
    />
  `;
}

export function BoosterIcon({ type, size = 32 }) {
  return html`
    <${SpriteImg}
      name=${`booster_${type}`}
      alt=${type}
      style=${{ width: `${size}px`, height: `${size}px` }}
    />
  `;
}

export function OpenBookIcon({ glowing = true, width = 160 }) {
  return html`
    <${SpriteImg}
      name=${glowing ? 'book_glow' : 'book_dim'}
      alt="book"
      style=${{ width: `${width}px`, height: 'auto', filter: glowing ? 'drop-shadow(0 0 14px rgba(255, 190, 94, 0.55))' : 'none' }}
    />
  `;
}

export function StarIcon({ filled = true, size = 26 }) {
  return html`
    <${SpriteImg}
      name=${filled ? 'star_gold' : 'star_dark'}
      alt=${filled ? 'star' : 'empty star'}
      style=${{ width: `${size}px`, height: `${size}px` }}
    />
  `;
}

export function NavIcon({ name, active }) {
  return html`
    <${SpriteImg}
      name=${`nav_${name}`}
      alt=${name}
      style=${{
        width: '26px',
        height: '26px',
        opacity: active ? 1 : 0.62,
        filter: active ? 'drop-shadow(0 0 6px rgba(255, 190, 94, 0.7))' : 'none',
      }}
    />
  `;
}

export function SpriteButton({
  variant = 'stitch_gold', // stitch_gold | rect_gold | rect_cream
  children,
  onClick,
  disabled = false,
  style = {},
  type = 'button',
}) {
  const spriteMap = {
    stitch_gold: 'btn_stitch_gold',
    rect_gold: 'btn_rect_gold',
    rect_cream: 'btn_rect_cream',
  };
  const spriteName = spriteMap[variant] || 'btn_rect_gold';
  return html`
    <button
      type=${type}
      disabled=${disabled}
      onClick=${onClick}
      class="sprite-btn"
      style=${{
        backgroundImage: `url('./assets/sprites/${spriteName}.png')`,
        ...style,
      }}
    >
      <span class="sprite-btn-label">${children}</span>
    </button>
  `;
}

export function CelestialCrest({ size = 110 }) {
  return html`
    <svg width=${size} height=${size} viewBox="0 0 120 120" fill="none">
      <circle cx="60" cy="62" r="44" stroke="#FFBE5E" stroke-width="1.6" stroke-opacity="0.7" />
      <circle cx="60" cy="62" r="24" stroke="#FFBE5E" stroke-width="1.2" stroke-opacity="0.6" />
      <path d="M60 8L63 22L77 25L63 28L60 42L57 28L43 25L57 22Z" fill="#FFBE5E" />
      <path d="M60 32L66 56L90 62L66 68L60 92L54 68L30 62L54 56Z" stroke="#FFBE5E" stroke-width="2" fill="rgba(255,190,94,0.16)" />
      <path d="M40 38C34 40 32 48 37 52C31 51 28 43 32 37C35 33 40 34 40 38Z" fill="#FFBE5E" />
      <circle cx="82" cy="42" r="2" fill="#EEEBDA" />
      <circle cx="88" cy="54" r="1.5" fill="#FFBE5E" />
    </svg>
  `;
}

export function LobbySceneSvg({ theme }) {
  const accent = theme?.accent || '#5A78D8';
  const rugColor = theme?.rugColor || '#8B4A58';
  const lampGlow = theme?.lampGlow || '#FFBE5E';
  return html`
    <svg class="lobby-bg-svg" viewBox="0 0 400 620" preserveAspectRatio="xMidYMid slice" fill="none">
      <defs>
        <linearGradient id="nightDome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#192140" />
          <stop offset="55%" stop-color=${accent} stop-opacity="0.55" />
          <stop offset="100%" stop-color="#25283B" />
        </linearGradient>
        <radialGradient id="bookGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFE69A" stop-opacity="0.95" />
          <stop offset="100%" stop-color="#FFBE5E" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="lampHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color=${lampGlow} stop-opacity="0.7" />
          <stop offset="100%" stop-color=${lampGlow} stop-opacity="0" />
        </radialGradient>
      </defs>

      <rect width="400" height="620" fill="#232430" />
      <path d="M60 280C60 120 125 48 200 48C275 48 340 120 340 280V360H60V280Z" fill="url(#nightDome)" stroke="#484C68" stroke-width="5"/>
      <path d="M200 48V355" stroke="#454965" stroke-width="3"/>
      <path d="M125 75C142 150 148 240 145 355" stroke="#454965" stroke-width="2.5"/>
      <path d="M275 75C258 150 252 240 255 355" stroke="#454965" stroke-width="2.5"/>
      <path d="M72 190H328" stroke="#454965" stroke-width="2.5"/>
      <circle cx="115" cy="135" r="2.2" fill="#FFE69A" />
      <circle cx="165" cy="98" r="1.8" fill="#EEEBDA" />
      <circle cx="242" cy="112" r="2.5" fill="#FFBE5E" />
      <circle cx="290" cy="152" r="2" fill="#EEEBDA" />
      <circle cx="152" cy="162" r="1.5" fill="#FFBE5E" />
      <path d="M235 148C228 150 227 160 233 164C225 163 222 153 227 146C231 141 236 144 235 148Z" fill="#FFBE5E"/>

      <rect x="0" y="95" width="58" height="295" fill="#322B3B" stroke="#1B1924" stroke-width="2"/>
      <rect x="8" y="135" width="42" height="8" fill="#52455E"/>
      <rect x="10" y="112" width="9" height="23" rx="2" fill="#D47E52"/>
      <rect x="21" y="116" width="8" height="19" rx="2" fill="#5D7BC4"/>
      <rect x="31" y="110" width="10" height="25" rx="2" fill="#E3AE58"/>
      <rect x="8" y="210" width="42" height="8" fill="#52455E"/>
      <rect x="12" y="185" width="11" height="25" rx="2" fill="#7D5BA6"/>
      <rect x="25" y="189" width="12" height="21" rx="2" fill="#4BA38A"/>

      <rect x="342" y="95" width="58" height="295" fill="#322B3B" stroke="#1B1924" stroke-width="2"/>
      <rect x="350" y="135" width="42" height="8" fill="#52455E"/>
      <rect x="354" y="114" width="10" height="21" rx="2" fill="#E5A24C"/>
      <rect x="366" y="109" width="11" height="26" rx="2" fill="#6387C7"/>
      <rect x="350" y="210" width="42" height="8" fill="#52455E"/>

      <rect x="0" y="360" width="400" height="260" fill="#2A2837" />
      <ellipse cx="200" cy="485" rx="155" ry="52" fill=${rugColor} stroke="#FFBE5E" stroke-opacity="0.35" stroke-width="2"/>

      <circle cx="322" cy="306" r="46" fill="url(#lampHalo)" />
      <rect x="318" y="316" width="8" height="44" fill="#6E5847"/>
      <path d="M302 318L310 294H334L342 318H302Z" fill=${lampGlow} stroke="#5B3F22" stroke-width="2"/>
      <rect x="295" y="358" width="52" height="58" rx="6" fill="#473A4A" stroke="#221E28" stroke-width="2"/>

      <rect x="82" y="346" width="212" height="92" rx="14" fill="#544257" stroke="#221E28" stroke-width="2.5"/>
      <rect x="94" y="332" width="188" height="28" rx="10" fill="#EEEBDA" />
      <rect x="110" y="324" width="52" height="22" rx="8" fill="#FFFDF5" stroke="#CCC7B4" stroke-width="1.5"/>
      <rect x="92" y="352" width="192" height="72" rx="12" fill=${accent} />
      <path d="M92 384H284" stroke="rgba(255,255,255,0.22)" stroke-width="3"/>

      <circle cx="192" cy="296" r="22" fill="#F6D5BE" />
      <path d="M168 294C168 272 216 270 218 298C214 282 184 282 168 294Z" fill="#2D314F" />
      <path d="M172 316C172 308 212 308 212 316L220 352H164L172 316Z" fill="#7884C4" />
      <circle cx="192" cy="340" r="38" fill="url(#bookGlow)" />
      <path d="M168 342L192 350L216 342L212 328L192 336L172 328L168 342Z" fill="#FFF8E2" stroke="#9C7133" stroke-width="1.6"/>
      <circle cx="182" cy="306" r="2" fill="#FFBE5E" />
      <circle cx="208" cy="298" r="2.3" fill="#FFBE5E" />
      <circle cx="192" cy="264" r="2" fill="#FFE69A" />
    </svg>
  `;
}
