/* =====================================================================
   «Живая история» — общая логика сайта.
   Данные о точках маршрута и тестах хранятся в памяти страницы.
   ===================================================================== */

/* ---------------------- Футер (общий для всех страниц) ---------------------- */

function renderFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  el.innerHTML = `
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">
            <img src="logo.png" alt="Живая история">
            <span>Живая история</span>
          </div>
          <p style="color:rgba(245,245,247,0.6);font-size:0.9rem;max-width:34ch;margin:0">
            Цифровой гид по историческому Армавиру — маршрут памяти
            с котом Базилем.
          </p>
        </div>
        <div class="footer-col">
          <h4>Контакты</h4>
          <a href="tel:+79883668059">+7 988 366-80-59</a>
          <a href="mailto:lukyanchenko.25.08.2007laa@mail.ru">lukyanchenko.25.08.2007laa@mail.ru</a>
        </div>
        <div class="footer-col">
          <h4>Проект</h4>
          <a href="index.html">Выбор роли</a>
          <a href="user.html">Участнику маршрута</a>
          <a href="guide.html">Волонтёру-гиду</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 «Живая история». Сайт разработан: Лукьянченко Эрика Андреевна</span>
        <span>Армавир, Краснодарский край</span>
      </div>
    </div>
  `;
}

/* ---------------------- Reveal-on-scroll ---------------------- */

function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((it) => io.observe(it));
}

/* ---------------------- Модальное окно (общее) ---------------------- */

function openModal(html) {
  const overlay = document.getElementById('modal-overlay');
  const sheet = document.getElementById('modal-sheet');
  if (!overlay) return;
  sheet.innerHTML = html;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('modal-overlay');
  if (overlay) {
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
});

/* =====================================================================
   Точки маршрута — реальные объекты исторического центра Армавира
   ===================================================================== */

const ROUTE_POINTS = [
  {
    slug: 'lenin',
    qr: 'ARM-001',
    title: 'Памятник В.И. Ленину',
    era: '1926 год',
    short: 'Точная копия монумента у Смольного института в Санкт-Петербурге.',
    text: `Монумент установлен на главной площади Армавира в 1926 году и является одной из двух
      точных копий памятника, стоящего перед Смольным институтом в Санкт-Петербурге, — вторых
      экземпляров этой скульптуры в России попросту нет. В годы Великой Отечественной войны,
      когда город был оккупирован, работники Армавирского литейного завода сумели сохранить
      скульптуру от переплавки, и после освобождения Армавира памятник вернулся на своё место.
      Сегодня площадь Ленина остаётся главной городской площадью — местом проведения праздников,
      парадов и городских гуляний.`,
  },
  {
    slug: 'obelisks',
    qr: 'ARM-002',
    title: 'Мемориальный комплекс из пяти обелисков',
    era: 'Мемориал военных лет',
    short: 'Пять гранитных стел в память об армавирцах, погибших в годы войны.',
    text: `Пять гранитных обелисков образуют мемориальный ансамбль в исторической части города,
      рядом с площадью Ленина и Вечным огнём. Центральный обелиск, увенчанный звездой, окружён
      четырьмя меньшими стелами с именами погибших — жителей и защитников Армавира, павших в годы
      Великой Отечественной войны и в период фашистской оккупации города. Комплекс остаётся местом
      торжественных возложений цветов в памятные даты и частью традиционного маршрута шествий 9 Мая.`,
  },
  {
    slug: 'eternal-flame',
    qr: 'ARM-003',
    title: 'Вечный огонь',
    era: 'Зажжён в 1964 году',
    short: 'Памятный мемориал в честь армавирцев, погибших в годы оккупации.',
    text: `Мемориал «Вечный огонь» зажгли в 1964 году в память об армавирцах, погибших во время
      немецко-фашистской оккупации города. Армавир находился под оккупацией 165 дней — с августа
      1942-го по январь 1943 года, — за это время погибло 6680 мирных жителей и военнослужащих.
      Рядом с мемориалом сохранилось захоронение жертв Гражданской войны: в своё время могилу
      забетонировали, чтобы её не смогли потревожить. Сегодня у Вечного огня несут почётный караул,
      а 9 мая сюда приходят горожане с портретами героев «Бессмертного полка».`,
  },
  {
    slug: 'cavalry-hq',
    qr: 'ARM-004',
    title: 'Штаб 50-й Кубанской кавалерийской дивизии',
    era: '1941 год',
    short: 'Историческое здание, где формировалась дивизия в первые недели войны.',
    text: `В этом здании в июле 1941 года формировалась 50-я Кубанская кавалерийская дивизия,
      уже во второй половине месяца вошедшая в состав Западного фронта. В её рядах служил
      37-й Армавирский кавалерийский казачий полк — тот самый, чей 4-й эскадрон в ноябре 1941 года
      ценой собственной жизни остановил колонну немецких танков на Волоколамском направлении,
      у деревни Федюково под Москвой. Само здание с ажурными коваными балконами — образец
      дореволюционной купеческой застройки Армавира и немой свидетель того, как город провожал
      земляков на фронт.`,
  },
  {
    slug: 'victory-park',
    qr: 'ARM-005',
    title: 'Парк Победы и Аллея Славы',
    era: 'Место памяти и торжеств',
    short: 'Аллея бронзовых бюстов именитых армавирцев у парадной арки.',
    text: `Аллея, ведущая к парадной колоннадной арке, украшенной Георгиевской лентой и орденом
      Отечественной войны, — традиционное место городских торжеств 9 Мая. Вдоль неё на гранитных
      постаментах установлены бронзовые бюсты именитых армавирцев — Героев Советского Союза и
      выдающихся уроженцев города, чьими именами гордится Армавир. Здесь ежегодно проходит
      шествие «Бессмертного полка», а сама аллея с вековыми деревьями остаётся любимым местом
      прогулок горожан в любое время года.`,
  },
];

