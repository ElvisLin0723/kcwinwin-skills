const PDFDocument = require('/Users/linziwai/node_modules/pdfkit');
const fs = require('fs');

const FB = '/Users/linziwai/Library/Fonts/SweiFanSansCJKtc-Bold.ttf';
const FM = '/Users/linziwai/Library/Fonts/SweiFanSansCJKtc-Medium.ttf';
const FR = '/Users/linziwai/Library/Fonts/SweiFanSansCJKtc-Regular.ttf';
const FL = '/Users/linziwai/Library/Fonts/SweiFanSansCJKtc-DemiLight.ttf';
const FX = '/Users/linziwai/Library/Fonts/SweiFanSansCJKtc-Black.ttf';

// ── 黑金配色 ──
const BG = '#0D0D0D';
const CARD = '#161616';
const CARD2 = '#1E1E1E';
const LINE = '#2A2A2A';
const GOLD = '#C8A96E';
const GOLD_D = '#8B7240';
const GOLD_L = '#E8D5A8';
const W_ = '#FFFFFF';
const OW = '#E8E4DC';
const GR = '#999999';
const LG = '#CCCCCC';
const DM = '#555555';

const W = 595.28, H = 841.89, M = 45, CW = W - M * 2;

const doc = new PDFDocument({ size: 'A4', margins: { top: 40, bottom: 40, left: 45, right: 45 } });
doc.pipe(fs.createWriteStream('/Users/linziwai/Downloads/影子軍團_服務介紹與報價_杏豐實業.pdf'));

// Override text to always cap height and reset cursor
const _origText = doc.text.bind(doc);
doc.text = function(str, x, y, opts = {}) {
  if (typeof x === 'number' && typeof y === 'number') {
    if (!opts.height) opts.height = 200;
    const result = _origText(str, x, y, opts);
    doc.x = M; doc.y = Math.min(y + (opts.height || 20), H - 50);
    return result;
  }
  return _origText(str, x, y, opts);
};

function bg() { doc.rect(0, 0, W, H).fill(BG); doc.x = M; doc.y = 40; }
function topBar() { doc.rect(0, 0, W, 2.5).fill(GOLD); }
function botBar() { doc.rect(0, H - 2.5, W, 2.5).fill(GOLD); }
function gLine(x, y, w) { doc.moveTo(x, y).lineTo(x + w, y).lineWidth(0.8).stroke(GOLD); }
function dLine(x, y, w) { doc.moveTo(x, y).lineTo(x + w, y).lineWidth(0.4).stroke(LINE); }
function card(x, y, w, h, o = {}) {
  doc.save();
  doc.roundedRect(x, y, w, h, 5).fill(o.f || CARD);
  if (o.b) doc.roundedRect(x, y, w, h, 5).lineWidth(0.6).stroke(o.b);
  else doc.roundedRect(x, y, w, h, 5).lineWidth(0.3).stroke(LINE);
  doc.restore();
}
function hdr(t) { doc.font(FR).fontSize(7).fillColor(DM).text('影子軍團 SHADOW ARMY  ·  ' + t, M, 18, { width: CW, align: 'right' }); }
function pg(n, t) { doc.font(FR).fontSize(7).fillColor(DM).text(n + ' / ' + t, W - M - 50, H - 25, { width: 50, align: 'right' }); }

// ─────────────────────────────────────────
// P1  COVER
// ─────────────────────────────────────────
bg(); topBar();
doc.font(FM).fontSize(7.5).fillColor(GOLD_D).text('ELVIS THE CREATIVE', M, 18);

let y = 160;
doc.font(FR).fontSize(9).fillColor(GOLD).text('CREATOR MARKETING SERVICE', M, y, { characterSpacing: 5 });
y += 28;
doc.font(FX).fontSize(42).fillColor(W_).text('影子軍團', M, y);
y += 60;
doc.font(FX).fontSize(28).fillColor(GOLD_L).text('UGC 矩陣行銷服務', M, y);
y += 48;
gLine(M, y, 70); y += 20;

doc.font(FL).fontSize(11).fillColor(LG).text('用 20 個創作者的聲量，取代 1 個網紅的賭注', M, y, { lineGap: 5 });
y += 18;
doc.font(FL).fontSize(11).fillColor(GR).text('高品質培訓 × 專業腳本策略 × 矩陣口碑引爆', M, y);

