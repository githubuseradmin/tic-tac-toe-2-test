const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5
pres.author = "Brain Bud · Илья";
pres.title = "AI-ассистент в деле";

// ---- palette (matches the game) ----
const BG = "0F172A", PANEL = "1E293B", CELL = "334155", CELL2 = "273346";
const X = "38BDF8", O = "FB7185", ACCENT = "A78BFA", GREEN = "34D399";
const TEXT = "E2E8F0", MUTED = "94A3B8", WHITE = "FFFFFF";
const HF = "Trebuchet MS", BF = "Calibri", MONO = "Consolas";
const W = 13.33, H = 7.5;

const shadow = () => ({ type: "outer", color: "000000", blur: 10, offset: 4, angle: 90, opacity: 0.35 });

// draw a tic-tac-toe board with marks (array of 9: 'X','O','')
function drawBoard(slide, bx, by, size, marks, winLine = []) {
  const gap = size * 0.045;
  const cs = (size - gap * 2) / 3;
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: bx - gap, y: by - gap, w: size + gap * 2, h: size + gap * 2,
    fill: { color: PANEL }, rectRadius: 0.12, shadow: shadow(), line: { type: "none" },
  });
  for (let i = 0; i < 9; i++) {
    const r = Math.floor(i / 3), c = i % 3;
    const cx = bx + c * (cs + gap), cy = by + r * (cs + gap);
    const isWin = winLine.includes(i);
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: cx, y: cy, w: cs, h: cs,
      fill: { color: isWin ? ACCENT : CELL }, rectRadius: 0.07, line: { type: "none" },
    });
    if (marks[i]) {
      slide.addText(marks[i], {
        x: cx, y: cy, w: cs, h: cs, align: "center", valign: "middle",
        fontFace: HF, bold: true, fontSize: cs * 38,
        color: isWin ? WHITE : (marks[i] === "X" ? X : O),
      });
    }
  }
}

// small chip
function chip(slide, x, y, w, label, color) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x, y, w, h: 0.42, fill: { color: PANEL }, rectRadius: 0.21, line: { color, width: 1 },
  });
  slide.addText(label, { x, y, w, h: 0.42, align: "center", valign: "middle",
    fontFace: BF, fontSize: 11.5, bold: true, color });
}

// ============ SLIDE 1 — TITLE ============
let s = pres.addSlide();
s.background = { color: BG };
// subtle dot grid accents (corner circles)
s.addShape(pres.shapes.OVAL, { x: -1.2, y: -1.2, w: 3.4, h: 3.4, fill: { color: ACCENT, transparency: 88 }, line: { type: "none" } });
s.addShape(pres.shapes.OVAL, { x: 11.6, y: 5.4, w: 3.2, h: 3.2, fill: { color: X, transparency: 90 }, line: { type: "none" } });

s.addText("AI-АССИСТЕНТ В ДЕЛЕ", { x: 0.9, y: 1.25, w: 7.4, h: 0.5, fontFace: BF, fontSize: 15, bold: true, color: ACCENT, charSpacing: 3 });
s.addText("От идеи до готовой\nигры за минуту", {
  x: 0.85, y: 1.75, w: 7.6, h: 2.1, fontFace: HF, fontSize: 46, bold: true, color: WHITE, lineSpacingMultiple: 1.0,
});
s.addText("Один запрос обычным языком — и на выходе рабочее приложение с интерфейсом, логикой и непобедимым ботом. Эта игра — просто демонстрация.", {
  x: 0.9, y: 3.95, w: 7.1, h: 1.3, fontFace: BF, fontSize: 16.5, color: MUTED, lineSpacingMultiple: 1.15,
});
chip(s, 0.9, 5.5, 2.0, "крестики-нолики", X);
chip(s, 3.0, 5.5, 1.5, "один файл", GREEN);
chip(s, 4.65, 5.5, 2.0, "0 зависимостей", O);

// hero board on the right with a winning diagonal
drawBoard(s, 9.0, 1.7, 3.6, ["X", "O", "O", "", "X", "O", "", "", "X"], [0, 4, 8]);
s.addText("X выигрывает по диагонали", { x: 8.7, y: 5.65, w: 4.2, h: 0.4, align: "center", fontFace: BF, fontSize: 12, italic: true, color: MUTED });

// ============ SLIDE 2 — THE PROMPT ============
s = pres.addSlide();
s.background = { color: BG };
s.addText("Всё началось с одной фразы", { x: 0.9, y: 0.6, w: 11.5, h: 0.7, fontFace: HF, fontSize: 32, bold: true, color: WHITE });