function videoNote(title) {
  return `Видеореконструкция объекта «${title}» — в работе: съёмочная группа воссоздаёт
    исторический облик места по архивным фотографиям и хроникам. Материал появится в маршруте
    одним из первых обновлений.`;
}
function audioNote(title) {
  return `Аудиоспектакль по этой точке записывается в студии совместно с Армавирским
    краеведческим музеем — добавим его в ближайшем обновлении маршрута.`;
}

const collectedPoints = new Set();

function renderPointCard(p) {
  const done = collectedPoints.has(p.slug);
  return `
    <a class="card reveal" href="scan.html?point=${p.slug}">
      <div class="card-media">
        <span class="era-tag">${p.era}</span>
      </div>
      <div class="card-body">
        <h3>${p.title}</h3>
        <p>${p.short}</p>
        <span class="badge-pill ${done ? 'done' : ''}">${done ? '✓ пройдено' : p.qr}</span>
      </div>
    </a>`;
}

function refreshUserGrid() {
  const grid = document.getElementById('points-grid');
  if (!grid) return;
  grid.innerHTML = ROUTE_POINTS.map(renderPointCard).join('');
  initReveal();
}

/* ---------------------- Имитация сканера QR (со страницы user.html) ---------------------- */

function openScanner() {
  openModal(`
    <div class="modal-head">
      <h2>Сканер QR-кода</h2>
      <button class="modal-close" onclick="closeModal()">✕</button>
    </div>
    <div class="media-panel" style="aspect-ratio:1/1;max-width:260px;margin:0 auto 22px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px">
      ${iconScan()}
      <p style="margin:0;font-size:0.85rem">Наведите камеру на табличку у памятника</p>
    </div>
    <p style="color:var(--ink-soft);font-size:0.9rem;margin-bottom:16px">
      Для демонстрации выберите один из QR-кодов маршрута:
    </p>
    <div style="display:flex;flex-direction:column;gap:8px">
      ${ROUTE_POINTS.map(
        (p) => `<a class="btn btn-ghost btn-block" style="justify-content:flex-start" href="scan.html?point=${p.slug}">${p.qr} — ${p.title}</a>`
      ).join('')}
    </div>
  `);
}

