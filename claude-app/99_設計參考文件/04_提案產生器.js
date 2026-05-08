const PDFDocument = require('/Users/linziwai/node_modules/pdfkit');
const fs = require('fs');

// Fonts
const FONT_BOLD = '/Users/linziwai/Library/Fonts/SweiFanSansCJKtc-Bold.ttf';
const FONT_MEDIUM = '/Users/linziwai/Library/Fonts/SweiFanSansCJKtc-Medium.ttf';
const FONT_REGULAR = '/Users/linziwai/Library/Fonts/SweiFanSansCJKtc-Regular.ttf';
const FONT_LIGHT = '/Users/linziwai/Library/Fonts/SweiFanSansCJKtc-DemiLight.ttf';
const FONT_BLACK = '/Users/linziwai/Library/Fonts/SweiFanSansCJKtc-Black.ttf';

// Colors
const BG = '#0D0D0D';
const CARD_BG = '#1A1A1A';
const CARD_BORDER = '#2A2A2A';
const GOLD = '#C8A96E';
const GOLD_LIGHT = '#E8D5A8';
const WHITE = '#FFFFFF';
const GRAY = '#999999';
const LIGHT_GRAY = '#CCCCCC';
const DIM = '#666666';
const ACCENT_GREEN = '#4CAF50';

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 50, bottom: 50, left: 50, right: 50 },
  bufferPages: true
});

const outputPath = '/Users/linziwai/Downloads/Days_In_Living_日厝_整合行銷方案.pdf';
doc.pipe(fs.createWriteStream(outputPath));

const W = 595.28;
const H = 841.89;
const M = 50;
const CW = W - M * 2; // content width

// Helper functions
function drawBg() {
  doc.rect(0, 0, W, H).fill(BG);
}

function drawCard(x, y, w, h, opts = {}) {
  const radius = opts.radius || 8;
  const fill = opts.fill || CARD_BG;
  const border = opts.border || CARD_BORDER;
  doc.roundedRect(x, y, w, h, radius).fill(fill);
  doc.roundedRect(x, y, w, h, radius).lineWidth(0.5).stroke(border);
}

function drawGoldLine(x, y, w) {
  doc.moveTo(x, y).lineTo(x + w, y).lineWidth(1).stroke(GOLD);
}

function drawDimLine(x, y, w) {
  doc.moveTo(x, y).lineTo(x + w, y).lineWidth(0.5).stroke(CARD_BORDER);
}

function numberFormat(n) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function drawTableRow(y, cols, values, opts = {}) {
  const font = opts.font || FONT_REGULAR;
  const size = opts.size || 9;
  const color = opts.color || LIGHT_GRAY;
  const boldCol = opts.boldCol; // index of column to bold

  let x = M + 15;
  cols.forEach((colW, i) => {
    const f = (boldCol === i) ? FONT_BOLD : font;
    const c = (boldCol === i) ? WHITE : color;
    const align = opts.aligns ? opts.aligns[i] : 'left';
    doc.font(f).fontSize(size).fillColor(c);
    if (align === 'right') {
      doc.text(values[i], x, y, { width: colW - 10, align: 'right' });
    } else {
      doc.text(values[i], x, y, { width: colW, align: 'left' });
    }
    x += colW;
  });
}

// ==========================================
// PAGE 1: COVER
// ==========================================
drawBg();

// Subtle top gold accent line
doc.rect(0, 0, W, 3).fill(GOLD);

// Company identifier top-right
doc.font(FONT_MEDIUM).fontSize(8).fillColor(DIM);
doc.text('ELVIS THE CREATIVE', M, 35, { width: CW, align: 'right' });

// Center content
let cy = 260;

// "整合行銷方案" label
doc.font(FONT_REGULAR).fontSize(10).fillColor(GOLD);
doc.text('INTEGRATED MARKETING PROPOSAL', 0, cy, { width: W, align: 'center', characterSpacing: 4 });
cy += 35;

