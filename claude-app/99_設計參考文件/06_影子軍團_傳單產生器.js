const PDFDocument = require('/Users/linziwai/node_modules/pdfkit');
const fs = require('fs');

const FONT_BOLD = '/Users/linziwai/Library/Fonts/SweiFanSansCJKtc-Bold.ttf';
const FONT_MEDIUM = '/Users/linziwai/Library/Fonts/SweiFanSansCJKtc-Medium.ttf';
const FONT_REGULAR = '/Users/linziwai/Library/Fonts/SweiFanSansCJKtc-Regular.ttf';
const FONT_LIGHT = '/Users/linziwai/Library/Fonts/SweiFanSansCJKtc-DemiLight.ttf';
const FONT_BLACK = '/Users/linziwai/Library/Fonts/SweiFanSansCJKtc-Black.ttf';

const BG = '#0D0D0D';
const CARD = '#1A1A1A';
const CARD_LINE = '#2A2A2A';
const RED = '#6B1D15';
const RED_MID = '#B04A3C';
const RED_LIGHT = '#E08878';
const WHITE = '#FFFFFF';
const OFF_WHITE = '#E8E4DC';
const GRAY = '#999999';
const LIGHT_GRAY = '#CCCCCC';
const DIM = '#555555';
const DEEP_DIM = '#333333';

const W = 595.28;
const H = 841.89;
const M = 50;
const CW = W - M * 2;

const doc = new PDFDocument({ size: 'A4', margins: { top: 50, bottom: 50, left: 50, right: 50 }, bufferPages: true });
const outputPath = '/Users/linziwai/Downloads/影子軍團_服務介紹與報價_杏豐實業.pdf';
doc.pipe(fs.createWriteStream(outputPath));

// Helpers
function drawBg() { doc.rect(0, 0, W, H).fill(BG); }
function redTopBar() { doc.rect(0, 0, W, 3).fill(RED); }
function redBotBar() { doc.rect(0, H - 3, W, 3).fill(RED); }
function goldLine(x, y, w) { doc.moveTo(x, y).lineTo(x + w, y).lineWidth(1).stroke(RED_MID); }
function dimLine(x, y, w) { doc.moveTo(x, y).lineTo(x + w, y).lineWidth(0.5).stroke(CARD_LINE); }
function card(x, y, w, h, opts = {}) {
  doc.roundedRect(x, y, w, h, opts.r || 6).fill(opts.fill || CARD);
  doc.roundedRect(x, y, w, h, opts.r || 6).lineWidth(0.5).stroke(opts.border || CARD_LINE);
}
function pageHead(label) {
  doc.font(FONT_REGULAR).fontSize(7.5).fillColor(DIM);
  doc.text('影子軍團 SHADOW ARMY  /  ' + label, M, 25, { width: CW, align: 'right' });
}

// ================================================================
// PAGE 1: SERVICE INTRO — COVER + PAIN POINTS
// ================================================================
drawBg();
redTopBar();

// Brand
doc.font(FONT_BLACK).fontSize(8).fillColor(RED_MID);
doc.text('ELVIS THE CREATIVE', M, 22);

// Title block
let py = 80;
doc.font(FONT_REGULAR).fontSize(9).fillColor(RED_MID);
doc.text('CREATOR MARKETING SERVICE', M, py, { characterSpacing: 4 });
py += 22;

doc.font(FONT_BLACK).fontSize(36).fillColor(WHITE);
doc.text('影子軍團', M, py);
py += 50;
doc.font(FONT_BLACK).fontSize(36).fillColor(RED_LIGHT);
doc.text('服務介紹與報價', M, py);
py += 50;
goldLine(M, py, 60);
py += 15;

doc.font(FONT_LIGHT).fontSize(10).fillColor(GRAY);
doc.text('用 20 個創作者的力量，取代 1 個網紅的賭注。', M, py, { width: CW });
py += 15;
doc.text('高品質 UGC 矩陣行銷・口碑引爆・精準觸及', M, py, { width: CW });

// ── 什麼是影子軍團 ──
py += 45;
card(M, py, CW, 90);
doc.font(FONT_BOLD).fontSize(9).fillColor(RED_MID);
doc.text('WHAT WE DO', M + 15, py + 12, { characterSpacing: 3 });
doc.font(FONT_BOLD).fontSize(14).fillColor(WHITE);
doc.text('影子軍團是什麼？', M + 15, py + 28);
doc.font(FONT_LIGHT).fontSize(9).fillColor(LIGHT_GRAY);
doc.text('我們為品牌建立一支專屬的 UGC 創作者團隊。從人才篩選、產品教育、腳本策略到拍攝執行，全部由我方操盤。每位創作者經過內部培訓，確保產出品質一致且高水準。用「多人同時發聲」取代「單一網紅曝光」，以最低的單位成本，創造矩陣式口碑擴散效果。', M + 15, py + 48, { width: CW - 30, lineGap: 3 });
py += 105;

