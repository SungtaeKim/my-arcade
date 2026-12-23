// index.html(포트폴리오) 전용 스크립트

// ── 방명록: 브라우저(localStorage)에 저장 ──
const STORE_KEY = 'portfolio-guestbook';
const COLORS = ['#3f6ad8', '#e0794a', '#3ba272', '#b5559c', '#d4a017', '#4aa3c0'];

const form = document.getElementById('gbForm');
const nameInput = document.getElementById('gbName');
const msgInput = document.getElementById('gbMsg');
const list = document.getElementById('gbList');
const count = document.getElementById('gbCount');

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

  if (!entries.length) {
    const empty = document.createElement('p');
    empty.className = 'gb-empty';
    empty.textContent = '아직 남겨진 글이 없어요. 첫 번째 방문 소감을 남겨 주세요!';
    list.appendChild(empty);
    return;
  }

  // 최신 글이 위로
  entries.slice().reverse().forEach(entry => {
    const li = document.createElement('li');
    li.className = 'gb-item';

    const face = document.createElement('div');
    face.className = 'gb-face';
    face.style.background = colorFor(entry.name);
    face.textContent = [...entry.name][0] || '?';

    const body = document.createElement('div');
    const meta = document.createElement('div');
    meta.className = 'gb-meta';
    const who = document.createElement('b');
    who.textContent = entry.name;
    const when = document.createElement('time');
    when.textContent = formatDate(entry.time);
    meta.append(who, when);
    const text = document.createElement('p');
    text.className = 'gb-text';
    text.textContent = entry.message;   // textContent라 HTML 태그가 그대로 글자로 보임 (안전)
    body.append(meta, text);

    const del = document.createElement('button');
    del.className = 'gb-del';
    del.type = 'button';
    del.textContent = '삭제';
    del.addEventListener('click', () => {
      if (!confirm(`${entry.name}님의 글을 삭제할까요?`)) return;
      save(load().filter(e => e.id !== entry.id));
      render();
    });

    li.append(face, body, del);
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