// Main title
doc.font(FONT_BLACK).fontSize(32).fillColor(WHITE);
doc.text('整合行銷方案', 0, cy, { width: W, align: 'center' });
cy += 55;

// Gold divider
drawGoldLine(W / 2 - 40, cy, 80);
cy += 25;

// Client name
doc.font(FONT_BOLD).fontSize(16).fillColor(GOLD_LIGHT);
doc.text('Days In Living 日厝', 0, cy, { width: W, align: 'center' });
cy += 40;

// Subtitle
doc.font(FONT_LIGHT).fontSize(10).fillColor(GRAY);
doc.text('AI 驅動 × 品牌深耕 × 全渠道佈局', 0, cy, { width: W, align: 'center' });
cy += 18;
doc.text('三個月策略執行方案', 0, cy, { width: W, align: 'center' });

// Bottom info
doc.font(FONT_REGULAR).fontSize(8).fillColor(DIM);
doc.text('提案日期：2026 年 4 月', M, H - 100, { width: CW, align: 'center' });
doc.font(FONT_REGULAR).fontSize(8).fillColor(DIM);
doc.text('提案單位：Elvis The Creative', M, H - 85, { width: CW, align: 'center' });

// Bottom gold line
doc.rect(0, H - 3, W, 3).fill(GOLD);

// ==========================================
// PAGE 2: SERVICE OVERVIEW
// ==========================================
doc.addPage();
drawBg();

// Header
doc.font(FONT_REGULAR).fontSize(8).fillColor(DIM);
doc.text('Days In Living 日厝 — 整合行銷方案', M, 30, { width: CW, align: 'right' });

let py = 60;

doc.font(FONT_BOLD).fontSize(18).fillColor(WHITE);
doc.text('服務總覽', M, py);
py += 30;
drawGoldLine(M, py, 60);
py += 20;

doc.font(FONT_LIGHT).fontSize(9).fillColor(GRAY);
doc.text('以下四大服務模組可獨立選購或組合搭配，三個月為建議合作週期，按月計費。', M, py, { width: CW, lineGap: 4 });
py += 40;

// Service cards
const services = [
  { num: '01', title: 'AI 海巡服務', sub: 'AI Social Patrol', desc: '10 組專屬帳號全天候巡邏目標社群，以精準 AI 留言互動為品牌建立存在感，按留言數計價。' },
  { num: '02', title: 'AI 口碑行銷', sub: 'AI Word-of-Mouth', desc: '真人帳號發佈高品質口碑文，圖文不重複、網友語氣撰寫，打造自然擴散的品牌聲量。' },
  { num: '03', title: '網站重置 + SEO', sub: 'Website Rebuild & SEO', desc: '從文案、視覺、結構到搜尋優化，三階方案任選，讓品牌官網成為流量入口。' },
  { num: '04', title: '影子軍團代培訓', sub: 'Shadow Army Creators', desc: '5 位 UGC 創作者量身代操，每月穩定產出真人感短影音內容，精準佈局品牌觸及。' },
];

services.forEach((s) => {
  drawCard(M, py, CW, 72);

  // Number
  doc.font(FONT_BLACK).fontSize(28).fillColor(GOLD).opacity(0.3);
  doc.text(s.num, M + 15, py + 12);
  doc.opacity(1);

  // Title
  doc.font(FONT_BOLD).fontSize(13).fillColor(WHITE);
  doc.text(s.title, M + 70, py + 12);

  // Subtitle
  doc.font(FONT_REGULAR).fontSize(8).fillColor(DIM);
  doc.text(s.sub, M + 70, py + 30);

  // Description
  doc.font(FONT_LIGHT).fontSize(8.5).fillColor(GRAY);
  doc.text(s.desc, M + 70, py + 46, { width: CW - 100, lineGap: 2 });

  py += 85;
});

// ==========================================
// PAGE 3: AI 海巡服務
// ==========================================
doc.addPage();
drawBg();

doc.font(FONT_REGULAR).fontSize(8).fillColor(DIM);
doc.text('Days In Living 日厝 — 整合行銷方案', M, 30, { width: CW, align: 'right' });