// ── 三大痛點 ──
doc.font(FONT_BOLD).fontSize(9).fillColor(RED_MID);
doc.text('YOUR PAIN POINTS', M, py, { characterSpacing: 3 });
py += 16;
doc.font(FONT_BOLD).fontSize(14).fillColor(WHITE);
doc.text('你的行銷預算，正在被這三件事吃掉', M, py);
py += 28;

const pains = [
  {
    n: '01',
    title: '花大錢賭網紅，轉換率卻越來越低',
    desc: '一個 KOL 開價 5-10 萬，觀看數好看但轉換率不到 1%。更危險的是——你把所有預算押在一個人身上，他翻車你就歸零。雞蛋全放在一個籃子裡，是行銷最大的風險。'
  },
  {
    n: '02',
    title: '想找小創作者，但品質根本不可控',
    desc: '網紅媒合公司只負責「推薦名單」，不負責品質。沒有培訓、沒有腳本策略、沒有品牌教育——你拿到的是一堆參差不齊的素材，還要自己花時間修。低預算不該等於低品質。'
  },
  {
    n: '03',
    title: '內部做內容太慢，跟不上社群節奏',
    desc: '自己組團隊成本高、養人慢；外包又怕溝通落差。結果就是每月產出 2-3 支影片，完全跟不上演算法需要的內容密度。你的競爭對手一週發 10 支，你一個月才 3 支。'
  }
];

pains.forEach(p => {
  card(M, py, CW, 85);
  doc.font(FONT_BLACK).fontSize(22).fillColor(RED_MID).opacity(0.4);
  doc.text(p.n, M + 12, py + 10);
  doc.opacity(1);
  doc.font(FONT_BOLD).fontSize(11).fillColor(WHITE);
  doc.text(p.title, M + 50, py + 12, { width: CW - 70 });
  doc.font(FONT_LIGHT).fontSize(8.5).fillColor(GRAY);
  doc.text(p.desc, M + 50, py + 30, { width: CW - 70, lineGap: 3 });
  py += 95;
});

// Bottom tagline
doc.font(FONT_BOLD).fontSize(9).fillColor(RED_LIGHT);
doc.text('影子軍團的存在，就是解決以上三個問題。', M, py + 5, { width: CW, align: 'center' });

redBotBar();

// ================================================================
// PAGE 2: WHY US + PROCESS FLOW
// ================================================================
doc.addPage();
drawBg();
redTopBar();
pageHead('SERVICE DETAILS');

py = 50;

// ── 為什麼選我們 ──
doc.font(FONT_BOLD).fontSize(9).fillColor(RED_MID);
doc.text('WHY US', M, py, { characterSpacing: 3 });
py += 16;
doc.font(FONT_BOLD).fontSize(16).fillColor(WHITE);
doc.text('為什麼我們做得到？', M, py);
py += 28;
goldLine(M, py, 50);
py += 15;

doc.font(FONT_LIGHT).fontSize(9).fillColor(LIGHT_GRAY);
doc.text('我們不只是服務商——我們自己就是最好的案例。', M, py, { width: CW, lineGap: 3 });
py += 25;

// Case study card
card(M, py, CW, 115, { border: RED });
doc.font(FONT_BOLD).fontSize(9).fillColor(RED_MID);
doc.text('OUR OWN CASE STUDY', M + 15, py + 10, { characterSpacing: 2 });
doc.font(FONT_BOLD).fontSize(12).fillColor(WHITE);
doc.text('ViralArc.ai — 我們自產自銷的實戰案例', M + 15, py + 26);
dimLine(M + 15, py + 42, CW - 30);

const casePoints = [
  '→  自主培訓 30 位創作者，統一品質標準與品牌調性',
  '→  50 天內創造 15,000+ 用戶註冊，累積 500 萬+ 流量',
  '→  矩陣發布引發口碑效應：「怎麼這麼多人在拍這個？」',
  '→  單位獲客成本僅 NTD 2 元，遠低於傳統 KOL 投放',
];
casePoints.forEach((cp, i) => {
  doc.font(FONT_LIGHT).fontSize(8.5).fillColor(OFF_WHITE);
  doc.text(cp, M + 15, py + 50 + i * 15, { width: CW - 30 });
});
py += 130;

// ── 服務特色 ──
doc.font(FONT_BOLD).fontSize(9).fillColor(RED_MID);
doc.text('SERVICE HIGHLIGHTS', M, py, { characterSpacing: 3 });
py += 16;
doc.font(FONT_BOLD).fontSize(14).fillColor(WHITE);
doc.text('我們的服務，跟別人不一樣', M, py);
py += 25;