function iconScan() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="1.6"><path d="M4 8V5a1 1 0 0 1 1-1h3M20 8V5a1 1 0 0 1-1-1h-3M4 16v3a1 1 0 0 0 1 1h3M20 16v3a1 1 0 0 0-1 1h-3" stroke-linecap="round"/><rect x="9" y="9" width="6" height="6" rx="1"/></svg>`;
}

/* =====================================================================
   Страница точки маршрута (scan.html)
   ===================================================================== */

function renderScanPage() {
  const container = document.getElementById('point-container');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get('point') || ROUTE_POINTS[0].slug;
  const p = ROUTE_POINTS.find((x) => x.slug === slug) || ROUTE_POINTS[0];
  collectedPoints.add(p.slug);

  document.title = `${p.title} — Живая история`;

  container.innerHTML = `
    <section class="point-hero wrap">
      <a href="user.html" class="nav-link" style="padding-left:0;color:var(--ink-soft)">← ко всем точкам маршрута</a>
      <div class="reveal" style="margin-top:18px">
        <span class="era-chip">${p.era}</span>
        <h1>${p.title}</h1>
        <p class="lede">${p.short}</p>
      </div>
    </section>

    <section class="wrap reveal">
      <div class="media-panel">
        <div class="label-row"><span class="dot"></span><span>Видеореконструкция</span></div>
        <p>${videoNote(p.title)}</p>
      </div>

      <div class="media-panel">
        <div class="label-row"><span class="dot"></span><span>Аудиоспектакль</span></div>
        <p style="margin-bottom:12px">${audioNote(p.title)}</p>
        <div class="audio-row">
          <button disabled>▶</button>
          <span>Готовится озвучка — Базиль уже репетирует</span>
        </div>
      </div>

      <div class="transcript-panel">
        <strong>Историческая справка</strong>
        <p style="margin-top:12px">${p.text}</p>
      </div>
    </section>

    <section class="wrap">
      <div class="bonus-panel reveal">
        <span class="eyebrow">Бонус · необязательно</span>
        <h2 style="color:#fff">Пока ждёте группу — сыграйте с Базилем</h2>
        <p class="lede">
          Соберите три линии в мини-игре и получите цифровой значок «Друг Базиля» в свой
          профиль участника. Это просто приятный бонус — весь исторический материал выше уже
          открыт и никак не зависит от игры.
        </p>
        <div class="tetris-layout">
          <canvas id="tetris-canvas" width="200" height="360"></canvas>
          <div class="tetris-side">
            <div class="tetris-stat"><span>Очки</span><b id="tetris-score">0</b></div>
            <div class="tetris-stat"><span>Линии</span><b id="tetris-lines">0 / 3</b></div>
            <div style="margin-top:14px;display:flex;gap:8px">
              <button class="btn btn-accent btn-sm" id="tetris-start">Играть</button>
              <button class="btn btn-ghost btn-sm" id="tetris-pause" style="background:rgba(255,255,255,0.1);color:#fff">Пауза</button>
            </div>
            <div class="tetris-controls">
              <button class="tc-left">←</button>
              <button class="tc-rotate">⟳</button>
              <button class="tc-right">→</button>
              <button class="tc-down">↓</button>
              <button class="tc-drop">Сброс</button>
            </div>
            <p class="tetris-hint">На ПК — стрелки клавиатуры и пробел. На телефоне — кнопки выше.</p>
            <div class="badge-toast" id="tetris-badge">
              <div class="icon">${iconAward()}</div>
              <div>
                <strong>Значок «Друг Базиля» получен!</strong>
                <span>Он появится в вашем профиле участника маршрута.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  initReveal();
  initTetris();
}