py = 60;

doc.font(FONT_BOLD).fontSize(8).fillColor(GOLD);
doc.text('SERVICE 01', M, py);
py += 18;
doc.font(FONT_BOLD).fontSize(18).fillColor(WHITE);
doc.text('AI 海巡服務', M, py);
py += 30;
drawGoldLine(M, py, 60);
py += 20;

// Description
doc.font(FONT_LIGHT).fontSize(9).fillColor(GRAY);
doc.text('透過 10 組專屬帳號，每日在目標社群平台（Threads / IG / Facebook）進行精準巡邏與留言互動。AI 生成的留言自然融入話題，為品牌建立真實的社群存在感。', M, py, { width: CW, lineGap: 4 });
py += 55;

// Pricing table header
doc.font(FONT_BOLD).fontSize(10).fillColor(WHITE);
doc.text('月度方案', M, py);
py += 25;

// Table
drawCard(M, py, CW, 30, { fill: '#222222' });
const hCols = [160, 120, 120, 95];
drawTableRow(py + 9, hCols, ['方案', '月留言數', '單價', '月費'], { font: FONT_BOLD, size: 8.5, color: GOLD });
py += 35;

const patrolPlans = [
  ['基礎方案', '100 則 / 月', 'NTD 200 / 則', 'NTD 20,000'],
  ['標準方案', '200 則 / 月', 'NTD 200 / 則', 'NTD 40,000'],
  ['進階方案', '300 則 / 月', 'NTD 200 / 則', 'NTD 60,000'],
];

patrolPlans.forEach((row, i) => {
  if (i > 0) drawDimLine(M + 15, py, CW - 30);
  drawTableRow(py + 5, hCols, row, { size: 9, aligns: ['left', 'left', 'left', 'right'], boldCol: 3 });
  py += 30;
});

py += 15;

// Service details
drawCard(M, py, CW, 100);
doc.font(FONT_BOLD).fontSize(9).fillColor(WHITE);
doc.text('服務內容', M + 15, py + 12);
py += 30;
const details = [
  '10 組專屬帳號，固定配置',
  'AI 智能留言，自然語氣、不重複',
  '涵蓋 Threads / IG / Facebook 等平台',
  '每日巡邏報告（可選）',
];
details.forEach(d => {
  doc.font(FONT_LIGHT).fontSize(8.5).fillColor(GRAY);
  doc.text('→  ' + d, M + 15, py, { width: CW - 30 });
  py += 16;
});

// ==========================================
// PAGE 4: AI 口碑行銷
// ==========================================
doc.addPage();
drawBg();

doc.font(FONT_REGULAR).fontSize(8).fillColor(DIM);
doc.text('Days In Living 日厝 — 整合行銷方案', M, 30, { width: CW, align: 'right' });

py = 60;

doc.font(FONT_BOLD).fontSize(8).fillColor(GOLD);
doc.text('SERVICE 02', M, py);
py += 18;
doc.font(FONT_BOLD).fontSize(18).fillColor(WHITE);
doc.text('AI 口碑行銷', M, py);
py += 30;
drawGoldLine(M, py, 60);
py += 20;

doc.font(FONT_LIGHT).fontSize(9).fillColor(GRAY);
doc.text('使用真人帳號發佈高品質口碑文章。每篇圖文獨立製作、不重複使用，以網友真實語氣撰寫，搭配精心設計的配圖，確保內容的獨特性與真實感。', M, py, { width: CW, lineGap: 4 });
py += 55;

// Unit pricing
doc.font(FONT_BOLD).fontSize(10).fillColor(WHITE);
doc.text('單篇定價', M, py);
py += 25;

drawCard(M, py, CW / 2 - 8, 60);
doc.font(FONT_LIGHT).fontSize(8).fillColor(GRAY);
doc.text('純文字口碑文', M + 15, py + 12);
doc.font(FONT_BOLD).fontSize(18).fillColor(WHITE);
doc.text('NTD 800', M + 15, py + 28);
doc.font(FONT_LIGHT).fontSize(7).fillColor(DIM);
doc.text('/ 篇', M + 105, py + 34);

