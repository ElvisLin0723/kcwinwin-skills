// 腳本敘事拆解大師課 - Tasty 視覺系統
const pptxgen = require('/Users/linziwai/node_modules/pptxgenjs');

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE'; // 13.33 × 7.5 inches
pres.title = '腳本敘事拆解大師課';
pres.author = 'Elvis Lin';

// ======================================
// Tasty 視覺系統（電影感暗黑 + 金色 + 做舊）
// ======================================
const C = {
  BG: '0D0D0D',           // 深黑底
  BG_ALT: '151515',       // 次深底
  CARD: '1C1C1C',         // 卡片底
  CARD_LINE: '2A2A2A',    // 卡片邊線
  GOLD: 'B04A3C',         // 主紅（中階，黑底可讀）
  GOLD_DIM: '6B1D15',     // 深紅（用戶指定色，結構/框線）
  GOLD_LIGHT: 'E08878',   // 亮紅（強調用，最高亮）
  WHITE: 'FFFFFF',
  OFF_WHITE: 'E8E4DC',    // 微米白（做舊感）
  GRAY: '999999',
  LIGHT_GRAY: 'CCCCCC',
  DIM: '666666',
  DEEP_DIM: '3A3A3A',
  RED: 'B04030',          // 做舊紅
};

const W = 13.33;
const H = 7.5;
const M = 0.5; // margin

// 字體
const FONT_HEAD = '思源黑體 Heavy';
const FONT_BODY = '思源黑體 Medium';
const FONT_LIGHT = '思源黑體 Light';
const FONT_EN_HEAD = 'Druk Wide Bold';
const FONT_EN = 'Neue Haas Grotesk Display Pro';
const FONT_SERIF = 'Playfair Display';

// ======================================
// 共用裝飾
// ======================================
function bgBase(slide) {
  slide.background = { color: C.BG };
}

function goldTopBar(slide) {
  slide.addShape('rect', { x: 0, y: 0, w: W, h: 0.04, fill: { color: C.GOLD }, line: { type: 'none' } });
}

function goldBotBar(slide) {
  slide.addShape('rect', { x: 0, y: H - 0.04, w: W, h: 0.04, fill: { color: C.GOLD }, line: { type: 'none' } });
}

function pageHeader(slide, label) {
  slide.addText('腳本敘事拆解大師課  /  ELVIS LIN', {
    x: M, y: 0.2, w: W - M * 2, h: 0.3,
    fontSize: 9, fontFace: FONT_EN, color: C.DIM, align: 'left'
  });
  if (label) {
    slide.addText(label, {
      x: M, y: 0.2, w: W - M * 2, h: 0.3,
      fontSize: 9, fontFace: FONT_EN, color: C.GOLD_DIM, align: 'right', bold: true
    });
  }
}

function pageFooter(slide, num, total) {
  slide.addText(`${String(num).padStart(2, '0')} / ${String(total).padStart(2, '0')}`, {
    x: W - 1.5, y: H - 0.4, w: 1, h: 0.3,
    fontSize: 8, fontFace: FONT_EN, color: C.DIM, align: 'right'
  });
}

function sectionDivider(slide, x, y, w) {
  slide.addShape('rect', { x, y, w, h: 0.02, fill: { color: C.GOLD }, line: { type: 'none' } });
}

function dimDivider(slide, x, y, w) {
  slide.addShape('rect', { x, y, w, h: 0.008, fill: { color: C.CARD_LINE }, line: { type: 'none' } });
}

function card(slide, x, y, w, h, opts = {}) {
  slide.addShape('rect', {
    x, y, w, h,
    fill: { color: opts.fill || C.CARD },
    line: { color: opts.border || C.CARD_LINE, width: 0.5 }
  });
}

// =============================================================
// SLIDE 1: COVER
// =============================================================
(() => {
  const s = pres.addSlide();
  bgBase(s);

  // Film grain effect (layered rectangles simulation)
  goldTopBar(s);
  goldBotBar(s);

  // Corner brand
  s.addText('DIGITAL VIKINGS', { x: M, y: 0.3, w: 3, h: 0.3, fontSize: 10, fontFace: FONT_EN_HEAD, color: C.GOLD, bold: true, charSpacing: 8 });
  s.addText('LIVE MASTERCOURSE', { x: W - 3, y: 0.3, w: 2.5, h: 0.3, fontSize: 10, fontFace: FONT_EN, color: C.DIM, align: 'right', charSpacing: 4 });

  // Center title block
  s.addText('EPISODE 01', {
    x: 0, y: 1.8, w: W, h: 0.4,
    fontSize: 14, fontFace: FONT_EN_HEAD, color: C.GOLD, align: 'center', charSpacing: 12, bold: true
  });

  s.addText('腳本敘事', {
    x: 0, y: 2.4, w: W, h: 1.3,
    fontSize: 88, fontFace: FONT_HEAD, color: C.WHITE, align: 'center', bold: true, charSpacing: 4
  });
  s.addText('拆解大師課', {
    x: 0, y: 3.6, w: W, h: 1.3,
    fontSize: 88, fontFace: FONT_HEAD, color: C.GOLD_LIGHT, align: 'center', bold: true, charSpacing: 4
  });

  sectionDivider(s, W / 2 - 0.8, 5.1, 1.6);

  s.addText('拆 5 支爆款腳本・建立你的敘事 DNA', {
    x: 0, y: 5.3, w: W, h: 0.4,
    fontSize: 16, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY, align: 'center', charSpacing: 2
  });

  // Bottom info
  s.addText('ELVIS LIN', {
    x: 0, y: 6.5, w: W, h: 0.3,
    fontSize: 11, fontFace: FONT_EN_HEAD, color: C.GOLD, align: 'center', charSpacing: 6, bold: true
  });
  s.addText('AI 行銷科技 × 個人品牌變現 × 前 NBA 球星社群操盤手', {
    x: 0, y: 6.85, w: W, h: 0.3,
    fontSize: 10, fontFace: FONT_LIGHT, color: C.DIM, align: 'center'
  });
})();

// =============================================================
// SLIDE 2: AGENDA
// =============================================================
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'AGENDA');

  s.addText('今天你會學到什麼', {
    x: M, y: 0.9, w: 8, h: 0.8, fontSize: 40, fontFace: FONT_HEAD, color: C.WHITE, bold: true
  });
  sectionDivider(s, M, 1.75, 0.8);

  const agenda = [
    { n: '01', t: '為什麼敘事內容 = 長期品牌資產', d: '故事打敗數據，共鳴打敗說服' },
    { n: '02', t: '拆 5 支爆款腳本', d: '從結構、情緒、類型、複製公式全解剖' },
    { n: '03', t: '敘事腳本的第一層邏輯', d: '所有好腳本背後的共同骨架' },
    { n: '04', t: '可複製模板實操', d: '直接套用，今晚就能寫出你的第一支腳本' },
    { n: '05', t: 'Q&A：個人品牌與信任值流程', d: '敘事如何轉成信任，信任如何轉成變現' },
  ];

  agenda.forEach((item, i) => {
    const y = 2.2 + i * 0.9;
    card(s, M, y, W - M * 2, 0.75);
    s.addText(item.n, {
      x: M + 0.3, y: y + 0.15, w: 1, h: 0.5,
      fontSize: 26, fontFace: FONT_EN_HEAD, color: C.GOLD, bold: true
    });
    s.addText(item.t, {
      x: M + 1.5, y: y + 0.1, w: 7.5, h: 0.4,
      fontSize: 18, fontFace: FONT_HEAD, color: C.WHITE, bold: true
    });
    s.addText(item.d, {
      x: M + 1.5, y: y + 0.42, w: 9, h: 0.3,
      fontSize: 11, fontFace: FONT_LIGHT, color: C.GRAY
    });
  });

  goldBotBar(s);
})();

// =============================================================
// SLIDE 3: WHY NARRATIVE
// =============================================================
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'INTRO');

  s.addText('WHY NARRATIVE', {
    x: M, y: 0.85, w: 6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 8, bold: true
  });
  s.addText('為什麼敘事性內容是你的長期資產', {
    x: M, y: 1.25, w: 12, h: 0.7, fontSize: 34, fontFace: FONT_HEAD, color: C.WHITE, bold: true
  });
  sectionDivider(s, M, 2.05, 0.8);

  // Two column comparison
  const colW = (W - M * 2 - 0.4) / 2;

  // Left: Data content
  card(s, M, 2.5, colW, 4.3);
  s.addText('數據型內容', { x: M + 0.3, y: 2.7, w: colW - 0.6, h: 0.5, fontSize: 22, fontFace: FONT_HEAD, color: C.LIGHT_GRAY, bold: true });
  s.addText('DATA-DRIVEN CONTENT', { x: M + 0.3, y: 3.15, w: colW - 0.6, h: 0.3, fontSize: 9, fontFace: FONT_EN, color: C.DIM, charSpacing: 3 });
  dimDivider(s, M + 0.3, 3.5, colW - 0.6);

  const dataPoints = [
    '→  直接、快速建立權威',
    '→  短期觸及高，但記憶點淺',
    '→  容易被更新的數據取代',
    '→  觀眾記得「資訊」，不記得「你」',
    '→  難以建立情感連結',
  ];
  dataPoints.forEach((p, i) => {
    s.addText(p, { x: M + 0.3, y: 3.7 + i * 0.45, w: colW - 0.6, h: 0.4, fontSize: 12, fontFace: FONT_LIGHT, color: C.GRAY });
  });

  // Right: Narrative content
  card(s, M + colW + 0.4, 2.5, colW, 4.3, { border: C.GOLD });
  s.addText('敘事型內容', { x: M + colW + 0.7, y: 2.7, w: colW - 0.6, h: 0.5, fontSize: 22, fontFace: FONT_HEAD, color: C.GOLD, bold: true });
  s.addText('NARRATIVE-DRIVEN CONTENT', { x: M + colW + 0.7, y: 3.15, w: colW - 0.6, h: 0.3, fontSize: 9, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 3 });
  sectionDivider(s, M + colW + 0.7, 3.5, colW - 0.6);

  const narPoints = [
    '→  慢熱，但觀眾會記得「你這個人」',
    '→  每支影片都在幫你打地基',
    '→  建立信任 → 建立變現',
    '→  不會被時間淘汰（故事是長效資產）',
    '→  觀眾從「看你」到「相信你」',
  ];
  narPoints.forEach((p, i) => {
    s.addText(p, { x: M + colW + 0.7, y: 3.7 + i * 0.45, w: colW - 0.6, h: 0.4, fontSize: 12, fontFace: FONT_BODY, color: C.OFF_WHITE });
  });

  // Bottom punchline
  s.addText('「人不會為了資訊付費，人為了相信你而付費。」', {
    x: M, y: 7.1, w: W - M * 2, h: 0.35, fontSize: 13, fontFace: FONT_BODY, color: C.GOLD_LIGHT, align: 'center', italic: true
  });

  goldBotBar(s);
  pageFooter(s, 3, 34);
})();

// =============================================================
// SLIDE 4: SECTION DIVIDER — 5 SCRIPTS
// =============================================================
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  goldBotBar(s);

  s.addText('PART ONE', {
    x: 0, y: 2.5, w: W, h: 0.4, fontSize: 14, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 12, align: 'center', bold: true
  });
  s.addText('五支爆款腳本', {
    x: 0, y: 3.0, w: W, h: 1.2, fontSize: 76, fontFace: FONT_HEAD, color: C.WHITE, align: 'center', bold: true
  });
  s.addText('逐支拆解結構・情緒・類型・複製公式', {
    x: 0, y: 4.5, w: W, h: 0.5, fontSize: 18, fontFace: FONT_LIGHT, color: C.GRAY, align: 'center'
  });
  sectionDivider(s, W / 2 - 0.6, 5.2, 1.2);
})();