function iconAward() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.6"><circle cx="12" cy="8" r="5"/><path d="M9 12.5L7 21l5-2.5L17 21l-2-8.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

/* =====================================================================
   Мини-игра «Тетрис» — бонус на странице точки маршрута
   Управление: стрелки/пробел на ПК, экранные кнопки на мобильном
   ===================================================================== */

function initTetris() {
  const canvas = document.getElementById('tetris-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const COLS = 10, ROWS = 18, CELL = 20;
  canvas.width = COLS * CELL;
  canvas.height = ROWS * CELL;

  const SHAPES = {
    I: [[1,1,1,1]],
    O: [[1,1],[1,1]],
    T: [[0,1,0],[1,1,1]],
    S: [[0,1,1],[1,1,0]],
    Z: [[1,1,0],[0,1,1]],
    J: [[1,0,0],[1,1,1]],
    L: [[0,0,1],[1,1,1]],
  };
  const COLORS = { I:'#0ea5b7', O:'#d98f2b', T:'#8b7fd6', S:'#4caf7d', Z:'#c14e3a', J:'#3f7fc4', L:'#e0a640' };
  const KEYS = Object.keys(SHAPES);

  let board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
  let piece = null, running = false, paused = false;
  let score = 0, lines = 0, dropInterval = 650, dropTimer = null;
  let badgeAwarded = false;

  function newPiece() {
    const key = KEYS[Math.floor(Math.random() * KEYS.length)];
    return { key, shape: SHAPES[key].map((r) => r.slice()), x: Math.floor(COLS / 2) - 1, y: 0 };
  }

  function collides(shape, ox, oy) {
    for (let y = 0; y < shape.length; y++) {
      for (let x = 0; x < shape[y].length; x++) {
        if (!shape[y][x]) continue;
        const nx = ox + x, ny = oy + y;
        if (nx < 0 || nx >= COLS || ny >= ROWS) return true;
        if (ny >= 0 && board[ny][nx]) return true;
      }
    }
    return false;
  }

  function merge() {
    piece.shape.forEach((row, y) => row.forEach((v, x) => {
      if (v) { const ny = piece.y + y, nx = piece.x + x; if (ny >= 0) board[ny][nx] = piece.key; }
    }));
  }

  function clearLines() {
    let cleared = 0;
    board = board.filter((row) => {
      const full = row.every((c) => c);
      if (full) cleared++;
      return !full;
    });
    while (board.length < ROWS) board.unshift(Array(COLS).fill(null));
    if (cleared) {
      score += cleared * 100;
      lines += cleared;
      document.getElementById('tetris-score').textContent = score;
      document.getElementById('tetris-lines').textContent = `${Math.min(lines,3)} / 3`;
      if (lines >= 3 && !badgeAwarded) {
        badgeAwarded = true;
        document.getElementById('tetris-badge').classList.add('show');
      }
    }
  }

  function rotate(shape) {
    const rows = shape.length, cols = shape[0].length;
    const res = Array.from({ length: cols }, () => Array(rows).fill(0));
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) res[x][rows - 1 - y] = shape[y][x];
    return res;
  }

  function tick() {
    if (!running || paused) return;
    if (!collides(piece.shape, piece.x, piece.y + 1)) {
      piece.y++;
    } else {
      merge();
      clearLines();
      piece = newPiece();
      if (collides(piece.shape, piece.x, piece.y)) {
        board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
        score = 0;
        document.getElementById('tetris-score').textContent = score;
      }
    }
    draw();
  }

  function draw() {
    ctx.fillStyle = '#0a0a0c';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    board.forEach((row, y) => row.forEach((cell, x) => { if (cell) drawCell(x, y, COLORS[cell]); }));
    if (piece) piece.shape.forEach((row, y) => row.forEach((v, x) => {
      if (v) drawCell(piece.x + x, piece.y + y, COLORS[piece.key]);
    }));
  }

  function drawCell(x, y, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x * CELL + 1, y * CELL + 1, CELL - 2, CELL - 2);
  }

  function move(dx) { if (piece && !collides(piece.shape, piece.x + dx, piece.y)) { piece.x += dx; draw(); } }
  function softDrop() { if (piece && !collides(piece.shape, piece.x, piece.y + 1)) { piece.y++; draw(); } }
  function hardDrop() { if (!piece) return; while (!collides(piece.shape, piece.x, piece.y + 1)) piece.y++; tick(); }
  function doRotate() {
    if (!piece) return;
    const r = rotate(piece.shape);
    if (!collides(r, piece.x, piece.y)) { piece.shape = r; draw(); }
  }

  function startGame() {
    if (dropTimer) clearInterval(dropTimer);
    board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
    score = 0; lines = 0; badgeAwarded = false;
    document.getElementById('tetris-score').textContent = 0;
    document.getElementById('tetris-lines').textContent = '0 / 3';
    document.getElementById('tetris-badge').classList.remove('show');
    piece = newPiece();
    running = true; paused = false;
    draw();
    dropTimer = setInterval(tick, dropInterval);
  }

  document.getElementById('tetris-start').addEventListener('click', startGame);
  document.getElementById('tetris-pause').addEventListener('click', () => {
    paused = !paused;
    document.getElementById('tetris-pause').textContent = paused ? 'Продолжить' : 'Пауза';
  });

  document.querySelector('.tc-left').addEventListener('click', () => move(-1));
  document.querySelector('.tc-right').addEventListener('click', () => move(1));
  document.querySelector('.tc-down').addEventListener('click', softDrop);
  document.querySelector('.tc-rotate').addEventListener('click', doRotate);
  document.querySelector('.tc-drop').addEventListener('click', hardDrop);

  document.addEventListener('keydown', (e) => {
    if (!running) return;
    if (['ArrowLeft','ArrowRight','ArrowDown','ArrowUp',' '].includes(e.key)) e.preventDefault();
    if (e.key === 'ArrowLeft') move(-1);
    else if (e.key === 'ArrowRight') move(1);
    else if (e.key === 'ArrowDown') softDrop();
    else if (e.key === 'ArrowUp') doRotate();
    else if (e.key === ' ') hardDrop();
  });

  draw();
}