drawCard(M + CW / 2 + 8, py, CW / 2 - 8, 60);
doc.font(FONT_LIGHT).fontSize(8).fillColor(GRAY);
doc.text('圖文口碑文', M + CW / 2 + 23, py + 12);
doc.font(FONT_BOLD).fontSize(18).fillColor(WHITE);
doc.text('NTD 1,500', M + CW / 2 + 23, py + 28);
doc.font(FONT_LIGHT).fontSize(7).fillColor(DIM);
doc.text('/ 篇（含獨立配圖）', M + CW / 2 + 130, py + 34);

py += 80;

// Monthly package
doc.font(FONT_BOLD).fontSize(10).fillColor(WHITE);
doc.text('月度混合方案（建議）', M, py);
py += 25;

drawCard(M, py, CW, 30, { fill: '#222222' });
const womCols = [150, 80, 80, 90, 95];
drawTableRow(py + 9, womCols, ['方案', '含圖篇數', '純文篇數', '總篇數', '月費'], { font: FONT_BOLD, size: 8.5, color: GOLD });
py += 35;

const womPlans = [
  ['輕量方案', '8 篇', '7 篇', '15 篇', 'NTD 17,600'],
  ['標準方案', '10 篇', '10 篇', '20 篇', 'NTD 23,000'],
];

womPlans.forEach((row, i) => {
  if (i > 0) drawDimLine(M + 15, py, CW - 30);
  drawTableRow(py + 5, womCols, row, { size: 9, aligns: ['left', 'left', 'left', 'left', 'right'], boldCol: 4 });
  py += 30;
});

py += 20;

drawCard(M, py, CW, 85);
doc.font(FONT_BOLD).fontSize(9).fillColor(WHITE);
doc.text('服務特色', M + 15, py + 12);
py += 30;
const womDetails = [
  '真人帳號發佈，非機器人或假帳號',
  '每篇配圖獨立設計，絕不重複',
  '網友語氣撰寫，自然融入社群話題',
  '品牌關鍵字自然置入，兼顧 SEO 效益',
];
womDetails.forEach(d => {
  doc.font(FONT_LIGHT).fontSize(8.5).fillColor(GRAY);
  doc.text('→  ' + d, M + 15, py, { width: CW - 30 });
  py += 16;
});

// ==========================================
// PAGE 5: 網站重置 + SEO
// ==========================================
doc.addPage();
drawBg();

doc.font(FONT_REGULAR).fontSize(8).fillColor(DIM);
doc.text('Days In Living 日厝 — 整合行銷方案', M, 30, { width: CW, align: 'right' });

py = 60;

doc.font(FONT_BOLD).fontSize(8).fillColor(GOLD);
doc.text('SERVICE 03', M, py);
py += 18;
doc.font(FONT_BOLD).fontSize(18).fillColor(WHITE);
doc.text('網站重置 + SEO 優化', M, py);
py += 30;
drawGoldLine(M, py, 60);
py += 20;

doc.font(FONT_LIGHT).fontSize(9).fillColor(GRAY);
doc.text('從基礎 SEO 結構到全站策略升級，三階方案任選。讓品牌官網從「有就好」進化為「持續帶客」的核心流量資產。', M, py, { width: CW, lineGap: 4 });
py += 45;