// =============================================================
// SLIDE 5-9: SCRIPT 1 — 倖存者偏差
// =============================================================
// 5.1 Script full text
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 01 / 05');

  s.addText('SCRIPT 01', {
    x: M, y: 0.85, w: 6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 8, bold: true
  });
  s.addText('倖存者偏差翻轉', {
    x: M, y: 1.25, w: 12, h: 0.8, fontSize: 40, fontFace: FONT_HEAD, color: C.WHITE, bold: true
  });
  s.addText('SURVIVORSHIP BIAS FLIP  —  @elvisthecreative', {
    x: M, y: 2.05, w: 12, h: 0.3, fontSize: 10, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 4
  });
  sectionDivider(s, M, 2.45, 0.8);

  // Script excerpt
  card(s, M, 2.8, W - M * 2, 4.2);
  s.addText('完整腳本逐字稿（90 秒）', {
    x: M + 0.3, y: 2.9, w: 6, h: 0.35, fontSize: 11, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true
  });

  const scriptText = [
    { t: '[00-08s]  HOOK', bold: true },
    { t: '「不工作創業撐過五年的機率不到 1%。」「沒讀大學平均月薪連三萬都不到。」「別異想天開了，你以為你賈伯斯馬斯克嗎？」「乖乖安穩工作就好，哪有這麼容易成功？」你有被嚇到嗎？如果你還沒滑走，那接下來這段話你更應該聽完。' },
    { t: '[08-20s]  個人身份建立', bold: true },
    { t: '我 19 歲休學，沒有大學學歷。兩年內我自己出來創業，去過很多國家，跟一堆你在網路上才看得到的人合作。我不是天才，我只是拒絕相信那些數字可以定義我。我想跟你說一件事。' },
    { t: '[20-35s]  倖存者偏差（核心論點）', bold: true },
    { t: '你一定聽過一個概念叫做「倖存者偏差」。二戰的時候，美軍想幫轟炸機加裝甲。他們研究那些飛回來的飛機，發現機翼跟機身全部都是彈孔。但有一個數學家叫 Abraham Wald 說——你們看到的彈孔，代表飛機被打到這裡還能活著飛回來。真正該加裝甲的，是那些你在飛回來的飛機上看不到彈孔的地方。因為被打到那裡的飛機，根本沒有回來。' },
    { t: '[35-45s]  Re-hook：翻轉亞洲思維', bold: true },
    { t: '現在所有人都在用這個故事告訴你——小心那些彈孔，你會失敗的。但為什麼沒有人問：為什麼那架飛機活下來了？它做對了什麼？這就是台灣、整個亞洲最病態的地方——每個人都叫你去數那一百個彈孔，沒有人叫你去研究那架飛機為什麼還在飛。' },
  ];

  let yPos = 3.35;
  scriptText.forEach(line => {
    s.addText(line.t, {
      x: M + 0.3, y: yPos, w: W - M * 2 - 0.6, h: line.bold ? 0.25 : 0.8,
      fontSize: line.bold ? 10 : 9.5, fontFace: line.bold ? FONT_EN_HEAD : FONT_LIGHT,
      color: line.bold ? C.GOLD_LIGHT : C.OFF_WHITE, bold: line.bold || false,
      charSpacing: line.bold ? 2 : 0, paraSpaceAfter: 0, lineSpacingMultiple: 1.25
    });
    yPos += line.bold ? 0.25 : 0.55;
  });

  s.addText('→ 下一頁接  [45-90s]  個人故事・價值觀・CTA', {
    x: M + 0.3, y: 6.75, w: W - M * 2 - 0.6, h: 0.25,
    fontSize: 9, fontFace: FONT_LIGHT, color: C.GOLD_DIM, italic: true, align: 'right'
  });

  goldBotBar(s);
  pageFooter(s, 5, 34);
})();

// Slide 5B: Script 1 full text part 2
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 01 / 05  —  CONTINUED');

  s.addText('SCRIPT 01', { x: M, y: 0.85, w: 6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 8, bold: true });
  s.addText('倖存者偏差翻轉（續）', { x: M, y: 1.25, w: 12, h: 0.8, fontSize: 40, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  sectionDivider(s, M, 2.15, 0.8);

  card(s, M, 2.5, W - M * 2, 4.5);
  s.addText('完整腳本逐字稿（後段 45-90 秒）', {
    x: M + 0.3, y: 2.6, w: 8, h: 0.35, fontSize: 11, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true
  });

  const s1b = [
    { t: '[45-60s]  個人故事：高光與低谷', bold: true },
    { t: '我自己就是那架滿身彈孔的飛機。這幾個月我跟夥伴做了一間 AI 公司，50 天內做到 15,000 個用戶，Meta、Google、NVIDIA 都來找我們。21 歲，沒有大學學歷。但上個禮拜，我們的核心功能出了問題，整整一個禮拜不能用。你猜怎樣？這不就是那些彈孔嗎？被打到了、受傷了、引擎冒煙了。但我們還在飛。' },
    { t: '[60-75s]  價值觀定錨', bold: true },
    { t: '你會遇到高光，你也會遇到低谷。你會被質疑，你會被嘲笑，你會被那些數據嚇到不敢動。但當你撐過那些高光和低谷，你就變成那個飛回來的飛行員。所以拜託，別再被那些話綁住了。什麼創業成功率只有多少、什麼沒學歷就沒未來、什麼你又不是誰誰誰——那些都是在叫你去數彈孔。沒有人教你去看那架飛機為什麼還在飛。' },
    { t: '[75-90s]  行動呼籲 + CTA', bold: true },
    { t: '如果你覺得身邊沒有值得學習的人，那就去找。去認識人、去私訊那些你佩服的前輩。當有人回你的那一刻，那就是你人生轉彎的時候。去嘗試那些你還沒嘗試過的事情。你只要還能看到這支影片，你就有無限的可能性。我以我的角度跟你說——你會成功的。我真的相信你。追蹤我，我陪你一起走。' },
  ];

  let yP = 3.1;
  s1b.forEach(line => {
    s.addText(line.t, {
      x: M + 0.3, y: yP, w: W - M * 2 - 0.6, h: line.bold ? 0.25 : 1.1,
      fontSize: line.bold ? 10 : 9.5, fontFace: line.bold ? FONT_EN_HEAD : FONT_LIGHT,
      color: line.bold ? C.GOLD_LIGHT : C.OFF_WHITE, bold: line.bold || false,
      charSpacing: line.bold ? 2 : 0, lineSpacingMultiple: 1.3
    });
    yP += line.bold ? 0.3 : 1.2;
  });

  goldBotBar(s);
  pageFooter(s, 6, 34);
})();

// 5.2 Structure breakdown
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 01  —  STRUCTURE');

  s.addText('架構拆解', {
    x: M, y: 0.85, w: 8, h: 0.8, fontSize: 38, fontFace: FONT_HEAD, color: C.WHITE, bold: true
  });
  s.addText('5-ACT NARRATIVE ARC', {
    x: M, y: 1.6, w: 8, h: 0.3, fontSize: 10, fontFace: FONT_EN_HEAD, color: C.GOLD_DIM, charSpacing: 6, bold: true
  });
  sectionDivider(s, M, 1.95, 0.8);

  const acts = [
    { n: '01', t: '社會話術轟炸', sub: 'Hook by Fear', desc: '把觀眾最常聽到的打擊式話術堆疊到窒息', time: '0-8s' },
    { n: '02', t: '身份反叛者', sub: 'Identity Claim', desc: '用簡短事實建立「我不一樣」的定位', time: '8-20s' },
    { n: '03', t: '新框架植入', sub: 'Mental Model', desc: '借一個有深度的概念（倖存者偏差）奪走主導權', time: '20-45s' },
    { n: '04', t: '自我證實', sub: 'Self Proof', desc: '用自己的高光＋低谷當佐證，不講道理、講故事', time: '45-75s' },
    { n: '05', t: '行動轉化', sub: 'Direct CTA', desc: '從「你會成功的」情感鉤子收尾導追蹤', time: '75-90s' },
  ];

  acts.forEach((act, i) => {
    const y = 2.35 + i * 0.95;
    card(s, M, y, W - M * 2, 0.85);
    s.addText(act.n, {
      x: M + 0.3, y: y + 0.2, w: 0.8, h: 0.5, fontSize: 26, fontFace: FONT_EN_HEAD, color: C.GOLD, bold: true
    });
    s.addText(act.t, {
      x: M + 1.2, y: y + 0.12, w: 3.5, h: 0.4, fontSize: 18, fontFace: FONT_HEAD, color: C.WHITE, bold: true
    });
    s.addText(act.sub, {
      x: M + 1.2, y: y + 0.48, w: 3.5, h: 0.25, fontSize: 9, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 3
    });
    s.addText(act.desc, {
      x: M + 4.9, y: y + 0.22, w: 6.5, h: 0.5, fontSize: 11, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY
    });
    s.addText(act.time, {
      x: W - M - 1.2, y: y + 0.22, w: 1, h: 0.4, fontSize: 14, fontFace: FONT_EN_HEAD, color: C.GOLD, align: 'right', bold: true
    });
  });

  goldBotBar(s);
  pageFooter(s, 7, 34);
})();