/* =====================================================================
   ВОЛОНТЁР: аккордеон базы знаний
   ===================================================================== */

function toggleAccordion(el) { el.parentElement.classList.toggle('open'); }

/* =====================================================================
   ВОЛОНТЁР: обязательные навыки и тестирование (10 вопросов на каждый)
   ===================================================================== */

const SKILLS = [
  {
    id: 'history',
    title: 'Исторический маршрут',
    hint: 'Факты и даты по всем пяти точкам маршрута',
    questions: [
      { q: 'В каком году на площади Ленина установили памятник В.И. Ленину в Армавире?', options: ['1943 год', '1926 год', '1964 год'], correct: 1 },
      { q: 'Точной копией какого памятника является армавирский монумент В.И. Ленину?', options: ['Памятника у Смольного института в Санкт-Петербурге', 'Памятника в Ульяновске', 'Памятника на Красной площади в Москве'], correct: 0 },
      { q: 'Кто сохранил памятник Ленину во время оккупации города?', options: ['Городская администрация', 'Работники Армавирского литейного завода', 'Подразделение Красной армии'], correct: 1 },
      { q: 'В каком году зажгли Вечный огонь в Армавире?', options: ['1980 год', '1945 год', '1964 год'], correct: 2 },
      { q: 'Сколько дней длилась оккупация Армавира немецко-фашистскими войсками?', options: ['30 дней', '165 дней', '400 дней'], correct: 1 },
      { q: 'Какое захоронение находится рядом с Вечным огнём, помимо погибших в годы Великой Отечественной войны?', options: ['Захоронение основателей города', 'Захоронение жертв Гражданской войны', 'Захоронение участников революции 1905 года'], correct: 1 },
      { q: 'Какая воинская часть формировалась в здании штаба 50-й Кубанской кавалерийской дивизии?', options: ['Армавирское лётное училище', '285-я стрелковая дивизия', '37-й Армавирский кавалерийский казачий полк'], correct: 2 },
      { q: 'Где отличился 4-й эскадрон 37-го Армавирского кавалерийского полка в ноябре 1941 года?', options: ['Под Сталинградом', 'На Курской дуге', 'У деревни Федюково на Волоколамском направлении'], correct: 2 },
      { q: 'Чему посвящён мемориальный комплекс из пяти обелисков рядом с площадью Ленина?', options: ['Пяти героям-космонавтам', 'Памяти армавирцев, погибших в годы войны и оккупации', 'Пяти районам города'], correct: 1 },
      { q: 'Что ежегодно проходит 9 Мая на Аллее Славы Парка Победы?', options: ['Открытие купального сезона', 'Городская ярмарка', 'Шествие «Бессмертного полка»'], correct: 2 },
    ],
  },
  {
    id: 'safety',
    title: 'Безопасность и организация группы',
    hint: 'Порядок действий на маршруте и в нештатных ситуациях',
    questions: [
      { q: 'Что делать, если участник маршрута отстал от группы?', options: ['Продолжить маршрут — догонит сам', 'Остановить группу, связаться с отставшим и куратором', 'Написать в общий чат после экскурсии'], correct: 1 },
      { q: 'Где хранится резервный антивандальный код точки?', options: ['В служебной вкладке приложения волонтёра', 'Код нужно запомнить заранее', 'Такого кода не предусмотрено'], correct: 0 },
      { q: 'Что делать, если табличка с QR-кодом на объекте повреждена или закрашена?', options: ['Пропустить точку без объяснений', 'Показать группе резервный код из приложения', 'Попросить участников найти код в интернете'], correct: 1 },
      { q: 'Сколько человек рекомендуется вести в одной экскурсионной группе для комфорта и безопасности?', options: ['Без ограничений', 'Не больше двух', 'До 15–20 человек'], correct: 2 },
      { q: 'Что важно сделать перед началом маршрута с новой группой?', options: ['Сразу начать рассказ об истории', 'Провести краткий инструктаж по безопасности и маршруту', 'Раздать анкеты обратной связи'], correct: 1 },
      { q: 'Как поступить, если во время экскурсии участнику стало плохо?', options: ['Продолжить маршрут, чтобы не терять время', 'Остановить группу, оказать помощь и при необходимости вызвать экстренные службы', 'Отправить участника домой самостоятельно'], correct: 1 },
      { q: 'Что делать при внезапном ухудшении погоды (гроза, ливень)?', options: ['Продолжать маршрут по расписанию', 'Разделить группу и продолжить поодиночке', 'Увести группу в безопасное укрытие и приостановить маршрут'], correct: 2 },
      { q: 'Кому гид передаёт итоговый отчёт по окончании смены?', options: ['Кураторам проекта', 'Случайным прохожим', 'Отчёт не требуется'], correct: 0 },
      { q: 'Что должен сделать волонтёр, если на экскурсию пришёл ребёнок без сопровождения взрослого?', options: ['Взять ответственность и провести экскурсию как обычно', 'Уточнить, где сопровождающий, и не начинать маршрут без взрослого', 'Отказать ребёнку в участии'], correct: 1 },
      { q: 'Почему важно двигаться по маршруту в установленном порядке точек?', options: ['Так короче по времени', 'Это не имеет значения', 'Это обеспечивает безопасность и логичность повествования'], correct: 2 },
    ],
  },
  {
    id: 'communication',
    title: 'Работа с людьми',
    hint: 'Тактичность, границы общения и поведение в сложных ситуациях',
    questions: [
      { q: 'Участник задаёт вопрос, ответа на который нет в базе знаний. Ваши действия?', options: ['Придумать правдоподобный ответ', 'Проигнорировать вопрос', 'Честно сказать, что уточните, и вернуться с ответом'], correct: 2 },
      { q: 'Как реагировать, если участник группы ведёт себя грубо по отношению к гиду?', options: ['Ответить в той же манере', 'Сохранять спокойствие и вежливо обозначить границы общения', 'Прекратить экскурсию без объяснений'], correct: 1 },
      { q: 'Двое участников начали спорить между собой во время рассказа. Что делать?', options: ['Присоединиться к спору', 'Молча ждать, пока спор закончится сам', 'Вежливо попросить продолжить обсуждение после экскурсии и вернуться к теме'], correct: 2 },
      { q: 'Как вести себя с участником, который явно не разделяет вашу точку зрения на исторические события?', options: ['Спорить и доказывать свою правоту', 'Уважительно излагать факты, не навязывая личных оценок', 'Игнорировать такого участника'], correct: 1 },
      { q: 'Участник фотографирует и постоянно отстаёт от группы. Что делать?', options: ['Уйти вперёд без него', 'Резко сделать замечание при всех', 'Мягко напомнить о темпе группы и подождать разумное время'], correct: 2 },
      { q: 'Уместно ли гиду обсуждать личные политические взгляды во время экскурсии?', options: ['Да, если участники сами заговорили на эту тему', 'Нет, стоит придерживаться нейтральной, фактологической подачи', 'Только если гид уверен в своей правоте'], correct: 1 },
      { q: 'Участник интересуется личными контактами гида после экскурсии. Как поступить?', options: ['Дать личный номер телефона', 'Проигнорировать вопрос молча', 'Вежливо перенаправить к официальным каналам проекта'], correct: 2 },
      { q: 'Как реагировать на критику маршрута со стороны участника?', options: ['Спорить и защищать маршрут', 'Сделать вид, что не услышали', 'Поблагодарить за обратную связь и передать её кураторам'], correct: 2 },
      { q: 'Участник с ограниченными возможностями передвижения присоединился к группе. Ваши действия?', options: ['Извиниться и попросить не участвовать', 'Провести экскурсию в обычном темпе', 'Скорректировать темп и маршрут, чтобы всем было комфортно'], correct: 2 },
      { q: 'Почему важно сохранять доброжелательный тон, даже если день выдался тяжёлым?', options: ['Это требование только для новых волонтёров', 'Это не влияет на восприятие маршрута', 'Гид формирует впечатление участников обо всём проекте'], correct: 2 },
    ],
  },
];