// Three tier cards
const webPlans = [
  {
    tier: '基礎方案',
    price: '60,000',
    goal: '補齊 SEO 基礎，讓網站被搜尋到',
    items: ['首頁文案重寫（關鍵字導入）', '新增品牌故事區塊', '基本 SEO 結構（Title / Meta / H1-H2）', '小幅視覺與版面優化'],
    result: '建立搜尋引擎收錄・提升基本曝光'
  },
  {
    tier: '進階方案',
    price: '120,000',
    goal: '提升品牌質感 + 開始累積流量',
    items: ['含基礎方案全部內容', 'UI 視覺升級（質感提升）', '加入動畫效果（scroll / hover）', '建立部落格（1-3 篇內容）', '內部連結與 SEO 深度優化'],
    result: '提升停留時間與轉換率・關鍵字開始進排名'
  },
  {
    tier: '高階方案',
    price: '180,000',
    goal: '建立穩定流量與品牌影響力',
    items: ['全站 SEO 策略（關鍵字規劃）', '持續內容產出（部落格）', '外部曝光（媒體 / backlink）', '社群導流整合（IG / 短影音）', '高質感設計（動畫 / 影片）'],
    result: '穩定自然流量成長・關鍵字排名提升',
    extra: '建議搭配維運 NTD 10,000-30,000 / 月'
  },
];

webPlans.forEach((plan) => {
  const cardH = plan.extra ? 185 : 172;
  drawCard(M, py, CW, cardH);

  // Tier label + price
  doc.font(FONT_BOLD).fontSize(11).fillColor(WHITE);
  doc.text(plan.tier, M + 15, py + 12);
  doc.font(FONT_BOLD).fontSize(14).fillColor(GOLD);
  doc.text('NTD ' + plan.price, M + 15, py + 12, { width: CW - 30, align: 'right' });

  // Goal
  doc.font(FONT_LIGHT).fontSize(8).fillColor(GRAY);
  doc.text('目標：' + plan.goal, M + 15, py + 32);

  drawDimLine(M + 15, py + 48, CW - 30);

  // Items
  let iy = py + 56;
  plan.items.forEach(item => {
    doc.font(FONT_LIGHT).fontSize(8).fillColor(LIGHT_GRAY);
    doc.text('→  ' + item, M + 15, iy, { width: CW - 40 });
    iy += 15;
  });

  drawDimLine(M + 15, iy + 3, CW - 30);
  iy += 10;

  // Result
  doc.font(FONT_REGULAR).fontSize(7.5).fillColor(GOLD);
  doc.text('成效  ' + plan.result, M + 15, iy);

  if (plan.extra) {
    iy += 14;
    doc.font(FONT_REGULAR).fontSize(7.5).fillColor(DIM);
    doc.text(plan.extra, M + 15, iy);
  }

  py += cardH + 12;
});

// ==========================================
// PAGE 6: 影子軍團
// ==========================================
doc.addPage();
drawBg();

doc.font(FONT_REGULAR).fontSize(8).fillColor(DIM);
doc.text('Days In Living 日厝 — 整合行銷方案', M, 30, { width: CW, align: 'right' });

py = 60;

doc.font(FONT_BOLD).fontSize(8).fillColor(GOLD);
doc.text('SERVICE 04', M, py);
py += 18;
doc.font(FONT_BOLD).fontSize(18).fillColor(WHITE);
doc.text('影子軍團 — 創作者代培訓', M, py);
py += 30;
drawGoldLine(M, py, 60);
py += 20;

doc.font(FONT_LIGHT).fontSize(9).fillColor(GRAY);
doc.text('由我方旗下 5 位 UGC 創作者為品牌量身產出短影音內容。每位創作者每月固定產出 4 支影片，以真人感 UGC 風格精準佈局品牌觸及面。', M, py, { width: CW, lineGap: 4 });
py += 50;

// Key numbers
drawCard(M, py, CW, 65);
const numW = CW / 3;
// Creators
doc.font(FONT_BLACK).fontSize(22).fillColor(GOLD);
doc.text('5', M + 15, py + 10, { width: numW - 15, align: 'center' });
doc.font(FONT_LIGHT).fontSize(8).fillColor(GRAY);
doc.text('位創作者', M + 15, py + 38, { width: numW - 15, align: 'center' });

// Videos per month
doc.font(FONT_BLACK).fontSize(22).fillColor(GOLD);
doc.text('20', M + numW, py + 10, { width: numW, align: 'center' });
doc.font(FONT_LIGHT).fontSize(8).fillColor(GRAY);
doc.text('支影片 / 月', M + numW, py + 38, { width: numW, align: 'center' });