// Bottom
doc.font(FR).fontSize(8).fillColor(DM).text('提案對象：杏豐實業股份有限公司', M, H - 70, { width: CW });
doc.font(FR).fontSize(8).fillColor(DM).text('提案日期：2026 年 4 月', M, H - 55, { width: CW });
botBar();

// ─────────────────────────────────────────
// P2  WHAT IS SHADOW ARMY — 完整服務介紹
// ─────────────────────────────────────────
doc.addPage(); bg(); topBar(); hdr('SERVICE OVERVIEW');
y = 42;
doc.font(FB).fontSize(8).fillColor(GOLD).text('WHAT IS SHADOW ARMY', M, y, { characterSpacing: 4 }); y += 16;
doc.font(FX).fontSize(22).fillColor(W_).text('影子軍團是什麼？', M, y); y += 32;
gLine(M, y, 55); y += 14;

doc.font(FL).fontSize(9).fillColor(LG).text(
  '影子軍團是一套由我方全權操盤的「UGC 創作者矩陣行銷系統」。我們為品牌從零打造一支專屬的短影音創作者團隊——從人才篩選、品牌教育訓練、內容策略規劃、腳本設計到拍攝執行，全部由我方統一管理，確保每一支影片的品質、調性、行銷邏輯都達到專業水準。',
  M, y, { width: CW, lineGap: 4, height: 55 }); y += 60;

doc.font(FL).fontSize(9).fillColor(GR).text(
  '核心理念：不把預算壓在一個網紅身上賭，而是用 20 個經過培訓的創作者同時發聲，製造「所有人都在討論」的口碑爆發效果。單位成本更低、風險更分散、觸及更廣。',
  M, y, { width: CW, lineGap: 4, height: 45 }); y += 50;

// 4 core pillars
doc.font(FB).fontSize(8).fillColor(GOLD).text('FOUR PILLARS', M, y, { characterSpacing: 4 }); y += 16;
doc.font(FB).fontSize(14).fillColor(W_).text('四大核心能力', M, y); y += 25;

const pillars = [
  { t: '自建人才庫', sub: 'TALENT POOL', d: '不外包、不轉介。所有創作者皆經我方面試與培訓，確保品質由我方完全擔保。針對不同產業需求，從現有人才庫精準匹配或另行招募試鏡。' },
  { t: '內部教育訓練', sub: 'BRAND TRAINING', d: '每位創作者上線前，接受完整的品牌認知、產品使用情境、拍攝規範培訓。不是丟產品就拍——創作者要真正「懂」品牌，觀眾才會信。' },
  { t: '專業腳本策略', sub: 'SCRIPT STRATEGY', d: '由行銷團隊設計每支影片的 Hook、痛點切角、賣點置入邏輯與 CTA。每支腳本都有明確的行銷目的，不只是「拍好看」，而是「拍能賣」。' },
  { t: '矩陣式口碑引爆', sub: 'MATRIX EFFECT', d: '20 個創作者同時段密集發佈，讓受眾在不同帳號反覆看到同一產品。觀眾心理：「怎麼大家都在用？」——這就是口碑效應的最強觸發機制。' },
];

const pillarW = (CW - 10) / 2;
pillars.forEach((p, i) => {
  const col = i % 2;
  const row = Math.floor(i / 2);
  const px = M + col * (pillarW + 10);
  const py2 = y + row * 110;
  card(px, py2, pillarW, 100, { b: i === 3 ? GOLD : null });
  doc.font(FB).fontSize(10).fillColor(W_).text(p.t, px + 12, py2 + 10, { width: pillarW - 24 });
  doc.font(FR).fontSize(7).fillColor(GOLD_D).text(p.sub, px + 12, py2 + 24, { characterSpacing: 2 });
  dLine(px + 12, py2 + 36, pillarW - 24);
  doc.font(FL).fontSize(8).fillColor(GR).text(p.d, px + 12, py2 + 42, { width: pillarW - 24, lineGap: 3, height: 52 });
});
y += 230;

// Service scope
doc.font(FB).fontSize(8).fillColor(GOLD).text('SERVICE SCOPE', M, y, { characterSpacing: 4 }); y += 16;
doc.font(FB).fontSize(14).fillColor(W_).text('服務範圍一覽', M, y); y += 24;