// user bubble
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.9, y: 1.85, w: 6.6, h: 1.15, fill: { color: PANEL }, rectRadius: 0.14, line: { color: ACCENT, width: 1.25 }, shadow: shadow() });
s.addText("Ты", { x: 1.15, y: 1.65, w: 1, h: 0.35, fontFace: BF, fontSize: 11, bold: true, color: ACCENT });
s.addText("«сделай мне игру крестики-нолики с UI для теста»", { x: 1.2, y: 1.95, w: 6.0, h: 0.95, valign: "middle", fontFace: BF, fontSize: 16.5, italic: true, color: TEXT });

// arrow down
s.addText("↓", { x: 0.9, y: 3.05, w: 6.6, h: 0.6, align: "center", fontFace: HF, fontSize: 28, bold: true, color: MUTED });

// assistant bubble (code)
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.9, y: 3.75, w: 6.6, h: 2.95, fill: { color: "0B1220" }, rectRadius: 0.14, line: { color: CELL, width: 1 }, shadow: shadow() });
s.addText("Ассистент → index.html", { x: 1.15, y: 3.9, w: 5, h: 0.35, fontFace: MONO, fontSize: 11, bold: true, color: GREEN });
s.addText([
  { text: "function bestMove() {", options: { breakLine: true, color: X } },
  { text: "  // minimax — бот играет идеально", options: { breakLine: true, color: MUTED } },
  { text: "  for (let i = 0; i < 9; i++) {", options: { breakLine: true, color: TEXT } },
  { text: "    if (!cells[i]) score(i);", options: { breakLine: true, color: TEXT } },
  { text: "  }", options: { breakLine: true, color: TEXT } },
  { text: "  return move; // лучший ход", options: { breakLine: true, color: O } },
  { text: "}", options: { color: X } },
], { x: 1.2, y: 4.3, w: 6.1, h: 2.3, fontFace: MONO, fontSize: 13, lineSpacingMultiple: 1.05 });

// right: outcome
s.addText("Что произошло за тебя", { x: 8.1, y: 1.85, w: 4.4, h: 0.5, fontFace: HF, fontSize: 18, bold: true, color: ACCENT });
const steps = [
  ["1", "Понял задачу", "разобрал «игру с UI для теста» без уточнений"],
  ["2", "Спроектировал", "поле, ходы, проверка победы, счёт, бот"],
  ["3", "Написал код", "чистый HTML+CSS+JS, один файл, без библиотек"],
  ["4", "Запустил", "открыл в браузере — можно играть сразу"],
];
let yy = 2.5;
steps.forEach(([n, t, d]) => {
  s.addShape(pres.shapes.OVAL, { x: 8.1, y: yy, w: 0.55, h: 0.55, fill: { color: ACCENT }, line: { type: "none" } });
  s.addText(n, { x: 8.1, y: yy, w: 0.55, h: 0.55, align: "center", valign: "middle", fontFace: HF, fontSize: 17, bold: true, color: BG });
  s.addText(t, { x: 8.8, y: yy - 0.05, w: 4.2, h: 0.4, fontFace: HF, fontSize: 15.5, bold: true, color: WHITE });
  s.addText(d, { x: 8.8, y: yy + 0.32, w: 4.3, h: 0.5, fontFace: BF, fontSize: 12.5, color: MUTED });
  yy += 1.08;
});

// ============ SLIDE 3 — FEATURES ============
s = pres.addSlide();
s.background = { color: BG };
s.addText("Что внутри игры", { x: 0.9, y: 0.55, w: 11.5, h: 0.7, fontFace: HF, fontSize: 32, bold: true, color: WHITE });
s.addText("Не просто поле — полноценное приложение со всеми мелочами", { x: 0.9, y: 1.25, w: 11.5, h: 0.5, fontFace: BF, fontSize: 15, color: MUTED });