// Price per video
doc.font(FONT_BLACK).fontSize(22).fillColor(GOLD);
doc.text('4,000', M + numW * 2, py + 10, { width: numW - 15, align: 'center' });
doc.font(FONT_LIGHT).fontSize(8).fillColor(GRAY);
doc.text('NTD / 支', M + numW * 2, py + 38, { width: numW - 15, align: 'center' });

py += 80;

// Monthly cost
drawCard(M, py, CW, 45, { fill: '#222222' });
doc.font(FONT_BOLD).fontSize(10).fillColor(WHITE);
doc.text('月費', M + 15, py + 8);
doc.font(FONT_REGULAR).fontSize(9).fillColor(GRAY);
doc.text('5 位 × 4 支 / 月 × NTD 4,000', M + 15, py + 26);
doc.font(FONT_BOLD).fontSize(16).fillColor(GOLD);
doc.text('NTD 80,000 / 月', M + 15, py + 8, { width: CW - 30, align: 'right' });

py += 60;

// Service details
drawCard(M, py, CW, 135);
doc.font(FONT_BOLD).fontSize(9).fillColor(WHITE);
doc.text('服務內容', M + 15, py + 12);
py += 30;
const shadowDetails = [
  '5 位 UGC 創作者專屬配置',
  '每位創作者每月 4 支短影音（9:16 直式）',
  '真人感拍攝風格，非 AI 生成感',
  '腳本企劃 + 拍攝 + 後製一條龍',
  '品牌訊息自然融入，符合平台調性',
  '適用平台：IG Reels / TikTok / YouTube Shorts',
  '月度成效報告',
];
shadowDetails.forEach(d => {
  doc.font(FONT_LIGHT).fontSize(8.5).fillColor(GRAY);
  doc.text('→  ' + d, M + 15, py, { width: CW - 30 });
  py += 15;
});

// ==========================================
// PAGE 7: PRICING SUMMARY
// ==========================================
doc.addPage();
drawBg();

doc.font(FONT_REGULAR).fontSize(8).fillColor(DIM);
doc.text('Days In Living 日厝 — 整合行銷方案', M, 30, { width: CW, align: 'right' });

py = 60;

doc.font(FONT_BOLD).fontSize(18).fillColor(WHITE);
doc.text('費用總覽', M, py);
py += 30;
drawGoldLine(M, py, 60);
py += 15;

doc.font(FONT_LIGHT).fontSize(8).fillColor(GRAY);
doc.text('以下為各服務月費概覽，三個月為建議最短合作週期。網站為一次性費用，其餘按月計費。', M, py, { width: CW, lineGap: 3 });
py += 35;

// Summary table
drawCard(M, py, CW, 30, { fill: '#222222' });
const sumCols = [200, 180, 115];
drawTableRow(py + 9, sumCols, ['服務項目', '方案', '月費 / 費用'], { font: FONT_BOLD, size: 8.5, color: GOLD, aligns: ['left', 'left', 'right'] });
py += 38;

const summaryRows = [
  { service: 'AI 海巡服務', options: [
    ['基礎（100 則/月）', 'NTD 20,000'],
    ['標準（200 則/月）', 'NTD 40,000'],
    ['進階（300 則/月）', 'NTD 60,000'],
  ]},
  { service: 'AI 口碑行銷', options: [
    ['輕量（15 篇/月）', 'NTD 17,600'],
    ['標準（20 篇/月）', 'NTD 23,000'],
  ]},
  { service: '影子軍團', options: [
    ['5 位 × 4 支/月', 'NTD 80,000'],
  ]},
];

summaryRows.forEach((section) => {
  // Service name
  doc.font(FONT_BOLD).fontSize(9).fillColor(WHITE);
  doc.text(section.service, M + 15, py + 2);

  section.options.forEach((opt, i) => {
    const ox = M + 15 + 200;
    doc.font(FONT_LIGHT).fontSize(8.5).fillColor(LIGHT_GRAY);
    doc.text(opt[0], ox, py + 2, { width: 180 });
    doc.font(FONT_BOLD).fontSize(9).fillColor(WHITE);
    doc.text(opt[1], ox + 180, py + 2, { width: 105, align: 'right' });
    py += 20;
  });

  drawDimLine(M + 15, py + 2, CW - 30);
  py += 10;
});