const scopes = [
  ['創作者招募 & 面試', '腳本企劃 & 內容策略', '品牌 / 產品教育訓練'],
  ['拍攝執行 & 品質審核', '矩陣排程 & 上架管理', '數據追蹤 & 成效報告'],
];

scopes.forEach((row, ri) => {
  row.forEach((item, ci) => {
    const bw = (CW - 16) / 3;
    const bx = M + ci * (bw + 8);
    const by = y + ri * 32;
    card(bx, by, bw, 28);
    doc.font(FM).fontSize(8.5).fillColor(OW).text('→  ' + item, bx + 10, by + 8, { width: bw - 20 });
  });
});

botBar(); pg('02', '07');

// ─────────────────────────────────────────
// P3  PAIN POINTS + COMPARISON TABLE
// ─────────────────────────────────────────
doc.addPage(); bg(); topBar(); hdr('PAIN POINTS & COMPARISON');
y = 42;
doc.font(FB).fontSize(8).fillColor(GOLD).text('INDUSTRY PAIN POINTS', M, y, { characterSpacing: 4 }); y += 16;
doc.font(FX).fontSize(20).fillColor(W_).text('你的行銷預算，正在被這三件事吃掉', M, y); y += 32;
gLine(M, y, 55); y += 15;

const pains = [
  { n: '01', t: '高額網紅費用，轉換率卻持續走低', d: '一個中型 KOL 開價 5-10 萬，觀看數好看但購買轉換率不到 1%。你的預算全押在一個人身上——他翻車、數據灌水、觀眾不買單，你就歸零。' },
  { n: '02', t: '小創作者品質不可控，媒合公司只負責推薦', d: '網紅經紀公司推名單、收佣金，但不培訓、不審腳本、不管品質。你拿到的是參差不齊的素材，還要花內部人力修改溝通——省下的錢全花在時間成本上。' },
  { n: '03', t: '自己做內容太慢，跟不上演算法的內容密度', d: '養一個內容團隊月成本 15-20 萬起跳，且產出慢。你一個月 3 支影片，競爭對手一週 10 支——演算法不等你，觀眾更不會等你。' },
];

pains.forEach(p => {
  card(M, y, CW, 62);
  doc.font(FX).fontSize(16).fillColor(GOLD).opacity(0.35).text(p.n, M + 10, y + 8); doc.opacity(1);
  doc.font(FB).fontSize(10).fillColor(W_).text(p.t, M + 42, y + 8, { width: CW - 55 });
  doc.font(FL).fontSize(8).fillColor(GR).text(p.d, M + 42, y + 24, { width: CW - 55, lineGap: 3, height: 32 });
  y += 68;
});

// ── COMPARISON TABLE ──
y += 5;
doc.font(FB).fontSize(8).fillColor(GOLD).text('DATA COMPARISON', M, y, { characterSpacing: 4 }); y += 16;
doc.font(FB).fontSize(14).fillColor(W_).text('影子軍團 vs 傳統行銷方式：真實數據對比', M, y); y += 24;

// Table header
const cols = [140, 120, 120, 120];
const tx = M;
card(tx, y, CW, 22, { f: '#222222' });
['指標', '傳統 KOL', '媒合微網紅', '影子軍團'].forEach((h, i) => {
  let cx = tx + 8;
  for (let j = 0; j < i; j++) cx += cols[j];
  const color = i === 3 ? GOLD : GOLD_D;
  doc.font(FB).fontSize(7.5).fillColor(color).text(h, cx, y + 6, { width: cols[i] - 8 });
});
y += 26;

const rows = [
  ['單支影片成本', 'NTD 50,000-100,000', 'NTD 5,000-15,000', 'NTD 4,000-6,000'],
  ['品質可控程度', '高（但僅 1 支）', '低（無培訓機制）', '高（全員培訓 + QC）'],
  ['月產出量', '1-3 支', '5-10 支（品質不穩）', '20-60 支（品質一致）'],
  ['口碑擴散效果', '單點曝光', '零散曝光', '矩陣口碑引爆'],
  ['風險分散', '極高（押注單人）', '中（品質風險）', '極低（20 人分攤）'],
  ['品牌教育', '自行理解', '無 / 極少', '完整內部培訓'],
  ['腳本策略', '創作者自由發揮', '無策略', '專業行銷腳本'],
  ['觀眾感知', '「這是業配」', '「品質一般」', '「大家都在用」'],
];