// 5.3 Type + Emotion
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 01  —  TYPE & EMOTION');

  s.addText('類型 × 情緒設計', {
    x: M, y: 0.85, w: 8, h: 0.8, fontSize: 38, fontFace: FONT_HEAD, color: C.WHITE, bold: true
  });
  sectionDivider(s, M, 1.7, 0.8);

  // Type card
  const col1 = M;
  const col2 = W / 2 + 0.2;
  const colWidth = (W - M * 2 - 0.4) / 2;

  card(s, col1, 2.1, colWidth, 2.3, { border: C.GOLD });
  s.addText('腳本類型', { x: col1 + 0.3, y: 2.25, w: colWidth - 0.6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  s.addText('反轉式個人宣言', { x: col1 + 0.3, y: 2.65, w: colWidth - 0.6, h: 0.5, fontSize: 26, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('INVERTED MANIFESTO', { x: col1 + 0.3, y: 3.2, w: colWidth - 0.6, h: 0.3, fontSize: 10, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 3 });
  dimDivider(s, col1 + 0.3, 3.55, colWidth - 0.6);
  s.addText('先用主流話術開場，再用一個心智模型（倖存者偏差）徹底翻轉，最後以個人故事佐證。', {
    x: col1 + 0.3, y: 3.7, w: colWidth - 0.6, h: 0.7, fontSize: 11, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY
  });

  // Emotion card
  card(s, col2, 2.1, colWidth, 2.3);
  s.addText('情緒曲線', { x: col2 + 0.3, y: 2.25, w: colWidth - 0.6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  s.addText('恐懼 → 懷疑 → 頓悟 → 共鳴', { x: col2 + 0.3, y: 2.65, w: colWidth - 0.6, h: 0.5, fontSize: 20, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('EMOTIONAL ARC', { x: col2 + 0.3, y: 3.2, w: colWidth - 0.6, h: 0.3, fontSize: 10, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 3 });
  dimDivider(s, col2 + 0.3, 3.55, colWidth - 0.6);
  s.addText('開頭 8 秒製造恐懼讓觀眾停下，中段給予新視角讓他頓悟，結尾用「你會成功」產生情感共鳴。', {
    x: col2 + 0.3, y: 3.7, w: colWidth - 0.6, h: 0.7, fontSize: 11, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY
  });

  // Effect card
  card(s, M, 4.7, W - M * 2, 2.2);
  s.addText('這支影片為什麼會炸', { x: M + 0.3, y: 4.85, w: 6, h: 0.4, fontSize: 14, fontFace: FONT_HEAD, color: C.GOLD_LIGHT, bold: true });
  dimDivider(s, M + 0.3, 5.3, W - M * 2 - 0.6);

  const effects = [
    '01  前 8 秒把觀眾「被嚇到」的反應提前兌現，滑走率瞬間降低',
    '02  倖存者偏差是有深度但好懂的概念，觀眾覺得「我學到東西」',
    '03  個人低谷（停權一週）直接對等到觀眾的挫折感，建立共感',
    '04  結尾不販售、不帶貨，只給情感承諾 → 追蹤率遠高於轉換率',
  ];
  effects.forEach((e, i) => {
    s.addText(e, { x: M + 0.3, y: 5.5 + i * 0.34, w: W - M * 2 - 0.6, h: 0.35, fontSize: 11, fontFace: FONT_LIGHT, color: C.OFF_WHITE });
  });

  goldBotBar(s);
  pageFooter(s, 8, 34);
})();

// 5.4 Who it's for + How to replicate
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 01  —  APPLY');

  s.addText('誰適合拍・怎麼複製', {
    x: M, y: 0.85, w: 10, h: 0.8, fontSize: 38, fontFace: FONT_HEAD, color: C.WHITE, bold: true
  });
  sectionDivider(s, M, 1.7, 0.8);

  // Who
  card(s, M, 2.1, W - M * 2, 1.5);
  s.addText('適合誰', { x: M + 0.3, y: 2.25, w: 4, h: 0.35, fontSize: 11, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  s.addText('創業者・教育博主・個人品牌主・有反叛敘事與具體戰績的人', {
    x: M + 0.3, y: 2.6, w: W - M * 2 - 0.6, h: 0.5, fontSize: 16, fontFace: FONT_HEAD, color: C.OFF_WHITE
  });
  s.addText('⚠ 沒有戰績支撐的人拍這種腳本 = 空話，反而扣分', {
    x: M + 0.3, y: 3.15, w: W - M * 2 - 0.6, h: 0.35, fontSize: 11, fontFace: FONT_LIGHT, color: C.GOLD_DIM, italic: true
  });

  // Replication formula
  card(s, M, 3.85, W - M * 2, 3.2, { border: C.GOLD });
  s.addText('複製公式', { x: M + 0.3, y: 4, w: 4, h: 0.35, fontSize: 11, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  dimDivider(s, M + 0.3, 4.4, W - M * 2 - 0.6);

  const formula = [
    { n: '①', t: '找 3 句你領域最常聽到的「打擊話術」當 Hook', c: C.WHITE },
    { n: '②', t: '用一句話自我介紹：年齡 + 反叛事實 + 戰績', c: C.WHITE },
    { n: '③', t: '借一個經典心智模型（倖存者偏差、破窗效應、沉沒成本⋯）', c: C.WHITE },
    { n: '④', t: '用你自己一件具體的失敗＋崛起故事去佐證', c: C.WHITE },
    { n: '⑤', t: '結尾只說「追蹤我」，不要賣任何東西', c: C.WHITE },
  ];

  formula.forEach((f, i) => {
    s.addText(f.n, {
      x: M + 0.3, y: 4.6 + i * 0.42, w: 0.5, h: 0.4, fontSize: 18, fontFace: FONT_EN_HEAD, color: C.GOLD, bold: true
    });
    s.addText(f.t, {
      x: M + 0.85, y: 4.62 + i * 0.42, w: W - M * 2 - 1.2, h: 0.4, fontSize: 13, fontFace: FONT_BODY, color: f.c
    });
  });

  goldBotBar(s);
  pageFooter(s, 9, 34);
})();

// =============================================================
// SLIDE 9-12: SCRIPT 2 — In Your 20s
// =============================================================
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 02 / 05');

  s.addText('SCRIPT 02', { x: M, y: 0.85, w: 6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 8, bold: true });
  s.addText('訊息轟炸式反轉', { x: M, y: 1.25, w: 12, h: 0.8, fontSize: 40, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('OVERWHELM & RELEASE  —  @in_your_20s_reel', { x: M, y: 2.05, w: 12, h: 0.3, fontSize: 10, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 4 });
  sectionDivider(s, M, 2.45, 0.8);

  card(s, M, 2.8, W - M * 2, 4.2);
  s.addText('完整腳本逐字稿（中文翻譯・前段 0-50s）', { x: M + 0.3, y: 2.9, w: 8, h: 0.35, fontSize: 11, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });

  const s2 = [
    { t: '[00-50s]  轟炸期（第一波）', bold: true },
    { t: '20 歲的你應該閉嘴——因為他們告訴你：要讀四年大學、找份穩定的九到五工作，但也要趁年輕看看世界。去越南、去加州、去泰國，但只留腳印、別留垃圾。等等，你沒拍照嗎？那這趟旅行到底算發生過嗎？你旅行這麼多不會愧疚嗎？你父母越來越老，該多陪陪他們。不對，你該搬出去住，試試紐約——喔但你不能離開波士頓，那是你的家。不不不，你要先打好基礎，存錢、投資、做個聰明人。冒險，但不要太多。交很多新朋友，但也要跟高中朋友保持聯絡——喔你那些朋友全部還在老家。你有去做諮商嗎？你要自我成長——但不要太用力，不然會太嚴肅，朋友覺得你不好玩，聚會就不會找你了。' },
  ];

  let yP = 3.35;
  s2.forEach(line => {
    s.addText(line.t, {
      x: M + 0.3, y: yP, w: W - M * 2 - 0.6, h: line.bold ? 0.25 : 3.3,
      fontSize: line.bold ? 10 : 9.5, fontFace: line.bold ? FONT_EN_HEAD : FONT_LIGHT,
      color: line.bold ? C.GOLD_LIGHT : C.OFF_WHITE, bold: line.bold || false,
      charSpacing: line.bold ? 2 : 0, lineSpacingMultiple: 1.35
    });
    yP += line.bold ? 0.3 : 0;
  });

  s.addText('→ 下一頁接  [50-100s]  轟炸後半 + 模式斷裂 + 真話釋放', {
    x: M + 0.3, y: 6.75, w: W - M * 2 - 0.6, h: 0.25,
    fontSize: 9, fontFace: FONT_LIGHT, color: C.GOLD_DIM, italic: true, align: 'right'
  });

  goldBotBar(s);
  pageFooter(s, 10, 34);
})();

// Slide Script 2 part 2
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 02 / 05  —  CONTINUED');

  s.addText('SCRIPT 02', { x: M, y: 0.85, w: 6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 8, bold: true });
  s.addText('訊息轟炸式反轉（續）', { x: M, y: 1.25, w: 12, h: 0.8, fontSize: 40, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  sectionDivider(s, M, 2.15, 0.8);

  card(s, M, 2.5, W - M * 2, 4.5);
  s.addText('完整腳本逐字稿（後段 50-100s）', {
    x: M + 0.3, y: 2.6, w: 8, h: 0.35, fontSize: 11, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true
  });

  const s2b = [
    { t: '[50-80s]  轟炸期（第二波）', bold: true },
    { t: '要更有趣、更大聲，要答應一杯——但別喝太多，你的肝正在跟你一起變老。不對，你不要太軟弱，要學會拒絕。你知道嗎，也許你該留在家裡讀書寫日記，自我成長。對了你運動嗎？你跑步嗎？你的代謝從現在只會走下坡。要自己備餐——但也別太執著，食物就是食物。別把自己逼到 burnout。喔你不開心？那也許該換工作、做內容——但那算真正的工作嗎？還是找個九到五，下班再做點什麼。除非你真的討厭你的工作，那就辭吧——但要先有計劃。對了你規劃好什麼時候結婚了嗎？你的時間線是什麼？不對，你該單身、專注當下——但這樣你怎麼知道想要什麼樣的伴侶？' },
    { t: '[80-100s]  模式斷裂 + 真話釋放', bold: true },
    { t: '你真正需要聽到的是——你被允許嘗試過不同的人生。你可以隨時改變心意、重新開始。不管是 20 歲、30 歲、40 歲，都可以。因為說到底，每個人都會對你的人生有意見，對它該長什麼樣子有看法，但唯一真正重要的只有你自己的意見。你不是在跟時間賽跑。只要你允許自己改變，永遠都還有空間讓你重新來過。' },
  ];

  let yP2 = 3.1;
  s2b.forEach(line => {
    s.addText(line.t, {
      x: M + 0.3, y: yP2, w: W - M * 2 - 0.6, h: line.bold ? 0.25 : 1.8,
      fontSize: line.bold ? 10 : 9.5, fontFace: line.bold ? FONT_EN_HEAD : FONT_LIGHT,
      color: line.bold ? C.GOLD_LIGHT : C.OFF_WHITE, bold: line.bold || false,
      charSpacing: line.bold ? 2 : 0, lineSpacingMultiple: 1.3
    });
    yP2 += line.bold ? 0.3 : 1.9;
  });

  goldBotBar(s);
  pageFooter(s, 11, 34);
})();

(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 02  —  STRUCTURE');

  s.addText('架構拆解', { x: M, y: 0.85, w: 8, h: 0.8, fontSize: 38, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('2-ACT OVERWHELM STRUCTURE', { x: M, y: 1.6, w: 8, h: 0.3, fontSize: 10, fontFace: FONT_EN_HEAD, color: C.GOLD_DIM, charSpacing: 6, bold: true });
  sectionDivider(s, M, 1.95, 0.8);

  const acts = [
    { n: '01', t: '長鋪陳轟炸', sub: 'Overwhelm Setup', desc: '用 70-80% 的長度連續丟矛盾、打臉、雙重標準的社會話術，直到觀眾窒息', time: '0-75s' },
    { n: '02', t: '模式斷裂', sub: 'Pattern Break', desc: '一句「Here\'s what you actually need to hear」徹底反轉整個節奏', time: '75-80s' },
    { n: '03', t: '真話釋放', sub: 'Truth Release', desc: '用 3-4 句慢節奏、溫柔的肯定句給予解放感', time: '80-100s' },
  ];

  acts.forEach((act, i) => {
    const y = 2.35 + i * 1.2;
    card(s, M, y, W - M * 2, 1);
    s.addText(act.n, { x: M + 0.3, y: y + 0.25, w: 0.8, h: 0.5, fontSize: 32, fontFace: FONT_EN_HEAD, color: C.GOLD, bold: true });
    s.addText(act.t, { x: M + 1.3, y: y + 0.15, w: 3.5, h: 0.4, fontSize: 20, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
    s.addText(act.sub, { x: M + 1.3, y: y + 0.55, w: 3.5, h: 0.3, fontSize: 10, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 3 });
    s.addText(act.desc, { x: M + 5, y: y + 0.28, w: 6.3, h: 0.6, fontSize: 12, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY });
    s.addText(act.time, { x: W - M - 1.2, y: y + 0.28, w: 1, h: 0.4, fontSize: 14, fontFace: FONT_EN_HEAD, color: C.GOLD, align: 'right', bold: true });
  });

  // Key insight
  card(s, M, 6.15, W - M * 2, 0.8, { border: C.GOLD });
  s.addText('KEY INSIGHT', { x: M + 0.3, y: 6.27, w: 3, h: 0.25, fontSize: 9, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  s.addText('觀眾先「被社會綁架」，才會覺得「被你釋放」。鋪陳越久越窒息 → 反轉才會越爽。', {
    x: M + 0.3, y: 6.5, w: W - M * 2 - 0.6, h: 0.4, fontSize: 13, fontFace: FONT_BODY, color: C.OFF_WHITE
  });

  goldBotBar(s);
  pageFooter(s, 12, 34);
})();

(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 02  —  TYPE & EMOTION');

  s.addText('類型 × 情緒設計', { x: M, y: 0.85, w: 8, h: 0.8, fontSize: 38, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  sectionDivider(s, M, 1.7, 0.8);

  const col1 = M;
  const col2 = W / 2 + 0.2;
  const colWidth = (W - M * 2 - 0.4) / 2;

  card(s, col1, 2.1, colWidth, 2.3, { border: C.GOLD });
  s.addText('腳本類型', { x: col1 + 0.3, y: 2.25, w: colWidth - 0.6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  s.addText('意識流沉浸式', { x: col1 + 0.3, y: 2.65, w: colWidth - 0.6, h: 0.5, fontSize: 26, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('STREAM-OF-CONSCIOUSNESS', { x: col1 + 0.3, y: 3.2, w: colWidth - 0.6, h: 0.3, fontSize: 10, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 3 });
  dimDivider(s, col1 + 0.3, 3.55, colWidth - 0.6);
  s.addText('不用傳統 Hook，用「大量資訊密度」取代；觀眾因為跟不上而停下來聽完。', {
    x: col1 + 0.3, y: 3.7, w: colWidth - 0.6, h: 0.7, fontSize: 11, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY
  });

  card(s, col2, 2.1, colWidth, 2.3);
  s.addText('情緒曲線', { x: col2 + 0.3, y: 2.25, w: colWidth - 0.6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  s.addText('壓迫 → 窒息 → 釋放 → 歸屬', { x: col2 + 0.3, y: 2.65, w: colWidth - 0.6, h: 0.5, fontSize: 19, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('SUFFOCATE → LIBERATE', { x: col2 + 0.3, y: 3.2, w: colWidth - 0.6, h: 0.3, fontSize: 10, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 3 });
  dimDivider(s, col2 + 0.3, 3.55, colWidth - 0.6);
  s.addText('觀眾的「我每天被社會 PUA」情緒在腳本中被具象化，結尾一句肯定 = 解藥。', {
    x: col2 + 0.3, y: 3.7, w: colWidth - 0.6, h: 0.7, fontSize: 11, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY
  });

  card(s, M, 4.7, W - M * 2, 2.2);
  s.addText('這支影片為什麼會炸', { x: M + 0.3, y: 4.85, w: 6, h: 0.4, fontSize: 14, fontFace: FONT_HEAD, color: C.GOLD_LIGHT, bold: true });
  dimDivider(s, M + 0.3, 5.3, W - M * 2 - 0.6);
  const effects = [
    '01  資訊密度太高 → 觀眾不自主按暫停回看 → 完播率極高',
    '02  每一句矛盾建議都是觀眾聽過的 → 共鳴感拉到頂',
    '03  結尾釋放是「被理解」的感受，不是「學到東西」→ 留言率爆炸',
    '04  極適合做「分頁重播」的內容（IG 存檔率高）',
  ];
  effects.forEach((e, i) => {
    s.addText(e, { x: M + 0.3, y: 5.5 + i * 0.34, w: W - M * 2 - 0.6, h: 0.35, fontSize: 11, fontFace: FONT_LIGHT, color: C.OFF_WHITE });
  });

  goldBotBar(s);
  pageFooter(s, 13, 34);
})();

(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 02  —  APPLY');

  s.addText('誰適合拍・怎麼複製', { x: M, y: 0.85, w: 10, h: 0.8, fontSize: 38, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  sectionDivider(s, M, 1.7, 0.8);

  card(s, M, 2.1, W - M * 2, 1.5);
  s.addText('適合誰', { x: M + 0.3, y: 2.25, w: 4, h: 0.35, fontSize: 11, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  s.addText('生活風格創作者・女性向個人品牌・心靈療癒類・文字工作者', {
    x: M + 0.3, y: 2.6, w: W - M * 2 - 0.6, h: 0.5, fontSize: 16, fontFace: FONT_HEAD, color: C.OFF_WHITE
  });
  s.addText('⚠ 需要極強的文案功力與節奏感，不適合講硬知識或做產品推廣', {
    x: M + 0.3, y: 3.15, w: W - M * 2 - 0.6, h: 0.35, fontSize: 11, fontFace: FONT_LIGHT, color: C.GOLD_DIM, italic: true
  });

  card(s, M, 3.85, W - M * 2, 3.2, { border: C.GOLD });
  s.addText('複製公式', { x: M + 0.3, y: 4, w: 4, h: 0.35, fontSize: 11, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  dimDivider(s, M + 0.3, 4.4, W - M * 2 - 0.6);

  const formula = [
    { n: '①', t: '鎖定一個身分定位（20 歲女生 / 新手媽媽 / 創業者⋯）' },
    { n: '②', t: '寫下社會對這個身分最常說的 15-20 句矛盾話術' },
    { n: '③', t: '用「但⋯不對⋯等等⋯」的口吻串起來，製造混亂感' },
    { n: '④', t: '中段放「Here\'s what you actually need to hear」作為轉場錨點' },
    { n: '⑤', t: '結尾用 3-4 句溫柔、慢節奏的肯定句收尾' },
  ];
  formula.forEach((f, i) => {
    s.addText(f.n, { x: M + 0.3, y: 4.6 + i * 0.42, w: 0.5, h: 0.4, fontSize: 18, fontFace: FONT_EN_HEAD, color: C.GOLD, bold: true });
    s.addText(f.t, { x: M + 0.85, y: 4.62 + i * 0.42, w: W - M * 2 - 1.2, h: 0.4, fontSize: 13, fontFace: FONT_BODY, color: C.WHITE });
  });

  goldBotBar(s);
  pageFooter(s, 14, 34);
})();

// =============================================================
// SLIDE 13-16: SCRIPT 3 — Money Lessons
// =============================================================
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 03 / 05');

  s.addText('SCRIPT 03', { x: M, y: 0.85, w: 6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 8, bold: true });
  s.addText('系列式教學腳本', { x: M, y: 1.25, w: 12, h: 0.8, fontSize: 40, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('SERIES EDUCATION  —  30 LESSONS BY 30', { x: M, y: 2.05, w: 12, h: 0.3, fontSize: 10, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 4 });
  sectionDivider(s, M, 2.45, 0.8);

  card(s, M, 2.8, W - M * 2, 4.2);
  s.addText('完整腳本逐字稿（中文翻譯・約 80 秒）', { x: M + 0.3, y: 2.9, w: 8, h: 0.35, fontSize: 11, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });

  const s3 = [
    { t: '[00-08s]  反直覺 HOOK', bold: true },
    { t: '我這輩子最貴的錯誤，就是花錢買我對金錢的恐懼。Lesson 第 28 課。' },
    { t: '[08-30s]  階級共鳴場景', bold: true },
    { t: '你有沒有過跟家人出去吃飯，看一眼菜單上的飲料，就被「你以為我們家很有錢嗎？」打臉？對，我也是。那就是我的成長背景。我父母從來不跟我談錢，我猜你們有一半也一樣。我是夜市麵攤老闆的女兒，我學到的唯一一課就是——別花錢。' },
    { t: '[30-50s]  後果深化', bold: true },
    { t: '所以我根本不去想錢。結果什麼都超出我的預算，只能苦苦看著別人做「有錢人的事」——去演唱會、吃 30 美金以上的晚餐、去旅行——而我在全美最貴的城市領薪水過活，把剩菜切碎分成好幾餐吃。' },
    { t: '[50-65s]  觀念反轉', bold: true },
    { t: '但逃避金錢並不會救你。它情緒上、財務上都在讓你付代價。像我完全不知道我可以存 401k，所以我根本沒試。我甚至有雇主相對提撥——等於白送的錢。財務健康就是健康，是生活方式，是習慣。跟運動一樣，時間拉長你會越來越健康。' },
    { t: '[65-80s]  價值交付 + 系列鉤子', bold: true },
    { t: '以下是我 20 幾歲建立財務基礎的個人檢查清單，截圖保存——對，我會做完整的錢系列，很快。記住：金錢問題很難，但逃避它更難。這是「30 歲前學會的 30 堂課」，下一課明天，追蹤看更多。' },
  ];

  let yP = 3.3;
  s3.forEach(line => {
    s.addText(line.t, {
      x: M + 0.3, y: yP, w: W - M * 2 - 0.6, h: line.bold ? 0.22 : 0.6,
      fontSize: line.bold ? 9.5 : 9, fontFace: line.bold ? FONT_EN_HEAD : FONT_LIGHT,
      color: line.bold ? C.GOLD_LIGHT : C.OFF_WHITE, bold: line.bold || false,
      charSpacing: line.bold ? 2 : 0, lineSpacingMultiple: 1.25
    });
    yP += line.bold ? 0.25 : 0.45;
  });

  goldBotBar(s);
  pageFooter(s, 15, 34);
})();

(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 03  —  STRUCTURE');

  s.addText('架構拆解', { x: M, y: 0.85, w: 8, h: 0.8, fontSize: 38, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('SERIES HOOK STRUCTURE', { x: M, y: 1.6, w: 8, h: 0.3, fontSize: 10, fontFace: FONT_EN_HEAD, color: C.GOLD_DIM, charSpacing: 6, bold: true });
  sectionDivider(s, M, 1.95, 0.8);

  const acts = [
    { n: '01', t: '反直覺金句', sub: 'Paradox Hook', desc: '用一句「你以為 A，其實 B」吸住注意力，同時定錨系列編號', time: '0-5s' },
    { n: '02', t: '階級共鳴', sub: 'Class Relatability', desc: '放一個任何人都經歷過的貧窮家庭小細節，建立「我懂你」的場景', time: '5-25s' },
    { n: '03', t: '痛苦深化', sub: 'Pain Escalation', desc: '把錯誤觀念造成的代價具體化（吃剩菜、買不起）', time: '25-45s' },
    { n: '04', t: '觀念反轉', sub: 'Reframe', desc: '一句話改寫觀眾的世界觀（「逃避比面對更貴」）', time: '45-60s' },
    { n: '05', t: '清單交付 + 鉤', sub: 'Deliver + Series Hook', desc: '給可立即儲存的清單 → 承諾更多 → 追蹤', time: '60-80s' },
  ];

  acts.forEach((act, i) => {
    const y = 2.35 + i * 0.95;
    card(s, M, y, W - M * 2, 0.85);
    s.addText(act.n, { x: M + 0.3, y: y + 0.2, w: 0.8, h: 0.5, fontSize: 26, fontFace: FONT_EN_HEAD, color: C.GOLD, bold: true });
    s.addText(act.t, { x: M + 1.2, y: y + 0.12, w: 3.5, h: 0.4, fontSize: 18, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
    s.addText(act.sub, { x: M + 1.2, y: y + 0.48, w: 3.5, h: 0.25, fontSize: 9, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 3 });
    s.addText(act.desc, { x: M + 4.9, y: y + 0.22, w: 6.5, h: 0.5, fontSize: 11, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY });
    s.addText(act.time, { x: W - M - 1.2, y: y + 0.22, w: 1, h: 0.4, fontSize: 14, fontFace: FONT_EN_HEAD, color: C.GOLD, align: 'right', bold: true });
  });

  goldBotBar(s);
  pageFooter(s, 16, 34);
})();

(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 03  —  TYPE & EMOTION');

  s.addText('類型 × 情緒設計', { x: M, y: 0.85, w: 8, h: 0.8, fontSize: 38, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  sectionDivider(s, M, 1.7, 0.8);

  const col1 = M;
  const col2 = W / 2 + 0.2;
  const colWidth = (W - M * 2 - 0.4) / 2;

  card(s, col1, 2.1, colWidth, 2.3, { border: C.GOLD });
  s.addText('腳本類型', { x: col1 + 0.3, y: 2.25, w: colWidth - 0.6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  s.addText('系列化知識交付', { x: col1 + 0.3, y: 2.65, w: colWidth - 0.6, h: 0.5, fontSize: 26, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('SERIALIZED EDUCATION', { x: col1 + 0.3, y: 3.2, w: colWidth - 0.6, h: 0.3, fontSize: 10, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 3 });
  dimDivider(s, col1 + 0.3, 3.55, colWidth - 0.6);
  s.addText('把大主題（錢）切成 30 集，每集一個小道理；系列編號製造「不看就錯過」的心理壓力。', {
    x: col1 + 0.3, y: 3.7, w: colWidth - 0.6, h: 0.7, fontSize: 11, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY
  });

  card(s, col2, 2.1, colWidth, 2.3);
  s.addText('情緒曲線', { x: col2 + 0.3, y: 2.25, w: colWidth - 0.6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  s.addText('慚愧 → 共鳴 → 頓悟 → 希望', { x: col2 + 0.3, y: 2.65, w: colWidth - 0.6, h: 0.5, fontSize: 20, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('SHAME → RELATE → REFRAME', { x: col2 + 0.3, y: 3.2, w: colWidth - 0.6, h: 0.3, fontSize: 10, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 3 });
  dimDivider(s, col2 + 0.3, 3.55, colWidth - 0.6);
  s.addText('從「啊我也是這樣長大」到「原來是觀念錯了」→ 情緒被療癒 = 追蹤的動機。', {
    x: col2 + 0.3, y: 3.7, w: colWidth - 0.6, h: 0.7, fontSize: 11, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY
  });

  card(s, M, 4.7, W - M * 2, 2.2);
  s.addText('這支影片為什麼會炸', { x: M + 0.3, y: 4.85, w: 6, h: 0.4, fontSize: 14, fontFace: FONT_HEAD, color: C.GOLD_LIGHT, bold: true });
  dimDivider(s, M + 0.3, 5.3, W - M * 2 - 0.6);
  const effects = [
    '01  「夜市麵攤老闆的女兒」是亞洲/移民族群的共同記憶，情感定位極準',
    '02  系列編號 = 承諾性內容，觀眾追蹤後形成「等下一集」的心理模式',
    '03  結尾給「清單截圖」= 實用價值交付，轉存率高',
    '04  一次建立「專業 + 真誠 + 系列」三個帳號資產',
  ];
  effects.forEach((e, i) => {
    s.addText(e, { x: M + 0.3, y: 5.5 + i * 0.34, w: W - M * 2 - 0.6, h: 0.35, fontSize: 11, fontFace: FONT_LIGHT, color: C.OFF_WHITE });
  });

  goldBotBar(s);
  pageFooter(s, 17, 34);
})();

(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 03  —  APPLY');

  s.addText('誰適合拍・怎麼複製', { x: M, y: 0.85, w: 10, h: 0.8, fontSize: 38, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  sectionDivider(s, M, 1.7, 0.8);

  card(s, M, 2.1, W - M * 2, 1.5);
  s.addText('適合誰', { x: M + 0.3, y: 2.25, w: 4, h: 0.35, fontSize: 11, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  s.addText('教育者・財經/理財/自我成長博主・有專業知識可分類的人', {
    x: M + 0.3, y: 2.6, w: W - M * 2 - 0.6, h: 0.5, fontSize: 16, fontFace: FONT_HEAD, color: C.OFF_WHITE
  });
  s.addText('⚠ 需要承諾真的拍完整個系列，不然會掉信任', {
    x: M + 0.3, y: 3.15, w: W - M * 2 - 0.6, h: 0.35, fontSize: 11, fontFace: FONT_LIGHT, color: C.GOLD_DIM, italic: true
  });

  card(s, M, 3.85, W - M * 2, 3.2, { border: C.GOLD });
  s.addText('複製公式', { x: M + 0.3, y: 4, w: 4, h: 0.35, fontSize: 11, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  dimDivider(s, M + 0.3, 4.4, W - M * 2 - 0.6);

  const formula = [
    { n: '①', t: '選一個你領域的大主題（錢、愛情、創業、設計⋯）' },
    { n: '②', t: '切成 20-30 個子題，命名為「N 歲前學會的 N 堂課」' },
    { n: '③', t: '每集 Hook = 一句「你以為 A，其實 B」的反直覺金句' },
    { n: '④', t: '中段放一個你的真實貧窮/失敗場景（越具體越好）' },
    { n: '⑤', t: '結尾給可截圖的清單 + 預告下一集 + 追蹤 CTA' },
  ];
  formula.forEach((f, i) => {
    s.addText(f.n, { x: M + 0.3, y: 4.6 + i * 0.42, w: 0.5, h: 0.4, fontSize: 18, fontFace: FONT_EN_HEAD, color: C.GOLD, bold: true });
    s.addText(f.t, { x: M + 0.85, y: 4.62 + i * 0.42, w: W - M * 2 - 1.2, h: 0.4, fontSize: 13, fontFace: FONT_BODY, color: C.WHITE });
  });

  goldBotBar(s);
  pageFooter(s, 18, 34);
})();

// =============================================================
// SLIDE 17-20: SCRIPT 4 — Faith / Sin
// =============================================================
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 04 / 05');

  s.addText('SCRIPT 04', { x: M, y: 0.85, w: 6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 8, bold: true });
  s.addText('信仰敘事 × 個人告白', { x: M, y: 1.25, w: 12, h: 0.8, fontSize: 40, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('VULNERABILITY NARRATIVE  —  RAW FAITH EP.06', { x: M, y: 2.05, w: 12, h: 0.3, fontSize: 10, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 4 });
  sectionDivider(s, M, 2.45, 0.8);

  card(s, M, 2.8, W - M * 2, 4.2);
  s.addText('完整腳本逐字稿（中文翻譯・約 60 秒）', { x: M + 0.3, y: 2.9, w: 8, h: 0.35, fontSize: 11, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });

  const s4 = [
    { t: '[00-12s]  脆弱 HOOK', bold: true },
    { t: '一年前，我從頭到尾讀聖經、每晚禱告，因為我墮落得太深，戒不掉我的慾望習慣。但即使我求神原諒我，我還是一次又一次重蹈覆轍——直到我發現：罪不是一個動作。Raw Faith 第六集，開始。' },
    { t: '[12-25s]  系列品牌 + 自嘲', bold: true },
    { t: '所以呢，我這個亞洲小矮子當時沉迷的禁忌活動就是這些。然後有一天我讀到詩篇裡一句很有趣的經文，讓我非常好奇。' },
    { t: '[25-45s]  經文轉折', bold: true },
    { t: '「看哪，我是在罪孽裡生的，在我母親懷胎的時候就有了罪。」什麼？對——我們都是生來就是罪人。驚不驚喜。所以我想：好，如果我們心裡有這麼多慾望，要怎麼擊敗它？我是說，總有辦法的吧？' },
    { t: '[45-55s]  啟示轉場', bold: true },
    { t: '喔。原來祂實際上經歷了這些。對，所有的痛苦。嗯。' },
    { t: '[55-60s]  解脫收尾', bold: true },
    { t: '就這樣，我們得救了。' },
  ];

  let yP = 3.3;
  s4.forEach(line => {
    s.addText(line.t, {
      x: M + 0.3, y: yP, w: W - M * 2 - 0.6, h: line.bold ? 0.22 : 0.5,
      fontSize: line.bold ? 9.5 : 9, fontFace: line.bold ? FONT_EN_HEAD : FONT_LIGHT,
      color: line.bold ? C.GOLD_LIGHT : C.OFF_WHITE, bold: line.bold || false,
      charSpacing: line.bold ? 2 : 0, lineSpacingMultiple: 1.25
    });
    yP += line.bold ? 0.25 : 0.4;
  });

  goldBotBar(s);
  pageFooter(s, 19, 34);
})();

(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 04  —  STRUCTURE');

  s.addText('架構拆解', { x: M, y: 0.85, w: 8, h: 0.8, fontSize: 38, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('CONFESSION & REVELATION ARC', { x: M, y: 1.6, w: 8, h: 0.3, fontSize: 10, fontFace: FONT_EN_HEAD, color: C.GOLD_DIM, charSpacing: 6, bold: true });
  sectionDivider(s, M, 1.95, 0.8);

  const acts = [
    { n: '01', t: '公開脆弱', sub: 'Radical Vulnerability', desc: '開場直接講自己「戒不掉的習慣」，對鏡頭告解般真實', time: '0-10s' },
    { n: '02', t: '系列識別', sub: 'Episode ID', desc: 'Raw Faith 集數 = 建立系列宇宙，觀眾會追劇', time: '10-20s' },
    { n: '03', t: '經文轉折', sub: 'Scripture Twist', desc: '引用一句顛覆認知的經文，讓觀眾停下來思考', time: '20-40s' },
    { n: '04', t: '啟示頓悟', sub: 'Revelation', desc: '用耶穌受苦這件事把所有情緒收斂成一個答案', time: '40-55s' },
    { n: '05', t: '極簡收尾', sub: 'Quiet Resolution', desc: '「就這樣，我們得救了」一句話留白，信任感爆表', time: '55-60s' },
  ];

  acts.forEach((act, i) => {
    const y = 2.35 + i * 0.95;
    card(s, M, y, W - M * 2, 0.85);
    s.addText(act.n, { x: M + 0.3, y: y + 0.2, w: 0.8, h: 0.5, fontSize: 26, fontFace: FONT_EN_HEAD, color: C.GOLD, bold: true });
    s.addText(act.t, { x: M + 1.2, y: y + 0.12, w: 3.5, h: 0.4, fontSize: 18, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
    s.addText(act.sub, { x: M + 1.2, y: y + 0.48, w: 3.5, h: 0.25, fontSize: 9, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 3 });
    s.addText(act.desc, { x: M + 4.9, y: y + 0.22, w: 6.5, h: 0.5, fontSize: 11, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY });
    s.addText(act.time, { x: W - M - 1.2, y: y + 0.22, w: 1, h: 0.4, fontSize: 14, fontFace: FONT_EN_HEAD, color: C.GOLD, align: 'right', bold: true });
  });

  goldBotBar(s);
  pageFooter(s, 20, 34);
})();

(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 04  —  TYPE & EMOTION');

  s.addText('類型 × 情緒設計', { x: M, y: 0.85, w: 8, h: 0.8, fontSize: 38, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  sectionDivider(s, M, 1.7, 0.8);

  const col1 = M;
  const col2 = W / 2 + 0.2;
  const colWidth = (W - M * 2 - 0.4) / 2;

  card(s, col1, 2.1, colWidth, 2.3, { border: C.GOLD });
  s.addText('腳本類型', { x: col1 + 0.3, y: 2.25, w: colWidth - 0.6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  s.addText('告解式深度敘事', { x: col1 + 0.3, y: 2.65, w: colWidth - 0.6, h: 0.5, fontSize: 26, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('CONFESSIONAL NARRATIVE', { x: col1 + 0.3, y: 3.2, w: colWidth - 0.6, h: 0.3, fontSize: 10, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 3 });
  dimDivider(s, col1 + 0.3, 3.55, colWidth - 0.6);
  s.addText('用脆弱換信任，放棄廣度換深度，目標不是大流量而是高黏著社群。', {
    x: col1 + 0.3, y: 3.7, w: colWidth - 0.6, h: 0.7, fontSize: 11, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY
  });

  card(s, col2, 2.1, colWidth, 2.3);
  s.addText('情緒曲線', { x: col2 + 0.3, y: 2.25, w: colWidth - 0.6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  s.addText('掙扎 → 探索 → 啟示 → 救贖', { x: col2 + 0.3, y: 2.65, w: colWidth - 0.6, h: 0.5, fontSize: 20, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('STRUGGLE → REDEMPTION', { x: col2 + 0.3, y: 3.2, w: colWidth - 0.6, h: 0.3, fontSize: 10, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 3 });
  dimDivider(s, col2 + 0.3, 3.55, colWidth - 0.6);
  s.addText('觀眾經歷了一場 60 秒的靈性旅程——從黑暗到光明，收尾的安靜感 = 信任值爆表。', {
    x: col2 + 0.3, y: 3.7, w: colWidth - 0.6, h: 0.7, fontSize: 11, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY
  });

  card(s, M, 4.7, W - M * 2, 2.2);
  s.addText('這支影片為什麼會炸', { x: M + 0.3, y: 4.85, w: 6, h: 0.4, fontSize: 14, fontFace: FONT_HEAD, color: C.GOLD_LIGHT, bold: true });
  dimDivider(s, M + 0.3, 5.3, W - M * 2 - 0.6);
  const effects = [
    '01  敢公開講「戒不掉的慾望」= 90% 的人不敢做的事，差異化極強',
    '02  宗教 + 個人告白是天然的社群黏著劑，粉絲會深度認同',
    '03  結尾不賣、不炫耀、不教——觀眾主動想更了解你',
    '04  犧牲流量換品牌 —— 適合長期經營、不追求爆款指標的人',
  ];
  effects.forEach((e, i) => {
    s.addText(e, { x: M + 0.3, y: 5.5 + i * 0.34, w: W - M * 2 - 0.6, h: 0.35, fontSize: 11, fontFace: FONT_LIGHT, color: C.OFF_WHITE });
  });

  goldBotBar(s);
  pageFooter(s, 21, 34);
})();

(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 04  —  APPLY');

  s.addText('誰適合拍・怎麼複製', { x: M, y: 0.85, w: 10, h: 0.8, fontSize: 38, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  sectionDivider(s, M, 1.7, 0.8);

  card(s, M, 2.1, W - M * 2, 1.5);
  s.addText('適合誰', { x: M + 0.3, y: 2.25, w: 4, h: 0.35, fontSize: 11, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  s.addText('信仰/靈性工作者・心理諮商師・療癒類個人品牌・長期深度經營者', {
    x: M + 0.3, y: 2.6, w: W - M * 2 - 0.6, h: 0.5, fontSize: 16, fontFace: FONT_HEAD, color: C.OFF_WHITE
  });
  s.addText('⚠ 不要用這種腳本做第一支影片 —— 沒信任基礎時脆弱會變成尷尬', {
    x: M + 0.3, y: 3.15, w: W - M * 2 - 0.6, h: 0.35, fontSize: 11, fontFace: FONT_LIGHT, color: C.GOLD_DIM, italic: true
  });

  card(s, M, 3.85, W - M * 2, 3.2, { border: C.GOLD });
  s.addText('複製公式', { x: M + 0.3, y: 4, w: 4, h: 0.35, fontSize: 11, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  dimDivider(s, M + 0.3, 4.4, W - M * 2 - 0.6);

  const formula = [
    { n: '①', t: '挑一個你這輩子最不好意思講的習慣/掙扎/陰影' },
    { n: '②', t: '開頭直接陳述那個習慣，不粉飾、不鋪梗' },
    { n: '③', t: '放一個權威資料（經文、研究、名人名言）翻轉你的認知' },
    { n: '④', t: '講出「我終於明白」的那個頓悟瞬間' },
    { n: '⑤', t: '結尾用一句極簡、平靜的話收尾，不做 CTA' },
  ];
  formula.forEach((f, i) => {
    s.addText(f.n, { x: M + 0.3, y: 4.6 + i * 0.42, w: 0.5, h: 0.4, fontSize: 18, fontFace: FONT_EN_HEAD, color: C.GOLD, bold: true });
    s.addText(f.t, { x: M + 0.85, y: 4.62 + i * 0.42, w: W - M * 2 - 1.2, h: 0.4, fontSize: 13, fontFace: FONT_BODY, color: C.WHITE });
  });

  goldBotBar(s);
  pageFooter(s, 22, 34);
})();

// =============================================================
// SLIDE 21-24: SCRIPT 5 — 5:30 a.m.
// =============================================================
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 05 / 05');

  s.addText('SCRIPT 05', { x: M, y: 0.85, w: 6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 8, bold: true });
  s.addText('詩意獨白腳本', { x: M, y: 1.25, w: 12, h: 0.8, fontSize: 40, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('POETIC MONOLOGUE  —  5:30 A.M.', { x: M, y: 2.05, w: 12, h: 0.3, fontSize: 10, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 4 });
  sectionDivider(s, M, 2.45, 0.8);

  card(s, M, 2.8, W - M * 2, 4.2);
  s.addText('完整腳本逐字稿（中文翻譯・約 55 秒）', { x: M + 0.3, y: 2.9, w: 8, h: 0.35, fontSize: 11, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });

  const s5 = [
    { t: '[00-08s]  詩意定錨', bold: true },
    { t: '清晨 5 點 30 分，是給正在經歷一些破事的人的時間。一個不寬容的小時。' },
    { t: '[08-25s]  群像鋪陳', bold: true },
    { t: '是給長途通勤者跟愛冷水浴的科技男孩的。是給馬拉松跑者跟夢遊者的。是給失眠症患者跟新生兒父母的。是給勞工跟開店的老闆的。' },
    { t: '[25-38s]  反差自我定位', bold: true },
    { t: '我都不是這些人。我的截止期限是我自己訂的，我也沒有特別迷戀「人生優化」這套。其他時間也都還好，各自有光、聲、氣味的變化。' },
    { t: '[38-55s]  哲學收斂', bold: true },
    { t: '但我發現 5 點 30 分是最好的時間。因為那是世界終於安靜下來的時候，給你剛好夠用的光，讓你找到你在找的東西。' },
  ];

  let yP = 3.3;
  s5.forEach(line => {
    s.addText(line.t, {
      x: M + 0.3, y: yP, w: W - M * 2 - 0.6, h: line.bold ? 0.22 : 0.5,
      fontSize: line.bold ? 10 : 10, fontFace: line.bold ? FONT_EN_HEAD : FONT_LIGHT,
      color: line.bold ? C.GOLD_LIGHT : C.OFF_WHITE, bold: line.bold || false,
      charSpacing: line.bold ? 2 : 0, lineSpacingMultiple: 1.35
    });
    yP += line.bold ? 0.3 : 0.55;
  });

  goldBotBar(s);
  pageFooter(s, 23, 34);
})();

(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 05  —  STRUCTURE');

  s.addText('架構拆解', { x: M, y: 0.85, w: 8, h: 0.8, fontSize: 38, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('POETIC ARC STRUCTURE', { x: M, y: 1.6, w: 8, h: 0.3, fontSize: 10, fontFace: FONT_EN_HEAD, color: C.GOLD_DIM, charSpacing: 6, bold: true });
  sectionDivider(s, M, 1.95, 0.8);

  const acts = [
    { n: '01', t: '時間定錨', sub: 'Time Anchor', desc: '用一個具體時刻當記憶錨點，觀眾會把這時間記成「你的」', time: '0-5s' },
    { n: '02', t: '原型群像', sub: 'Archetype List', desc: '列出一系列角色，每個角色都是一幅畫，建立世界觀', time: '5-25s' },
    { n: '03', t: '反差定位', sub: 'Contrast Self-Position', desc: '「我不是這些人」—— 用反差建立獨特身份', time: '25-35s' },
    { n: '04', t: '哲學收斂', sub: 'Philosophical Landing', desc: '把畫面收斂到一個安靜、有啟發的句子', time: '35-55s' },
  ];

  acts.forEach((act, i) => {
    const y = 2.45 + i * 1.1;
    card(s, M, y, W - M * 2, 1);
    s.addText(act.n, { x: M + 0.3, y: y + 0.25, w: 0.8, h: 0.5, fontSize: 30, fontFace: FONT_EN_HEAD, color: C.GOLD, bold: true });
    s.addText(act.t, { x: M + 1.3, y: y + 0.18, w: 3.5, h: 0.4, fontSize: 20, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
    s.addText(act.sub, { x: M + 1.3, y: y + 0.55, w: 3.5, h: 0.3, fontSize: 10, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 3 });
    s.addText(act.desc, { x: M + 5, y: y + 0.28, w: 6.3, h: 0.6, fontSize: 12, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY });
    s.addText(act.time, { x: W - M - 1.2, y: y + 0.28, w: 1, h: 0.4, fontSize: 14, fontFace: FONT_EN_HEAD, color: C.GOLD, align: 'right', bold: true });
  });

  card(s, M, 6.9, W - M * 2, 0.4, { border: C.GOLD });
  s.addText('沒有 Hook、沒有 CTA、沒有資訊——這是一種「氛圍即品牌」的高階敘事', {
    x: M + 0.3, y: 6.97, w: W - M * 2 - 0.6, h: 0.3, fontSize: 12, fontFace: FONT_BODY, color: C.GOLD_LIGHT, italic: true, align: 'center'
  });

  goldBotBar(s);
  pageFooter(s, 24, 34);
})();

(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 05  —  TYPE & EMOTION');

  s.addText('類型 × 情緒設計', { x: M, y: 0.85, w: 8, h: 0.8, fontSize: 38, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  sectionDivider(s, M, 1.7, 0.8);

  const col1 = M;
  const col2 = W / 2 + 0.2;
  const colWidth = (W - M * 2 - 0.4) / 2;

  card(s, col1, 2.1, colWidth, 2.3, { border: C.GOLD });
  s.addText('腳本類型', { x: col1 + 0.3, y: 2.25, w: colWidth - 0.6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  s.addText('氛圍即品牌', { x: col1 + 0.3, y: 2.65, w: colWidth - 0.6, h: 0.5, fontSize: 26, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('VIBE-AS-BRAND', { x: col1 + 0.3, y: 3.2, w: colWidth - 0.6, h: 0.3, fontSize: 10, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 3 });
  dimDivider(s, col1 + 0.3, 3.55, colWidth - 0.6);
  s.addText('不賣知識、不說服、不帶貨——只給氛圍。這種腳本是品牌資產的最高形式。', {
    x: col1 + 0.3, y: 3.7, w: colWidth - 0.6, h: 0.7, fontSize: 11, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY
  });

  card(s, col2, 2.1, colWidth, 2.3);
  s.addText('情緒曲線', { x: col2 + 0.3, y: 2.25, w: colWidth - 0.6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  s.addText('孤獨 → 寧靜 → 歸屬', { x: col2 + 0.3, y: 2.65, w: colWidth - 0.6, h: 0.5, fontSize: 22, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('ISOLATION → BELONGING', { x: col2 + 0.3, y: 3.2, w: colWidth - 0.6, h: 0.3, fontSize: 10, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 3 });
  dimDivider(s, col2 + 0.3, 3.55, colWidth - 0.6);
  s.addText('觀眾透過「我也曾這樣孤單」的共鳴，對你產生一種默契般的歸屬感。', {
    x: col2 + 0.3, y: 3.7, w: colWidth - 0.6, h: 0.7, fontSize: 11, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY
  });

  card(s, M, 4.7, W - M * 2, 2.2);
  s.addText('這支影片為什麼會炸', { x: M + 0.3, y: 4.85, w: 6, h: 0.4, fontSize: 14, fontFace: FONT_HEAD, color: C.GOLD_LIGHT, bold: true });
  dimDivider(s, M + 0.3, 5.3, W - M * 2 - 0.6);
  const effects = [
    '01  在所有人都在吼叫的資訊流裡，安靜反而是最大的差異化',
    '02  沒有 CTA = 品牌級內容，觀眾會儲存並反覆回放',
    '03  用一個時間點（5:30 am）當記憶點，品牌符號化',
    '04  適合經營「高質感個人品牌」，是作家/藝術家/設計師的標配腳本',
  ];
  effects.forEach((e, i) => {
    s.addText(e, { x: M + 0.3, y: 5.5 + i * 0.34, w: W - M * 2 - 0.6, h: 0.35, fontSize: 11, fontFace: FONT_LIGHT, color: C.OFF_WHITE });
  });

  goldBotBar(s);
  pageFooter(s, 25, 34);
})();

(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT 05  —  APPLY');

  s.addText('誰適合拍・怎麼複製', { x: M, y: 0.85, w: 10, h: 0.8, fontSize: 38, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  sectionDivider(s, M, 1.7, 0.8);

  card(s, M, 2.1, W - M * 2, 1.5);
  s.addText('適合誰', { x: M + 0.3, y: 2.25, w: 4, h: 0.35, fontSize: 11, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  s.addText('作家・攝影師・設計師・咖啡廳老闆・高質感生活風格品牌', {
    x: M + 0.3, y: 2.6, w: W - M * 2 - 0.6, h: 0.5, fontSize: 16, fontFace: FONT_HEAD, color: C.OFF_WHITE
  });
  s.addText('⚠ 要搭配極高質感的視覺（畫面、字體、聲音），不然會變文青廢話', {
    x: M + 0.3, y: 3.15, w: W - M * 2 - 0.6, h: 0.35, fontSize: 11, fontFace: FONT_LIGHT, color: C.GOLD_DIM, italic: true
  });

  card(s, M, 3.85, W - M * 2, 3.2, { border: C.GOLD });
  s.addText('複製公式', { x: M + 0.3, y: 4, w: 4, h: 0.35, fontSize: 11, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 4, bold: true });
  dimDivider(s, M + 0.3, 4.4, W - M * 2 - 0.6);

  const formula = [
    { n: '①', t: '選一個具體的時刻或場景（黃昏的地鐵、深夜的便利店⋯）' },
    { n: '②', t: '用一句詩意的句子定錨它「XX 是給 XX 的時間」' },
    { n: '③', t: '列出 5-8 種會出現在這個場景的人物原型' },
    { n: '④', t: '宣告「我不是這些人」，建立反差定位' },
    { n: '⑤', t: '用一句哲學金句收尾，留白，不做 CTA' },
  ];
  formula.forEach((f, i) => {
    s.addText(f.n, { x: M + 0.3, y: 4.6 + i * 0.42, w: 0.5, h: 0.4, fontSize: 18, fontFace: FONT_EN_HEAD, color: C.GOLD, bold: true });
    s.addText(f.t, { x: M + 0.85, y: 4.62 + i * 0.42, w: W - M * 2 - 1.2, h: 0.4, fontSize: 13, fontFace: FONT_BODY, color: C.WHITE });
  });

  goldBotBar(s);
  pageFooter(s, 26, 34);
})();

// =============================================================
// SLIDE 25: 五種腳本總結比較
// =============================================================
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SUMMARY');

  s.addText('PART TWO', { x: M, y: 0.85, w: 6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 8, bold: true });
  s.addText('五種腳本總覽', { x: M, y: 1.25, w: 12, h: 0.8, fontSize: 40, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  sectionDivider(s, M, 2.05, 0.8);

  // Table header
  const headerY = 2.5;
  const colSpecs = [
    { x: M, w: 1.2, label: '#' },
    { x: M + 1.2, w: 2.8, label: '腳本類型' },
    { x: M + 4.0, w: 2.5, label: '情緒曲線' },
    { x: M + 6.5, w: 2.8, label: '最適合誰' },
    { x: M + 9.3, w: W - M * 2 - 9.3, label: '主要價值' },
  ];

  slide_header: {
    card(s, M, headerY, W - M * 2, 0.5, { fill: '222222' });
    colSpecs.forEach(col => {
      s.addText(col.label, {
        x: col.x + 0.1, y: headerY + 0.08, w: col.w - 0.1, h: 0.4,
        fontSize: 11, fontFace: FONT_EN_HEAD, color: C.GOLD, bold: true, charSpacing: 3
      });
    });
  }

  const rows = [
    { n: '01', t: '反轉式宣言', e: '恐懼→頓悟→共鳴', w: '創業者/教育者', v: '建立反叛者品牌' },
    { n: '02', t: '訊息轟炸反轉', e: '壓迫→窒息→釋放', w: '生活風格/女性向', v: '觀眾情緒療癒' },
    { n: '03', t: '系列教學', e: '慚愧→共鳴→頓悟', w: '財經/成長/教育', v: '持續追蹤 + 專業權威' },
    { n: '04', t: '告解式敘事', e: '掙扎→啟示→救贖', w: '信仰/心靈深度經營', v: '極高信任社群' },
    { n: '05', t: '詩意獨白', e: '孤獨→寧靜→歸屬', w: '作家/藝術家/設計', v: '氛圍即品牌資產' },
  ];

  rows.forEach((r, i) => {
    const y = headerY + 0.55 + i * 0.7;
    card(s, M, y, W - M * 2, 0.65);
    s.addText(r.n, { x: colSpecs[0].x + 0.1, y: y + 0.15, w: colSpecs[0].w, h: 0.4, fontSize: 18, fontFace: FONT_EN_HEAD, color: C.GOLD, bold: true });
    s.addText(r.t, { x: colSpecs[1].x + 0.1, y: y + 0.18, w: colSpecs[1].w, h: 0.4, fontSize: 14, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
    s.addText(r.e, { x: colSpecs[2].x + 0.1, y: y + 0.2, w: colSpecs[2].w, h: 0.4, fontSize: 11, fontFace: FONT_LIGHT, color: C.OFF_WHITE });
    s.addText(r.w, { x: colSpecs[3].x + 0.1, y: y + 0.2, w: colSpecs[3].w, h: 0.4, fontSize: 11, fontFace: FONT_LIGHT, color: C.OFF_WHITE });
    s.addText(r.v, { x: colSpecs[4].x + 0.1, y: y + 0.2, w: colSpecs[4].w, h: 0.4, fontSize: 11, fontFace: FONT_LIGHT, color: C.GOLD_LIGHT });
  });

  goldBotBar(s);
  pageFooter(s, 27, 34);
})();

// =============================================================
// SLIDE 26: 敘事腳本第一層邏輯
// =============================================================
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'CORE LOGIC');

  s.addText('THE FIRST LAYER', { x: M, y: 0.85, w: 6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 8, bold: true });
  s.addText('所有好腳本的第一層邏輯', { x: M, y: 1.25, w: 12, h: 0.8, fontSize: 36, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  sectionDivider(s, M, 2.1, 0.8);

  s.addText('不管類型差多少，爆款腳本都在做同一件事：', {
    x: M, y: 2.5, w: W - M * 2, h: 0.4, fontSize: 13, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY
  });

  // Core formula
  card(s, M, 3.0, W - M * 2, 1.4, { border: C.GOLD });
  s.addText('把觀眾「原本相信的東西」，用故事翻轉成「他從沒想過的東西」。', {
    x: M + 0.3, y: 3.3, w: W - M * 2 - 0.6, h: 0.8, fontSize: 24, fontFace: FONT_HEAD, color: C.GOLD_LIGHT, align: 'center', bold: true
  });

  // 3-step breakdown
  const steps = [
    { n: '01', t: 'BELIEF', c: '觀眾走進來的時候相信什麼', ex: '「創業很難、沒學歷沒未來、錢要省」' },
    { n: '02', t: 'BREAK', c: '你用什麼故事/經文/數據打破它', ex: '倖存者偏差、矛盾建議、經文、生活片段' },
    { n: '03', t: 'BELIEVE', c: '你希望他走出去時相信什麼', ex: '「我有無限可能」「我被允許改變」' },
  ];

  steps.forEach((step, i) => {
    const stepW = (W - M * 2 - 0.4) / 3;
    const x = M + i * (stepW + 0.2);
    card(s, x, 4.7, stepW, 2.3);
    s.addText(step.n, { x: x + 0.3, y: 4.85, w: 1, h: 0.4, fontSize: 28, fontFace: FONT_EN_HEAD, color: C.GOLD, bold: true });
    s.addText(step.t, { x: x + 0.3, y: 5.25, w: stepW - 0.6, h: 0.5, fontSize: 28, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
    dimDivider(s, x + 0.3, 5.8, stepW - 0.6);
    s.addText(step.c, { x: x + 0.3, y: 5.95, w: stepW - 0.6, h: 0.4, fontSize: 11, fontFace: FONT_BODY, color: C.OFF_WHITE });
    s.addText('例：' + step.ex, { x: x + 0.3, y: 6.4, w: stepW - 0.6, h: 0.5, fontSize: 9, fontFace: FONT_LIGHT, color: C.GOLD_DIM, italic: true });
  });

  goldBotBar(s);
  pageFooter(s, 28, 34);
})();

// =============================================================
// SLIDE 27: 可複製模板 (實操)
// =============================================================
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'TEMPLATE');

  s.addText('PART THREE', { x: M, y: 0.85, w: 6, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 8, bold: true });
  s.addText('可複製模板・實操版', { x: M, y: 1.25, w: 12, h: 0.8, fontSize: 36, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('直接填空、今晚就能寫出你的第一支腳本', { x: M, y: 2.05, w: 12, h: 0.3, fontSize: 11, fontFace: FONT_LIGHT, color: C.GOLD_DIM });
  sectionDivider(s, M, 2.4, 0.8);

  // Template card
  card(s, M, 2.7, W - M * 2, 4.4);

  const lines = [
    { label: '[HOOK  0-8s]', content: '「______________________________________________」（三句你領域的打擊話術 / 社會普遍相信的誤區）', ch: C.GOLD },
    { label: '[IDENTITY  8-20s]', content: '我是 ____________，____ 歲，做了 ____________。我不是天才/大神，我只是 ____________。', ch: C.GOLD },
    { label: '[FRAMEWORK  20-45s]', content: '你一定聽過一個概念叫做 ____________。它的故事是 ____________。但有一件事被大家忽略了——____________。', ch: C.GOLD },
    { label: '[PROOF  45-75s]', content: '我自己就是這個翻轉的例子。這個月我做了 ____________，但同時我也經歷 ____________。這就是我想告訴你的——____________。', ch: C.GOLD },
    { label: '[CTA  75-90s]', content: '如果你正在 ____________，拜託你別停。去嘗試那些你還沒試過的事。追蹤我，我陪你一起走。', ch: C.GOLD },
  ];

  lines.forEach((line, i) => {
    const y = 2.95 + i * 0.82;
    s.addText(line.label, { x: M + 0.3, y: y, w: 2.5, h: 0.3, fontSize: 10, fontFace: FONT_EN_HEAD, color: line.ch, charSpacing: 2, bold: true });
    s.addText(line.content, { x: M + 0.3, y: y + 0.3, w: W - M * 2 - 0.6, h: 0.5, fontSize: 11, fontFace: FONT_BODY, color: C.OFF_WHITE });
  });

  card(s, M, 7.2, W - M * 2, 0.2, { border: C.GOLD, fill: C.BG_ALT });
  // Bottom note
  s.addText('💡 這是 Script 01 的模板。其他四種腳本的模板請用相同邏輯改寫：找出 [BELIEF] [BREAK] [BELIEVE] 三層對應。', {
    x: M, y: 7.15, w: W - M * 2, h: 0.3, fontSize: 10, fontFace: FONT_LIGHT, color: C.GOLD_DIM, align: 'center', italic: true
  });

  goldBotBar(s);
  pageFooter(s, 29, 34);
})();

// =============================================================
// SLIDE 28: Q&A DIVIDER
// =============================================================
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  goldBotBar(s);

  s.addText('PART FOUR / Q&A', {
    x: 0, y: 2.5, w: W, h: 0.4, fontSize: 14, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 12, align: 'center', bold: true
  });
  s.addText('敘事 × 信任 × 個人品牌', {
    x: 0, y: 3.0, w: W, h: 1.2, fontSize: 62, fontFace: FONT_HEAD, color: C.WHITE, align: 'center', bold: true
  });
  s.addText('敘事內容如何轉化成信任值，再轉化成個人品牌資產', {
    x: 0, y: 4.7, w: W, h: 0.5, fontSize: 15, fontFace: FONT_LIGHT, color: C.GRAY, align: 'center'
  });
  sectionDivider(s, W / 2 - 0.6, 5.4, 1.2);
})();

// =============================================================
// SLIDE 29: 信任值建立流程
// =============================================================
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'TRUST FLOW');

  s.addText('信任值建立流程', { x: M, y: 0.85, w: 10, h: 0.8, fontSize: 38, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('HOW NARRATIVE BECOMES TRUST', { x: M, y: 1.65, w: 8, h: 0.3, fontSize: 10, fontFace: FONT_EN_HEAD, color: C.GOLD_DIM, charSpacing: 6, bold: true });
  sectionDivider(s, M, 1.95, 0.8);

  s.addText('信任值不是一個結果，是一個流程——你一定要知道自己要走到哪裡。', {
    x: M, y: 2.3, w: W - M * 2, h: 0.4, fontSize: 13, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY
  });

  const stages = [
    { n: '01', t: '認知', sub: 'AWARENESS', desc: '觀眾第一次刷到你，記住你的臉 / 名字 / 定位', metric: '觸及、完播率' },
    { n: '02', t: '共鳴', sub: 'RESONANCE', desc: '他開始覺得「這個人懂我」，願意留言互動', metric: '留言、分享' },
    { n: '03', t: '追蹤', sub: 'FOLLOW', desc: '從陌生人變成「默默關注你」的存在', metric: '粉絲數、存檔' },
    { n: '04', t: '信任', sub: 'TRUST', desc: '他相信你說的話，願意聽你的建議', metric: 'DM 數、社群提問' },
    { n: '05', t: '付費', sub: 'CONVERSION', desc: '從追蹤者變成顧客，從顧客變成鐵粉', metric: '轉換率、LTV' },
  ];

  stages.forEach((stage, i) => {
    const y = 2.9 + i * 0.82;
    card(s, M, y, W - M * 2, 0.72);
    s.addText(stage.n, { x: M + 0.3, y: y + 0.15, w: 0.8, h: 0.4, fontSize: 24, fontFace: FONT_EN_HEAD, color: C.GOLD, bold: true });
    s.addText(stage.t, { x: M + 1.2, y: y + 0.08, w: 2, h: 0.35, fontSize: 18, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
    s.addText(stage.sub, { x: M + 1.2, y: y + 0.42, w: 2, h: 0.25, fontSize: 9, fontFace: FONT_EN, color: C.GOLD_DIM, charSpacing: 3 });
    s.addText(stage.desc, { x: M + 3.4, y: y + 0.18, w: 5, h: 0.4, fontSize: 11, fontFace: FONT_LIGHT, color: C.OFF_WHITE });
    s.addText('指標：' + stage.metric, { x: W - M - 3, y: y + 0.18, w: 2.7, h: 0.4, fontSize: 10, fontFace: FONT_LIGHT, color: C.GOLD_LIGHT, align: 'right' });
  });

  goldBotBar(s);
  pageFooter(s, 31, 34);
})();

// =============================================================
// SLIDE 30: 哪種腳本對應哪個階段
// =============================================================
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'SCRIPT × TRUST STAGE');

  s.addText('腳本類型 × 信任階段對照', { x: M, y: 0.85, w: 12, h: 0.8, fontSize: 34, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  s.addText('WHICH SCRIPT SERVES WHICH STAGE', { x: M, y: 1.65, w: 10, h: 0.3, fontSize: 10, fontFace: FONT_EN_HEAD, color: C.GOLD_DIM, charSpacing: 6, bold: true });
  sectionDivider(s, M, 1.95, 0.8);

  s.addText('知道你現在在哪個階段，才知道該拍哪種腳本。', {
    x: M, y: 2.3, w: W - M * 2, h: 0.4, fontSize: 13, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY
  });

  const mapping = [
    { stage: '認知 AWARENESS', script: 'Script 02 訊息轟炸反轉  /  Script 03 系列教學', why: '高密度資訊 → 高完播 → 演算法愛' },
    { stage: '共鳴 RESONANCE', script: 'Script 01 反轉式宣言  /  Script 03 系列教學', why: '講觀眾的痛點 + 翻轉式觀點，最能激發留言' },
    { stage: '追蹤 FOLLOW', script: 'Script 03 系列教學', why: '系列編號製造「不看就錯過」的承諾' },
    { stage: '信任 TRUST', script: 'Script 04 告解式敘事  /  Script 05 詩意獨白', why: '脆弱與氛圍 = 最深的信任貨幣' },
    { stage: '付費 CONVERSION', script: 'Script 01 反轉式宣言  +  個人戰績', why: '清晰的價值觀 + 實證成果 = 成交' },
  ];

  mapping.forEach((m, i) => {
    const y = 2.9 + i * 0.82;
    card(s, M, y, W - M * 2, 0.72);
    s.addText(m.stage, { x: M + 0.3, y: y + 0.1, w: 3, h: 0.4, fontSize: 14, fontFace: FONT_HEAD, color: C.GOLD, bold: true });
    s.addText(m.script, { x: M + 3.5, y: y + 0.1, w: 4.8, h: 0.4, fontSize: 12, fontFace: FONT_BODY, color: C.WHITE, bold: true });
    s.addText(m.why, { x: M + 3.5, y: y + 0.4, w: 4.8, h: 0.3, fontSize: 10, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY });
    s.addText('→', { x: W - M - 4.2, y: y + 0.15, w: 0.4, h: 0.4, fontSize: 18, fontFace: FONT_EN, color: C.GOLD_DIM, align: 'center' });
    s.addText(m.why.split('=')[1] ? '關鍵：' + m.why.split('=')[1].trim() : '', { x: W - M - 3.6, y: y + 0.2, w: 3.4, h: 0.4, fontSize: 10, fontFace: FONT_LIGHT, color: C.GOLD_LIGHT, align: 'right', italic: true });
  });

  goldBotBar(s);
  pageFooter(s, 32, 34);
})();

// =============================================================
// SLIDE 31: 長期個人品牌經營目標拆解
// =============================================================
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  pageHeader(s, 'LONG-TERM STRATEGY');

  s.addText('長期個人品牌 = 目標 × 敘事 × 複利', { x: M, y: 0.85, w: 12, h: 0.8, fontSize: 32, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
  sectionDivider(s, M, 1.7, 0.8);

  s.addText('你要先確認自己的「長期經營目標」，敘事才有方向。三個必須先回答的問題：', {
    x: M, y: 2.05, w: W - M * 2, h: 0.4, fontSize: 13, fontFace: FONT_LIGHT, color: C.LIGHT_GRAY
  });

  const questions = [
    { n: '01', q: '你希望三年後，別人提到你的時候說你是誰？', hint: '（例：亞洲最會拆解腳本的創業者 / 30 歲前教完 1000 人寫作）' },
    { n: '02', q: '你的品牌資產要長什麼樣子？', hint: '（社群粉絲 / Email List / 課程學員 / 實體社群 / 有形商品）' },
    { n: '03', q: '你希望用什麼變現路徑？', hint: '（內容 → 服務 / 內容 → 商品 / 內容 → SaaS / 內容 → 實體體驗）' },
  ];

  questions.forEach((q, i) => {
    const y = 2.8 + i * 1.3;
    card(s, M, y, W - M * 2, 1.15, { border: C.GOLD });
    s.addText(q.n, { x: M + 0.3, y: y + 0.2, w: 0.8, h: 0.4, fontSize: 26, fontFace: FONT_EN_HEAD, color: C.GOLD, bold: true });
    s.addText(q.q, { x: M + 1.2, y: y + 0.15, w: W - M * 2 - 1.5, h: 0.5, fontSize: 16, fontFace: FONT_HEAD, color: C.WHITE, bold: true });
    s.addText(q.hint, { x: M + 1.2, y: y + 0.65, w: W - M * 2 - 1.5, h: 0.4, fontSize: 11, fontFace: FONT_LIGHT, color: C.GOLD_DIM, italic: true });
  });

  // Bottom punchline
  card(s, M, 6.9, W - M * 2, 0.45, { fill: C.BG_ALT, border: C.GOLD });
  s.addText('沒有長期目標的敘事，只是每天發噪音。有目標的敘事，每一支都在幫你蓋房子。', {
    x: M + 0.3, y: 6.98, w: W - M * 2 - 0.6, h: 0.35, fontSize: 13, fontFace: FONT_BODY, color: C.GOLD_LIGHT, align: 'center', italic: true
  });

  goldBotBar(s);
  pageFooter(s, 33, 34);
})();

// =============================================================
// SLIDE 32: CLOSING
// =============================================================
(() => {
  const s = pres.addSlide();
  bgBase(s);
  goldTopBar(s);
  goldBotBar(s);

  s.addText('THE END.', {
    x: 0, y: 2.4, w: W, h: 0.5, fontSize: 14, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 12, align: 'center', bold: true
  });

  s.addText('你不是沒有故事', {
    x: 0, y: 3.0, w: W, h: 1.1, fontSize: 64, fontFace: FONT_HEAD, color: C.WHITE, align: 'center', bold: true
  });
  s.addText('你只是還沒學會怎麼說', {
    x: 0, y: 4.2, w: W, h: 1.1, fontSize: 64, fontFace: FONT_HEAD, color: C.GOLD_LIGHT, align: 'center', bold: true
  });

  sectionDivider(s, W / 2 - 0.8, 5.6, 1.6);

  s.addText('ELVIS LIN  —  @elvisthecreative', {
    x: 0, y: 5.9, w: W, h: 0.4, fontSize: 12, fontFace: FONT_EN_HEAD, color: C.GOLD, charSpacing: 6, align: 'center', bold: true
  });
  s.addText('腳本敘事拆解大師課  /  EP.01', {
    x: 0, y: 6.25, w: W, h: 0.3, fontSize: 10, fontFace: FONT_EN, color: C.DIM, align: 'center', charSpacing: 4
  });
})();

// ======================================
// SAVE
// ======================================
const outputPath = '/Users/linziwai/Downloads/腳本敘事拆解大師課_DigitalVikings.pptx';
pres.writeFile({ fileName: outputPath })
  .then(() => console.log('✅ PPTX generated: ' + outputPath))
  .catch(err => console.error('❌ Error:', err));
