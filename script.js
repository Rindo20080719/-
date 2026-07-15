// ===== 文字色 =====

// サブタイトル: 単語ごとに色指定
function colorizeSubtitle() {
  const el = document.getElementById('subtitle');
  // 久留米(赤3) 高専(緑2) 機械(緑2) 工学科(橙3) 65期生(青4)
  const groups = [
    { text: '久留米',   color: '#FA4B4B' },
    { text: '高専',     color: '#8CD64C' },
    { text: '機械',     color: '#5BC2F0' },
    { text: '工学科',   color: '#ff914d' },
    { text: '65',       color: '#FA4B4B' },
    { text: '期生',     color: '#8CD64C' },
  ];
  el.textContent = '';
  groups.forEach(({ text, color }) => {
    const span = document.createElement('span');
    span.textContent = text;
    span.style.color = color;
    el.appendChild(span);
  });
}

// SNSリンク: 単語ごとに色分け
function colorizeTwitter() {
  const el = document.getElementById('twitter-text');
  el.innerHTML =
    '<span style="color:#FA4B4B">公式</span>' +
    '<span style="color:#5BC2F0">ツイッター</span>' +
    '<span style="color:#FA4B4B">・</span>' +
    '<span style="color:#111111">X</span>';
}

function colorizeInstagram() {
  const el = document.getElementById('instagram-text');
  el.innerHTML =
    '<span style="color:#FA4B4B">公式</span>' +
    '<span style="color:#ff914d">インスタグラム</span>';
}

colorizeSubtitle();
colorizeTwitter();
colorizeInstagram();

// ===== オープニング動画 =====
const opening = document.getElementById('opening');
const video   = document.getElementById('opening-video');
const main    = document.getElementById('main');
const FIVE_MIN = 5 * 60 * 1000;
const LS_KEY   = 'nitkc_last_visit';

function showMain() {
  opening.classList.add('fade-out');
  main.classList.remove('hidden');
  setTimeout(() => {
    opening.style.display = 'none';
    main.classList.add('visible');
  }, 1300);
}

function skipOpening() {
  opening.style.display = 'none';
  main.classList.remove('hidden');
  main.classList.add('visible');
}

window.addEventListener('load', () => {
  const now  = Date.now();
  const last = Number(localStorage.getItem(LS_KEY) || 0);
  const shouldPlay = (now - last) >= FIVE_MIN;

  // 訪問時刻を更新
  localStorage.setItem(LS_KEY, now);

  if (!shouldPlay) {
    // 5分以内の再訪 → 動画スキップ
    skipOpening();
    return;
  }

  // 初回 or 5分以上経過 → 動画再生
  video.addEventListener('ended', showMain);
  video.addEventListener('error', () => setTimeout(showMain, 500));

  const p = video.play();
  if (p !== undefined) {
    p.catch(() => {
      opening.style.cursor = 'pointer';
      opening.addEventListener('click', () => video.play().catch(showMain), { once: true });
      setTimeout(showMain, 5000);
    });
  }
});

// ===== メニュー =====
const menuOverlay = document.getElementById('menu-overlay');
let menuOpen     = false;
let isAnimating  = false;
let closeTimer   = null;

// 初期状態: overlay を背面に
menuOverlay.style.zIndex = '-1';

function toggleMenu() {
  if (isAnimating) return;   // アニメーション中は連打を無視
  menuOpen ? closeMenu() : openMenu();
}

function openMenu() {
  // 閉じるタイマーが残っていればキャンセル
  if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }

  menuOpen = true;
  isAnimating = true;
  menuOverlay.style.zIndex = '100';
  menuOverlay.classList.add('open');

  // CSS transition 完了後にロック解除(0.7s)
  closeTimer = setTimeout(() => { isAnimating = false; closeTimer = null; }, 750);
}

function closeMenu() {
  if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }

  menuOpen = false;
  isAnimating = true;
  menuOverlay.classList.remove('open');

  // アニメーション完了後に背面へ退避 & ロック解除
  closeTimer = setTimeout(() => {
    menuOverlay.style.zIndex = '-1';
    isAnimating = false;
    closeTimer = null;
  }, 750);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuOpen && !isAnimating) closeMenu();
});