rows.forEach((row, ri) => {
  if (ri % 2 === 0) card(tx, y, CW, 20, { f: '#141414' });
  else card(tx, y, CW, 20, { f: CARD });

  row.forEach((v, ci) => {
    let cx = tx + 8;
    for (let j = 0; j < ci; j++) cx += cols[j];
    const isUs = ci === 3;
    const isLabel = ci === 0;
    doc.font(isLabel ? FM : (isUs ? FB : FL)).fontSize(7.5).fillColor(isUs ? GOLD_L : (isLabel ? LG : GR));
    doc.text(v, cx, y + 5, { width: cols[ci] - 8 });
  });
  y += 22;
});

y += 8;
card(M, y, CW, 22, { b: GOLD });
doc.font(FB).fontSize(8).fillColor(GOLD_L).text(
  '結論：同樣預算，影子軍團的內容產出量是傳統 KOL 的 10-20 倍，且風險趨近於零。',
  M + 10, y + 5, { width: CW - 20, align: 'center' });

botBar(); pg('03', '07');

// ─────────────────────────────────────────
// P4  WHY US + CASE STUDY + PROCESS
// ─────────────────────────────────────────
doc.addPage(); bg(); topBar(); hdr('WHY US & PROCESS');
y = 42;
doc.font(FB).fontSize(8).fillColor(GOLD).text('PROVEN RESULTS', M, y, { characterSpacing: 4 }); y += 16;
doc.font(FX).fontSize(20).fillColor(W_).text('為什麼我們做得到？', M, y); y += 30;
gLine(M, y, 55); y += 12;

doc.font(FL).fontSize(9).fillColor(LG).text('我們不只是服務商——我們自己就是這套模式的最強案例。', M, y, { width: CW }); y += 25;

// Case study
card(M, y, CW, 175, { b: GOLD });
doc.font(FB).fontSize(8).fillColor(GOLD).text('OUR CASE STUDY — VIRALARC.AI', M + 12, y + 10, { characterSpacing: 3 });
doc.font(FB).fontSize(12).fillColor(W_).text('ViralArc.ai：自產自銷的實戰數據', M + 12, y + 28);
dLine(M + 12, y + 46, CW - 24);

// Data grid
const dataItems = [
  { num: '30', label: '位創作者', sub: '自主培訓' },
  { num: '50', label: '天', sub: '啟動到爆發' },
  { num: '15,000+', label: '用戶註冊', sub: '有效轉換' },
  { num: '415萬+', label: '總觀看數', sub: '90 天實測' },
];

const dw = (CW - 24) / 4;
dataItems.forEach((d, i) => {
  const dx = M + 12 + i * dw;
  doc.font(FX).fontSize(22).fillColor(GOLD).text(d.num, dx, y + 56, { width: dw, align: 'center' });
  doc.font(FM).fontSize(8).fillColor(W_).text(d.label, dx, y + 84, { width: dw, align: 'center' });
  doc.font(FL).fontSize(7).fillColor(DM).text(d.sub, dx, y + 98, { width: dw, align: 'center' });
});

dLine(M + 12, y + 118, CW - 24);
const caseDetails = [
  '→  90 天 4,157,850 次觀看｜觸及 261,390 帳號｜成長 +2,279.7%',
  '→  95.9% 觀看來自非粉絲 — 證明矩陣 UGC 能大量觸及全新受眾',
  '→  零廣告預算，全靠創作者有機觸及，單位獲客成本僅 NTD 2 元',
];
caseDetails.forEach((cd, i) => {
  doc.font(FL).fontSize(8).fillColor(OW).text(cd, M + 12, y + 126 + i * 15, { width: CW - 24 });
});
y += 188;

// ── SCREENSHOT PROOF ──
doc.font(FB).fontSize(8).fillColor(GOLD).text('VERIFIED DATA', M, y, { characterSpacing: 4 }); y += 16;
doc.font(FB).fontSize(12).fillColor(W_).text('Instagram 後台實測數據（2026.01.16 — 04.15）', M, y); y += 22;

// ── Left: Screenshot ── Right: Data callouts ──
const ssFile = '/Users/linziwai/Downloads/viralarc-ig-stats.png';
const leftW = 195;  // screenshot column
const rightW = CW - leftW - 15; // data column
const blockH = 310;