function renderSkills() {
  const wrap = document.getElementById('skills-list');
  if (!wrap) return;
  wrap.innerHTML = SKILLS.map((s) => {
    const passed = !!skillProgress[s.id];
    return `
      <div class="skill-row reveal ${passed ? 'passed' : ''}">
        <div class="skill-status">${passed ? '✓' : '10'}</div>
        <div class="skill-info">
          <strong>${s.title}</strong>
          <span>${s.hint} · 10 вопросов</span>
        </div>
        <button class="btn ${passed ? 'btn-ghost' : 'btn-primary'} btn-sm" onclick="openQuiz('${s.id}')">
          ${passed ? 'Пройти ещё раз' : 'Пройти тест'}
        </button>
      </div>`;
  }).join('');
  initReveal();
  updateFinalTestLock();
  updateProgressBar();
}

const skillProgress = {};
let finalTestPassed = false;

function openQuiz(skillId, isFinal = false) {
  const source = isFinal
    ? SKILLS.flatMap((s) => s.questions.slice(0, 5))
    : SKILLS.find((s) => s.id === skillId).questions;

  const title = isFinal ? 'Итоговое тестирование волонтёра' : SKILLS.find((s) => s.id === skillId).title;

  const qHtml = source.map((item, qi) => `
      <div class="quiz-q" data-correct="${item.correct}">
        <p class="qtext">${qi + 1}. ${item.q}</p>
        ${item.options.map((opt, oi) => `
            <label class="quiz-opt">
              <input type="radio" name="q${qi}" value="${oi}"> ${opt}
            </label>`).join('')}
      </div>`).join('');

  openModal(`
    <div class="modal-head">
      <h2>${title}</h2>
      <button class="modal-close" onclick="closeModal()">✕</button>
    </div>
    <form id="quiz-form" onsubmit="return submitQuiz(event, '${skillId}', ${isFinal})">
      ${qHtml}
      <button type="submit" class="btn btn-primary btn-block">Проверить ответы</button>
      <div id="quiz-result-slot"></div>
    </form>
  `);
}