const feats = [
  ["⊞", "Поле 3×3", "Ходят X и O по очереди, клетки блокируются после хода", X],
  ["✦", "Подсветка победы", "Выигрышная линия загорается + анимация ячеек", ACCENT],
  ["☰", "Счёт партий", "X / O / ничьи — копится между играми", GREEN],
  ["⚙", "Непобедимый бот", "Алгоритм minimax: максимум — ничья, выиграть нельзя", O],
  ["◐", "Тёмный UI", "Аккуратный адаптивный интерфейс, приятная палитра", X],
  ["⬇", "Один файл", "Открыл index.html — и играешь. Без установки.", GREEN],
];
const cols = 3, cw = 3.75, ch = 2.05, gx = 0.42, gy = 0.4;
const startX = (W - (cols * cw + (cols - 1) * gx)) / 2;
feats.forEach((f, i) => {
  const r = Math.floor(i / cols), c = i % cols;
  const cx = startX + c * (cw + gx), cy = 2.0 + r * (ch + gy);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: cy, w: cw, h: ch, fill: { color: PANEL }, rectRadius: 0.1, line: { type: "none" }, shadow: shadow() });
  s.addShape(pres.shapes.OVAL, { x: cx + 0.3, y: cy + 0.32, w: 0.78, h: 0.78, fill: { color: CELL2 }, line: { color: f[3], width: 1.25 } });
  s.addText(f[0], { x: cx + 0.3, y: cy + 0.32, w: 0.78, h: 0.78, align: "center", valign: "middle", fontFace: HF, fontSize: 24, bold: true, color: f[3] });
  s.addText(f[1], { x: cx + 1.25, y: cy + 0.35, w: cw - 1.45, h: 0.5, fontFace: HF, fontSize: 17, bold: true, color: WHITE });
  s.addText(f[2], { x: cx + 1.25, y: cy + 0.85, w: cw - 1.45, h: 1.0, fontFace: BF, fontSize: 12.5, color: MUTED, lineSpacingMultiple: 1.1 });
});

// ============ SLIDE 4 — THE BOT (minimax) ============
s = pres.addSlide();
s.background = { color: BG };
s.addText("Почему бота нельзя обыграть", { x: 0.9, y: 0.6, w: 11.5, h: 0.7, fontFace: HF, fontSize: 32, bold: true, color: WHITE });
s.addText("Бот использует minimax — перебирает все возможные продолжения партии и выбирает ход, который гарантирует лучший исход. Худшее, что ты получишь, — ничья.", {
  x: 0.9, y: 1.4, w: 6.5, h: 1.4, fontFace: BF, fontSize: 16, color: TEXT, lineSpacingMultiple: 1.2,
});

const facts = [
  ["Просчитывает", "каждый возможный ход до конца партии"],
  ["Оценивает", "+10 победа · 0 ничья · −10 поражение"],
  ["Выбирает", "ход с максимальной гарантированной оценкой"],
];
let fy = 3.0;
facts.forEach(([t, d]) => {
  s.addShape(pres.shapes.RECTANGLE, { x: 0.9, y: fy + 0.05, w: 0.08, h: 0.75, fill: { color: ACCENT }, line: { type: "none" } });
  s.addText(t, { x: 1.15, y: fy, w: 6.2, h: 0.4, fontFace: HF, fontSize: 16, bold: true, color: ACCENT });
  s.addText(d, { x: 1.15, y: fy + 0.38, w: 6.2, h: 0.5, fontFace: BF, fontSize: 13.5, color: MUTED });
  fy += 1.0;
});

// right: board where O (bot) blocks
drawBoard(s, 8.7, 1.7, 3.6, ["X", "X", "O", "", "O", "", "X", "", ""], []);
s.addText("Бот (O) уже закрыл линию X сверху и строит свою", { x: 8.4, y: 5.6, w: 4.3, h: 0.6, align: "center", fontFace: BF, fontSize: 12.5, italic: true, color: MUTED });

// ============ SLIDE 5 — CAPABILITIES (the real point) ============
s = pres.addSlide();
s.background = { color: BG };
s.addText("Игра — это только разминка", { x: 0.9, y: 0.5, w: 11.5, h: 0.7, fontFace: HF, fontSize: 32, bold: true, color: WHITE });
s.addText("Тот же помощник делает и серьёзные рабочие вещи:", { x: 0.9, y: 1.2, w: 11.5, h: 0.5, fontFace: BF, fontSize: 15, color: MUTED });