// Screenshot side
card(M, y, leftW, blockH, { b: GOLD });
doc.font(FL).fontSize(6).fillColor(GOLD_D).text('IG Insights 原始截圖', M + 8, y + 5);
try {
  if (fs.existsSync(ssFile)) {
    doc.image(ssFile, M + 8, y + 16, { width: leftW - 16 });
  }
} catch(e) {}

// Data callout side
const rx = M + leftW + 15;

// Big number: Views
card(rx, y, rightW, 68, { b: GOLD });
doc.font(FL).fontSize(8).fillColor(GOLD_D).text('TOTAL VIEWS (90 DAYS)', rx + 12, y + 8, { characterSpacing: 2 });
doc.font(FX).fontSize(28).fillColor(GOLD).text('4,157,850', rx + 12, y + 24);
doc.font(FL).fontSize(8).fillColor(GR).text('次觀看', rx + 12, y + 52);

// Non-followers
card(rx, y + 76, rightW, 55);
doc.font(FL).fontSize(8).fillColor(GOLD_D).text('NON-FOLLOWERS', rx + 12, y + 84, { characterSpacing: 2 });
doc.font(FX).fontSize(24).fillColor(W_).text('95.9%', rx + 12, y + 98);
doc.font(FL).fontSize(8).fillColor(GR).text('觀看來自「非粉絲」— 全新受眾', rx + 12, y + 120);

// Accounts reached
card(rx, y + 140, rightW, 55);
doc.font(FL).fontSize(8).fillColor(GOLD_D).text('ACCOUNTS REACHED', rx + 12, y + 148, { characterSpacing: 2 });
doc.font(FX).fontSize(24).fillColor(W_).text('261,390', rx + 12, y + 162);
doc.font(FL).fontSize(8).fillColor('#4CAF50').text('+2,279.7% 成長', rx + 12, y + 184);

// Key insight
card(rx, y + 204, rightW, 48, { b: GOLD });
doc.font(FB).fontSize(8).fillColor(GOLD).text('KEY INSIGHT', rx + 12, y + 212, { characterSpacing: 2 });
doc.font(FL).fontSize(8).fillColor(OW).text('不花一毛廣告費，純靠創作者矩陣有機觸及，96% 都是品牌從未接觸過的全新受眾。', rx + 12, y + 226, { width: rightW - 24, lineGap: 3 });

// Bottom annotation
doc.font(FL).fontSize(7).fillColor(DM).text('＊ 數據取自 ViralArc.ai 官方 Instagram 帳號後台，可提供完整截圖驗證', rx, y + 264, { width: rightW });

y += blockH + 10;

botBar(); pg('04', '07');

// ─────────────────────────────────────────
// P5  SERVICE PROCESS
// ─────────────────────────────────────────
doc.addPage(); bg(); topBar(); hdr('SERVICE FLOW');
y = 42;

doc.font(FB).fontSize(8).fillColor(GOLD).text('SERVICE FLOW', M, y, { characterSpacing: 4 }); y += 16;
doc.font(FX).fontSize(20).fillColor(W_).text('合作流程', M, y); y += 32;
gLine(M, y, 40); y += 15;

const flows = [
  { n: '01', t: '需求確認', d: '了解品牌定位、產業類別、目標受眾、行銷目標與預算範圍' },
  { n: '02', t: '人才匹配 & 選角', d: '從人才庫精準匹配或另行試鏡，依據品牌調性挑選最適合的創作者' },
  { n: '03', t: '產品教育訓練', d: '創作者完整學習產品特色、使用情境、品牌語氣與拍攝規範' },
  { n: '04', t: '內容策略 & 腳本設計', d: '行銷團隊設計 Hook、痛點切角、賣點置入邏輯、CTA 轉換策略' },
  { n: '05', t: '拍攝執行 & 品質審核', d: '創作者依腳本拍攝，我方逐支 QC 審核確保品質達標後交付' },
  { n: '06', t: '矩陣排程 & 數據追蹤', d: '統一排程密集發佈，追蹤觸及、互動、導流、轉換數據，出月報' },
];

