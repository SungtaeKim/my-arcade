// index.html(포트폴리오) 전용 스크립트

// ── 방명록: 브라우저(localStorage)에 저장 ──
const STORE_KEY = 'portfolio-guestbook';
const COLORS = ['#C2542A', '#F2B33D', '#4E8A4B', '#E8784F', '#8C6A9E', '#3F8CA8'];  // 이름 옆 동그라미 색 (따뜻한 톤)

const form = document.getElementById('gbForm');
const nameInput = document.getElementById('gbName');
const msgInput = document.getElementById('gbMsg');
const list = document.getElementById('gbList');
const count = document.getElementById('gbCount');
const empty = document.getElementById('gbEmpty');

function load() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || []; }
  catch (e) { return []; }
}
function save(entries) {
  localStorage.setItem(STORE_KEY, JSON.stringify(entries));
}
function colorFor(name) {
  let sum = 0;
  for (const ch of name) sum += ch.codePointAt(0);
  return COLORS[sum % COLORS.length];
}
function formatDate(ms) {
  const d = new Date(ms);
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function render() {
  const entries = load();
  list.innerHTML = '';
  count.textContent = entries.length ? `${entries.length}개의 글` : '';
  empty.hidden = entries.length > 0;   // 글이 없으면 "아직 남겨진 발자국이 없어요" 안내

  // 최신 글이 위로
  entries.slice().reverse().forEach(entry => {
    const li = document.createElement('li');
    li.className = 'gb-item';

    const dot = document.createElement('span');
    dot.className = 'gb-dot';
    dot.style.background = colorFor(entry.name);
    dot.style.boxShadow = `0 0 8px ${colorFor(entry.name)}`;

    const main = document.createElement('div');
    main.className = 'gb-main';
    const who = document.createElement('b');
    who.textContent = entry.name;
    const text = document.createElement('p');
    text.className = 'gb-text';
    text.textContent = entry.message;   // textContent라 HTML 태그가 그대로 글자로 보임 (안전)
    main.append(who, text);

    const side = document.createElement('div');
    side.className = 'gb-side';
    const when = document.createElement('time');
    when.textContent = formatDate(entry.time);
    const del = document.createElement('button');
    del.className = 'gb-del';
    del.type = 'button';
    del.setAttribute('aria-label', `${entry.name}님의 글 삭제`);
    del.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-trash"/></svg>';
    del.addEventListener('click', () => {
      if (!confirm(`${entry.name}님의 글을 삭제할까요?`)) return;
      save(load().filter(e => e.id !== entry.id));
      render();
    });
    side.append(when, del);

    li.append(dot, main, side);
    list.appendChild(li);
  });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const message = msgInput.value.trim();
  if (!name || !message) return;

  const entries = load();
  entries.push({ id: Date.now() + '-' + Math.random().toString(36).slice(2, 7), name, message, time: Date.now() });
  save(entries);
  msgInput.value = '';
  render();
  msgInput.focus();
});

msgInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) form.requestSubmit();
});

render();

// ── 상단 메뉴: 지금 보고 있는 영역의 메뉴를 네온으로 표시 ──
const navLinks = [...document.querySelectorAll('.site-nav ul a')];
function markCurrent() {
  // 화면 위쪽 1/3 지점을 지나간 마지막 영역이 "지금 영역"
  const line = window.innerHeight / 3;
  let current = navLinks[0];
  for (const a of navLinks) {
    const sec = document.querySelector(a.getAttribute('href'));
    if (sec && sec.getBoundingClientRect().top <= line) current = a;
  }
  // 맨 아래까지 내리면 마지막 메뉴
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = navLinks[navLinks.length - 1];
  navLinks.forEach(a => a === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
window.addEventListener('scroll', markCurrent, { passive: true });
window.addEventListener('resize', markCurrent);
markCurrent();