function submitQuiz(event, skillId, isFinal) {
  event.preventDefault();
  const form = event.target;
  const blocks = form.querySelectorAll('.quiz-q');
  let correctCount = 0;

  blocks.forEach((block, qi) => {
    const correctIdx = Number(block.dataset.correct);
    const chosen = form.querySelector(`input[name="q${qi}"]:checked`);
    const opts = block.querySelectorAll('.quiz-opt');
    opts.forEach((opt, oi) => {
      if (oi === correctIdx) opt.classList.add('correct');
      else if (chosen && Number(chosen.value) === oi) opt.classList.add('wrong');
    });
    if (chosen && Number(chosen.value) === correctIdx) correctCount++;
  });

  const passThreshold = Math.ceil(blocks.length * 0.8);
  const passed = correctCount >= passThreshold;
  const resultSlot = document.getElementById('quiz-result-slot');
  resultSlot.innerHTML = `
    <div class="quiz-result ${passed ? 'pass' : 'fail'}">
      ${passed
        ? `✓ Верно ${correctCount}/${blocks.length}. Тест зачтён.`
        : `Верно ${correctCount}/${blocks.length}. Для зачёта нужно минимум ${passThreshold}/${blocks.length} — попробуйте ещё раз.`}
    </div>`;

  if (passed) {
    if (isFinal) {
      finalTestPassed = true;
      setTimeout(() => { closeModal(); showCertificate(); }, 900);
    } else {
      skillProgress[skillId] = true;
      setTimeout(() => { closeModal(); renderSkills(); }, 900);
    }
  }
  return false;
}