// Two-column flow
flows.forEach((f, i) => {
  const col = i % 2;
  const row = Math.floor(i / 2);
  const fw = (CW - 10) / 2;
  const fx = M + col * (fw + 10);
  const fy = y + row * 62;
  card(fx, fy, fw, 55);
  doc.font(FX).fontSize(14).fillColor(GOLD).text(f.n, fx + 10, fy + 8);
  doc.font(FB).fontSize(9).fillColor(W_).text(f.t, fx + 35, fy + 8, { width: fw - 50 });
  doc.font(FL).fontSize(7.5).fillColor(GR).text(f.d, fx + 35, fy + 23, { width: fw - 50, lineGap: 3, height: 28 });
});

y += 195;

// Arrow flow summary
card(M, y, CW, 22, { f: '#111111' });
doc.font(FM).fontSize(7.5).fillColor(GOLD_D).text(
  '需求確認  →  人才選角  →  品牌培訓  →  腳本設計  →  拍攝 QC  →  排程上架  →  數據報告',
  M + 10, y + 6, { width: CW - 20, align: 'center', characterSpacing: 1 });

botBar(); pg('05', '07');

// ─────────────────────────────────────────
// P6  QUOTATION
// ─────────────────────────────────────────
doc.addPage(); bg(); topBar(); hdr('QUOTATION');
y = 42;
doc.font(FB).fontSize(8).fillColor(GOLD).text('QUOTATION', M, y, { characterSpacing: 4 }); y += 16;
doc.font(FX).fontSize(22).fillColor(W_).text('報價單', M, y); y += 32;
gLine(M, y, 55); y += 18;

// Client
card(M, y, CW, 48);
doc.font(FB).fontSize(8).fillColor(GOLD).text('CLIENT', M + 12, y + 8, { characterSpacing: 2 });
doc.font(FB).fontSize(12).fillColor(W_).text('杏豐實業股份有限公司', M + 12, y + 23);
doc.font(FR).fontSize(7.5).fillColor(DM).text('方案週期：3 個月  ·  提案日期：2026 年 4 月', M + 12, y + 23, { width: CW - 24, align: 'right' });
y += 58;

// Plan
doc.font(FB).fontSize(11).fillColor(W_).text('方案內容', M, y); y += 20;

card(M, y, CW, 22, { f: '#222222' });
const qCols = [130, 90, 85, 80, 115];
['項目', '創作者數', '支/人/月', '影片總數', '單價（優惠）'].forEach((h, i) => {
  let cx = M + 10; for (let j = 0; j < i; j++) cx += qCols[j];
  doc.font(FB).fontSize(7.5).fillColor(GOLD).text(h, cx, y + 6, { width: qCols[i] - 5, align: i === 4 ? 'right' : 'left' });
});
y += 26;

card(M, y, CW, 28);
['第一個月（測試期）', '20 位', '1 支', '20 支', 'NTD 5,000'].forEach((v, i) => {
  let cx = M + 10; for (let j = 0; j < i; j++) cx += qCols[j];
  doc.font(i === 4 ? FB : FL).fontSize(8.5).fillColor(i === 4 ? W_ : LG);
  doc.text(v, cx, y + 8, { width: qCols[i] - 5, align: i === 4 ? 'right' : 'left' });
});
y += 34;

// Subtotal
card(M, y, CW, 38, { f: CARD2 });
doc.font(FR).fontSize(8.5).fillColor(GR).text('第一個月小計', M + 12, y + 6);
doc.font(FL).fontSize(7.5).fillColor(DM).text('20 位 × 1 支 × NTD 5,000（優惠價）', M + 12, y + 20);
doc.font(FX).fontSize(18).fillColor(GOLD_L).text('NTD 100,000', M + 12, y + 5, { width: CW - 24, align: 'right' });
doc.font(FL).fontSize(7.5).fillColor(DM).text('/ 月', M + 12, y + 24, { width: CW - 24, align: 'right' });
y += 46;

// Recommendation
card(M, y, CW, 75, { b: GOLD });
doc.font(FB).fontSize(7.5).fillColor(GOLD).text('RECOMMENDATION', M + 12, y + 8, { characterSpacing: 2 });
doc.font(FB).fontSize(10).fillColor(W_).text('我們建議：第二個月起調整為每人每月 2 支', M + 12, y + 22);
dLine(M + 12, y + 36, CW - 24);
doc.font(FL).fontSize(8).fillColor(LG).text(
  '根據過往案例，每位創作者月產 2 支以上時，矩陣口碑效應最強、演算法推薦最穩定。第一個月先以 1 支/人測試磨合，確保品質與流程順暢。第二個月起逐步調整支數與策略，讓投資報酬率最大化。',
  M + 12, y + 42, { width: CW - 24, lineGap: 3, height: 30 });