const highlights = [
  { t: '自建人才庫', d: '不外包、不轉介——所有創作者都經過我方培訓，品質我方擔保。' },
  { t: '內部教育訓練', d: '每位創作者上線前，完整接受品牌教育、產品認知、腳本邏輯培訓。' },
  { t: '專業腳本策略', d: '不是丟產品就拍——我方設計完整的內容策略與腳本架構，確保每支影片都有行銷邏輯。' },
  { t: '矩陣式口碑擴散', d: '20 個人同時發聲 = 觀眾感知「大家都在用」，自然產生口碑效應。' },
];
highlights.forEach(h => {
  card(M, py, CW, 42);
  doc.font(FONT_BOLD).fontSize(10).fillColor(WHITE);
  doc.text(h.t, M + 15, py + 8, { width: 120 });
  doc.font(FONT_LIGHT).fontSize(8.5).fillColor(GRAY);
  doc.text(h.d, M + 140, py + 10, { width: CW - 160 });
  py += 48;
});

py += 5;

// ── 服務流程 ──
doc.font(FONT_BOLD).fontSize(9).fillColor(RED_MID);
doc.text('SERVICE FLOW', M, py, { characterSpacing: 3 });
py += 16;
doc.font(FONT_BOLD).fontSize(14).fillColor(WHITE);
doc.text('合作流程', M, py);
py += 25;
goldLine(M, py, 50);
py += 12;

const flows = [
  { n: '01', t: '產業 & 需求確認', d: '了解品牌定位、目標受眾、行銷目標' },
  { n: '02', t: '人才匹配 & 選角', d: '從人才庫選角或另行試鏡，找到最適合的創作者' },
  { n: '03', t: '產品教育訓練', d: '讓創作者完整了解產品特色、品牌語氣、使用情境' },
  { n: '04', t: '內容策略 & 腳本設計', d: '設計專業行銷腳本，規劃 Hook、賣點、CTA' },
  { n: '05', t: '拍攝執行 & 品質審核', d: '創作者執行拍攝，我方 QC 確保品質達標後交付' },
  { n: '06', t: '上架推播 & 成效追蹤', d: '矩陣式發佈，追蹤觸及、互動、轉換數據' },
];
flows.forEach(f => {
  doc.font(FONT_BLACK).fontSize(12).fillColor(RED_MID);
  doc.text(f.n, M, py + 1, { width: 25 });
  doc.font(FONT_BOLD).fontSize(9).fillColor(WHITE);
  doc.text(f.t, M + 30, py);
  doc.font(FONT_LIGHT).fontSize(8).fillColor(GRAY);
  doc.text(f.d, M + 170, py + 1, { width: CW - 170 });
  py += 22;
});

redBotBar();

// ================================================================
// PAGE 3: QUOTATION
// ================================================================
doc.addPage();
drawBg();
redTopBar();
pageHead('QUOTATION');

py = 50;

doc.font(FONT_BOLD).fontSize(9).fillColor(RED_MID);
doc.text('QUOTATION', M, py, { characterSpacing: 3 });
py += 16;
doc.font(FONT_BOLD).fontSize(18).fillColor(WHITE);
doc.text('報價單', M, py);
py += 30;
goldLine(M, py, 50);
py += 20;

// Client info
card(M, py, CW, 55);
doc.font(FONT_BOLD).fontSize(9).fillColor(RED_MID);
doc.text('CLIENT', M + 15, py + 10, { characterSpacing: 2 });
doc.font(FONT_BOLD).fontSize(13).fillColor(WHITE);
doc.text('杏豐實業股份有限公司', M + 15, py + 26);
doc.font(FONT_REGULAR).fontSize(8).fillColor(DIM);
doc.text('提案日期：2026 年 4 月  /  方案週期：3 個月', M + 15, py + 26, { width: CW - 30, align: 'right' });
py += 65;

// Plan summary
doc.font(FONT_BOLD).fontSize(11).fillColor(WHITE);
doc.text('方案內容', M, py);
py += 22;

card(M, py, CW, 30, { fill: '#222222' });
const hCols = [135, 100, 100, 80, 80];
const hX = M + 15;
['項目', '創作者數', '每人每月', '影片總數', '單價'].forEach((h, i) => {
  let x = hX;
  for (let j = 0; j < i; j++) x += hCols[j];
  doc.font(FONT_BOLD).fontSize(8.5).fillColor(RED_MID);
  doc.text(h, x, py + 9, { width: hCols[i], align: i > 2 ? 'right' : 'left' });
});
py += 35;

// Row 1: Month 1
card(M, py, CW, 35);
const r1 = ['第一個月（測試期）', '20 位', '1 支', '20 支', 'NTD 5,000'];
r1.forEach((v, i) => {
  let x = hX;
  for (let j = 0; j < i; j++) x += hCols[j];
  const isPrice = i === 4;
  doc.font(isPrice ? FONT_BOLD : FONT_LIGHT).fontSize(9).fillColor(isPrice ? WHITE : LIGHT_GRAY);
  doc.text(v, x, py + 11, { width: hCols[i], align: i > 2 ? 'right' : 'left' });
});
py += 40;