function allSkillsPassed() { return SKILLS.every((s) => skillProgress[s.id]); }

function updateFinalTestLock() {
  const btn = document.getElementById('final-test-btn');
  if (!btn) return;
  btn.disabled = !allSkillsPassed();
  btn.title = allSkillsPassed() ? '' : 'Сначала пройдите все обязательные навыки выше';
}

function updateProgressBar() {
  const fill = document.getElementById('progress-fill');
  if (!fill) return;
  const done = SKILLS.filter((s) => skillProgress[s.id]).length;
  fill.style.width = `${Math.round((done / SKILLS.length) * 100)}%`;
}

function startFinalTest() { if (allSkillsPassed()) openQuiz(null, true); }

function showCertificate() {
  const target = document.getElementById('cert-slot');
  if (!target) return;
  target.innerHTML = `
    <div class="cert reveal in-view">
      <div class="icon-ring">${iconAward()}</div>
      <h2>Обучение пройдено</h2>
      <p>Все обязательные навыки и итоговое тестирование зачтены. Доступ волонтёра-гида
      к базе знаний, резервным кодам и закрытию смены открыт.</p>
    </div>`;
  target.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* =====================================================================
   Инициализация
   ===================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  renderFooter();
  refreshUserGrid();
  renderSkills();
  renderScanPage();
  initReveal();
});