y += 84;

// Phase plan
doc.font(FB).fontSize(10).fillColor(W_).text('三個月漸進式方案', M, y); y += 18;

card(M, y, CW, 22, { f: '#222222' });
const pCols = [145, 100, 100, 155];
['階段', '創作者', '支/人/月', '月費預估'].forEach((h, i) => {
  let cx = M + 10; for (let j = 0; j < i; j++) cx += pCols[j];
  doc.font(FB).fontSize(7.5).fillColor(GOLD).text(h, cx, y + 6, { width: pCols[i] - 5, align: i === 3 ? 'right' : 'left' });
});
y += 26;

const phases = [
  ['第 1 個月（測試期）', '20 位', '1 支', 'NTD 100,000'],
  ['第 2 個月（優化期）', '20 位', '2 支', 'NTD 200,000'],
  ['第 3 個月（衝刺期）', '20 位', '2 支', 'NTD 200,000'],
];
phases.forEach((row, ri) => {
  if (ri > 0) dLine(M + 10, y, CW - 20);
  row.forEach((v, ci) => {
    let cx = M + 10; for (let j = 0; j < ci; j++) cx += pCols[j];
    const isP = ci === 3;
    doc.font(isP ? FB : FL).fontSize(8.5).fillColor(isP ? W_ : LG);
    doc.text(v, cx, y + 4, { width: pCols[ci] - 5, align: isP ? 'right' : 'left' });
  });
  y += 24;
});
y += 3;
dLine(M, y, CW); y += 5;

// 3-month total
card(M, y, CW, 32, { f: '#111111', b: GOLD });
doc.font(FM).fontSize(8.5).fillColor(GR).text('三個月方案合計', M + 12, y + 9);
doc.font(FX).fontSize(16).fillColor(GOLD).text('NTD 500,000', M + 12, y + 5, { width: CW - 24, align: 'right' });
y += 38;

doc.font(FL).fontSize(7).fillColor(DM).text('＊ 第 2、3 個月支數與費用依第一個月成效評估後雙方確認，以上為建議方案。', M, y, { width: CW });
y += 12;
doc.font(FL).fontSize(7).fillColor(DM).text('＊ 報價不含營業稅。單支影片 NTD 5,000 為合作優惠價。', M, y, { width: CW });

botBar(); pg('05', '06');

// ─────────────────────────────────────────
// P6  CLOSING
// ─────────────────────────────────────────
doc.addPage(); bg(); topBar();

y = 280;
doc.font(FX).fontSize(24).fillColor(W_).text('期待與杏豐實業攜手合作', 0, y, { width: W, align: 'center' });
y += 45;
gLine(W / 2 - 40, y, 80); y += 25;

doc.font(FL).fontSize(10).fillColor(GR).text(
  '我們是專注於 AI 驅動創作者行銷的專業團隊',
  0, y, { width: W, align: 'center' }); y += 16;
doc.font(FL).fontSize(10).fillColor(GR).text(
  '擁有完整的培訓體系與業界最強的實戰案例',
  0, y, { width: W, align: 'center' }); y += 30;

doc.font(FL).fontSize(9).fillColor(DM).text(
  '讓我們用最高效率的方式，協助貴司建立品牌口碑、觸及精準客群',
  0, y, { width: W, align: 'center' }); y += 14;
doc.font(FL).fontSize(9).fillColor(DM).text(
  '用 20 個人的聲量，取代 1 個人的賭注',
  0, y, { width: W, align: 'center' }); y += 45;

doc.font(FB).fontSize(10).fillColor(GOLD).text('ELVIS THE CREATIVE', 0, y, { width: W, align: 'center', characterSpacing: 5 });
y += 18;
doc.font(FR).fontSize(8).fillColor(DM).text('AI 驅動行銷 · 品牌設計 · 內容創作', 0, y, { width: W, align: 'center' });

doc.font(FR).fontSize(7).fillColor(DM).text('本報價有效期限：提案日起 30 天', 0, H - 50, { width: W, align: 'center' });

botBar();

doc.end();
console.log('PDF generated!');