// Month 1 subtotal
card(M, py, CW, 40, { fill: '#1E1E1E' });
doc.font(FONT_REGULAR).fontSize(9).fillColor(GRAY);
doc.text('第一個月小計', M + 15, py + 8);
doc.font(FONT_REGULAR).fontSize(8).fillColor(DIM);
doc.text('20 位 × 1 支 × NTD 5,000（優惠價）', M + 15, py + 23);
doc.font(FONT_BLACK).fontSize(16).fillColor(RED_LIGHT);
doc.text('NTD 100,000 / 月', M + 15, py + 8, { width: CW - 30, align: 'right' });
py += 50;

// Recommendation card
card(M, py, CW, 80, { border: RED });
doc.font(FONT_BOLD).fontSize(9).fillColor(RED_MID);
doc.text('RECOMMENDATION', M + 15, py + 10, { characterSpacing: 2 });
doc.font(FONT_BOLD).fontSize(11).fillColor(WHITE);
doc.text('我們建議：第二個月起調整為每人每月 2 支', M + 15, py + 28);
doc.font(FONT_LIGHT).fontSize(8.5).fillColor(LIGHT_GRAY);
doc.text('根據我們過往案例，每位創作者月產 2 支以上時，矩陣口碑效應最強、演算法推薦最穩定。第一個月先以 1 支/人 測試磨合，第二個月起逐步調整支數與策略，讓投資報酬率最大化。', M + 15, py + 44, { width: CW - 30, lineGap: 3 });
py += 90;

// Phase plan
doc.font(FONT_BOLD).fontSize(11).fillColor(WHITE);
doc.text('三個月漸進式方案', M, py);
py += 20;

card(M, py, CW, 30, { fill: '#222222' });
['階段', '創作者', '支數/人/月', '月費預估'].forEach((h, i) => {
  const colW2 = [150, 110, 110, 125];
  let x2 = M + 15;
  for (let j = 0; j < i; j++) x2 += colW2[j];
  doc.font(FONT_BOLD).fontSize(8.5).fillColor(RED_MID);
  doc.text(h, x2, py + 9, { width: colW2[i], align: i === 3 ? 'right' : 'left' });
});
py += 35;

const phases = [
  ['第 1 個月（測試期）', '20 位', '1 支', 'NTD 100,000'],
  ['第 2 個月（優化期）', '20 位', '2 支', 'NTD 200,000'],
  ['第 3 個月（衝刺期）', '20 位', '2 支', 'NTD 200,000'],
];
phases.forEach((row, idx) => {
  if (idx > 0) dimLine(M + 15, py, CW - 30);
  const colW2 = [150, 110, 110, 125];
  row.forEach((v, i) => {
    let x2 = M + 15;
    for (let j = 0; j < i; j++) x2 += colW2[j];
    const isLast = i === 3;
    doc.font(isLast ? FONT_BOLD : FONT_LIGHT).fontSize(9).fillColor(isLast ? WHITE : LIGHT_GRAY);
    doc.text(v, x2, py + 5, { width: colW2[i], align: isLast ? 'right' : 'left' });
  });
  py += 28;
});

py += 5;
dimLine(M, py, CW);
py += 8;
doc.font(FONT_REGULAR).fontSize(7.5).fillColor(DIM);
doc.text('＊ 第 2、3 個月支數與費用依第一個月成效評估後雙方確認，以上為建議方案。', M, py, { width: CW });

// ── CLOSING ──
py += 30;
card(M, py, CW, 65, { fill: '#151515', border: RED });
doc.font(FONT_BOLD).fontSize(10).fillColor(WHITE);
doc.text('期待與杏豐實業攜手合作', M + 15, py + 12, { width: CW - 30, align: 'center' });
doc.font(FONT_LIGHT).fontSize(8.5).fillColor(GRAY);
doc.text('我們是專注於 AI 驅動創作者行銷的服務團隊，擁有完整的培訓體系與實戰案例。', M + 15, py + 28, { width: CW - 30, align: 'center' });
doc.text('期待以專業的服務，協助貴司用最高效率的方式建立品牌口碑、觸及精準客群。', M + 15, py + 42, { width: CW - 30, align: 'center' });

// Footer
doc.font(FONT_REGULAR).fontSize(7).fillColor(DIM);
doc.text('Elvis The Creative  |  本報價有效期限：提案日起 30 天  |  報價不含營業稅', M, H - 50, { width: CW, align: 'center' });

redBotBar();

doc.end();
console.log('PDF generated: ' + outputPath);