// Website section (one-time)
doc.font(FONT_BOLD).fontSize(9).fillColor(WHITE);
doc.text('網站重置 + SEO', M + 15, py + 2);
doc.font(FONT_LIGHT).fontSize(7).fillColor(DIM);
doc.text('（一次性費用）', M + 120, py + 3);

py += 5;
const webOptions = [
  ['基礎方案', 'NTD 60,000'],
  ['進階方案', 'NTD 120,000'],
  ['高階方案', 'NTD 180,000'],
  ['+ 月度維運（建議）', 'NTD 10,000-30,000 / 月'],
];
webOptions.forEach(opt => {
  py += 20;
  doc.font(FONT_LIGHT).fontSize(8.5).fillColor(LIGHT_GRAY);
  doc.text(opt[0], M + 15 + 200, py + 2, { width: 180 });
  doc.font(FONT_BOLD).fontSize(9).fillColor(opt[0].includes('維運') ? GRAY : WHITE);
  doc.text(opt[1], M + 15 + 380, py + 2, { width: 105, align: 'right' });
});

py += 40;
drawGoldLine(M, py, CW);
py += 20;

// Example total
drawCard(M, py, CW, 95, { border: GOLD });
doc.font(FONT_BOLD).fontSize(10).fillColor(WHITE);
doc.text('建議方案', M + 15, py + 12);

doc.font(FONT_LIGHT).fontSize(8).fillColor(GRAY);
doc.text('AI 海巡 標準 200 則 + 口碑行銷 15 篇 + 影子軍團 5 位', M + 15, py + 30, { width: CW - 30 });

doc.font(FONT_REGULAR).fontSize(8).fillColor(GRAY);
doc.text('月費合計', M + 15, py + 52);
doc.font(FONT_BOLD).fontSize(8).fillColor(GRAY);
doc.text('NTD 40,000 + 17,600 + 80,000', M + 80, py + 52);
doc.font(FONT_BLACK).fontSize(16).fillColor(GOLD);
doc.text('NTD 137,600 / 月', M + 15, py + 52, { width: CW - 30, align: 'right' });

doc.font(FONT_REGULAR).fontSize(7).fillColor(DIM);
doc.text('+ 網站方案另計（一次性費用）', M + 15, py + 76, { width: CW - 30, align: 'right' });

// ==========================================
// PAGE 8: CLOSING
// ==========================================
doc.addPage();
drawBg();

doc.rect(0, 0, W, 3).fill(GOLD);

cy = 300;

doc.font(FONT_BOLD).fontSize(16).fillColor(WHITE);
doc.text('期待與 Days In Living 日厝 攜手合作', 0, cy, { width: W, align: 'center' });
cy += 40;

drawGoldLine(W / 2 - 40, cy, 80);
cy += 30;

doc.font(FONT_LIGHT).fontSize(10).fillColor(GRAY);
doc.text('Elvis The Creative', 0, cy, { width: W, align: 'center' });
cy += 20;
doc.font(FONT_LIGHT).fontSize(9).fillColor(DIM);
doc.text('AI 驅動行銷・品牌設計・內容創作', 0, cy, { width: W, align: 'center' });
cy += 40;

doc.font(FONT_REGULAR).fontSize(8).fillColor(DIM);
doc.text('本方案有效期限：提案日起 30 天', 0, cy, { width: W, align: 'center' });
cy += 15;
doc.text('報價不含營業稅，實際執行細節以簽約內容為準', 0, cy, { width: W, align: 'center' });

doc.rect(0, H - 3, W, 3).fill(GOLD);

// Finalize
doc.end();
console.log('PDF generated: ' + outputPath);