const caps = [
  ["💻", "Код и приложения", "Пишет, чинит и запускает код — фронт, скрипты, автоматизацию", X],
  ["📊", "Документы", "Презентации, Excel, Word, PDF — как этот деск, с нуля", ACCENT],
  ["🔍", "Ресёрч", "Веб-поиск по многим источникам с проверкой фактов", GREEN],
  ["🖥️", "Управление ПК", "Кликает, печатает, работает в приложениях за тебя", O],
  ["🌐", "Интеграции", "Сети (MikroTik), CRM (amoCRM), телефония, серверы", X],
  ["⏰", "Автоматизация", "Задачи по расписанию, отчёты, регулярные проверки", ACCENT],
];
caps.forEach((f, i) => {
  const r = Math.floor(i / cols), c = i % cols;
  const cx = startX + c * (cw + gx), cy = 2.0 + r * (ch + gy);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: cy, w: cw, h: ch, fill: { color: PANEL }, rectRadius: 0.1, line: { type: "none" }, shadow: shadow() });
  s.addShape(pres.shapes.OVAL, { x: cx + 0.3, y: cy + 0.32, w: 0.78, h: 0.78, fill: { color: CELL2 }, line: { color: f[3], width: 1.25 } });
  s.addText(f[0], { x: cx + 0.3, y: cy + 0.32, w: 0.78, h: 0.78, align: "center", valign: "middle", fontSize: 26 });
  s.addText(f[1], { x: cx + 1.25, y: cy + 0.35, w: cw - 1.45, h: 0.5, fontFace: HF, fontSize: 16.5, bold: true, color: WHITE });
  s.addText(f[2], { x: cx + 1.25, y: cy + 0.85, w: cw - 1.45, h: 1.05, fontFace: BF, fontSize: 12, color: MUTED, lineSpacingMultiple: 1.1 });
});

// ============ SLIDE 6 — STATS ============
s = pres.addSlide();
s.background = { color: BG };
s.addText("Эта игра в цифрах", { x: 0.9, y: 0.7, w: 11.5, h: 0.7, fontFace: HF, fontSize: 32, bold: true, color: WHITE });

const stats = [
  ["~1", "минута", "от запроса до запущенной игры", X],
  ["1", "файл", "весь проект в одном index.html", GREEN],
  ["0", "зависимостей", "чистый HTML / CSS / JS", ACCENT],
  ["∞", "партий", "и бота всё равно не обыграть", O],
];
const sw = 2.85, sgx = 0.35;
const sStartX = (W - (4 * sw + 3 * sgx)) / 2;
stats.forEach((st, i) => {
  const cx = sStartX + i * (sw + sgx), cy = 2.2;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: cx, y: cy, w: sw, h: 3.0, fill: { color: PANEL }, rectRadius: 0.12, line: { type: "none" }, shadow: shadow() });
  s.addText(st[0], { x: cx, y: cy + 0.3, w: sw, h: 1.4, align: "center", valign: "middle", fontFace: HF, fontSize: 64, bold: true, color: st[3] });
  s.addText(st[1], { x: cx, y: cy + 1.65, w: sw, h: 0.5, align: "center", fontFace: HF, fontSize: 19, bold: true, color: WHITE });
  s.addText(st[2], { x: cx + 0.25, y: cy + 2.2, w: sw - 0.5, h: 0.6, align: "center", fontFace: BF, fontSize: 12.5, color: MUTED, lineSpacingMultiple: 1.1 });
});
s.addText("И всё это — на обычном естественном языке, без единой строчки, написанной тобой вручную.", {
  x: 1.5, y: 5.7, w: 10.3, h: 0.7, align: "center", fontFace: BF, fontSize: 15, italic: true, color: MUTED,
});

// ============ SLIDE 7 — CLOSING ============
s = pres.addSlide();
s.background = { color: BG };
s.addShape(pres.shapes.OVAL, { x: 9.5, y: -1.4, w: 4.2, h: 4.2, fill: { color: ACCENT, transparency: 86 }, line: { type: "none" } });
s.addShape(pres.shapes.OVAL, { x: -1.4, y: 4.6, w: 3.6, h: 3.6, fill: { color: O, transparency: 90 }, line: { type: "none" } });

s.addText("Это была одна\nмаленькая просьба.", { x: 1.0, y: 2.1, w: 9.5, h: 1.9, fontFace: HF, fontSize: 44, bold: true, color: WHITE, lineSpacingMultiple: 1.0 });
s.addText("Представь, что можно поручить дальше.", { x: 1.0, y: 4.0, w: 10, h: 0.7, fontFace: BF, fontSize: 20, color: ACCENT });
chip(s, 1.0, 5.1, 1.9, "пиши обычным языком", X);
chip(s, 3.0, 5.1, 1.7, "получай результат", GREEN);
chip(s, 4.8, 5.1, 1.5, "проверяй сам", O);

// mini board glyph bottom-right as motif
drawBoard(s, 10.6, 4.7, 1.9, ["X", "", "O", "", "X", "", "O", "", "X"], [0, 4, 8]);

pres.writeFile({ fileName: "C:/Users/elia/Documents/Claude Project/tic-tac-toe/presentation/Крестики-нолики_возможности.pptx" })
  .then(f => console.log("OK:", f));
