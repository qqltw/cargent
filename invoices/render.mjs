#!/usr/bin/env node
// Счёт на оплату: JSON с данными → PDF A4.
// Использование: node invoices/render.mjs data.json [out.pdf] [--html out.html]
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

// ---------- аргументы ----------
const args = process.argv.slice(2);
const htmlIdx = args.indexOf('--html');
const htmlOut = htmlIdx >= 0 ? args.splice(htmlIdx, 2)[1] : null;
const [input, outArg] = args;
if (!input) {
  console.error('Использование: node invoices/render.mjs data.json [out.pdf] [--html out.html]');
  process.exit(1);
}
const data = JSON.parse(readFileSync(input, 'utf8'));

// ---------- проверка ----------
const errors = [];
const req = (path) => {
  const v = path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), data);
  if (v === undefined || v === null || (typeof v === 'string' && v.trim() === '')) errors.push(`не заполнено поле ${path}`);
  return v;
};
['number', 'date', 'seller.name', 'seller.inn', 'seller.address', 'seller.director',
 'seller.bank.name', 'seller.bank.bik', 'seller.bank.corr_account', 'seller.bank.account',
 'buyer.name', 'buyer.inn', 'vat.mode'].forEach(req);

if (data.date && !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) errors.push('date должна быть в формате ГГГГ-ММ-ДД');
if (data.due_date && !/^\d{4}-\d{2}-\d{2}$/.test(data.due_date)) errors.push('due_date должна быть в формате ГГГГ-ММ-ДД');
const mode = data.vat?.mode;
if (mode && !['none', 'included', 'on_top'].includes(mode)) errors.push('vat.mode: одно из none | included | on_top');
if (mode && mode !== 'none' && !(Number(data.vat.rate) > 0)) errors.push('vat.rate: укажите ставку НДС в процентах, например 20');
if (!Array.isArray(data.items) || data.items.length === 0) errors.push('items: нужна хотя бы одна позиция');
(data.items || []).forEach((it, i) => {
  if (!it.name) errors.push(`items[${i}].name не заполнено`);
  if (!(Number(it.qty) > 0)) errors.push(`items[${i}].qty должно быть числом больше 0`);
  if (!(Number(it.price) >= 0) || it.price === '' || it.price == null) errors.push(`items[${i}].price должно быть числом`);
});
if (errors.length) {
  console.error('Ошибки в данных счёта:\n- ' + errors.join('\n- '));
  process.exit(1);
}

// ---------- расчёты (в копейках) ----------
const kop = (x) => Math.round(Number(x) * 100);
const items = data.items.map((it) => {
  const priceK = kop(it.price);
  return { ...it, priceK, sumK: Math.round(Number(it.qty) * priceK) };
});
const subtotalK = items.reduce((s, it) => s + it.sumK, 0);
const rate = Number(data.vat.rate || 0);
let vatK = 0, totalK = subtotalK, vatLabel = 'Без налога (НДС):';
if (mode === 'included') { vatK = Math.round(subtotalK * rate / (100 + rate)); vatLabel = `В том числе НДС (${fmtRate(rate)}%):`; }
if (mode === 'on_top') { vatK = Math.round(subtotalK * rate / 100); totalK = subtotalK + vatK; vatLabel = `НДС (${fmtRate(rate)}%):`; }

function fmtRate(r) { return String(r).replace('.', ','); }
function money(k) {
  const neg = k < 0; k = Math.abs(k);
  const r = Math.floor(k / 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (neg ? '-' : '') + r + ',' + String(k % 100).padStart(2, '0');
}
function qty(q) {
  const [i, f] = String(Number(q)).split('.');
  return i.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + (f ? ',' + f : '');
}

// ---------- сумма прописью ----------
const ONES_M = ['', 'один', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять'];
const ONES_F = ['', 'одна', 'две', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять'];
const TEENS = ['десять', 'одиннадцать', 'двенадцать', 'тринадцать', 'четырнадцать', 'пятнадцать', 'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать'];
const TENS = ['', '', 'двадцать', 'тридцать', 'сорок', 'пятьдесят', 'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто'];
const HUND = ['', 'сто', 'двести', 'триста', 'четыреста', 'пятьсот', 'шестьсот', 'семьсот', 'восемьсот', 'девятьсот'];
function plural(n, [one, few, many]) {
  const m10 = n % 10, m100 = n % 100;
  if (m100 >= 11 && m100 <= 14) return many;
  if (m10 === 1) return one;
  if (m10 >= 2 && m10 <= 4) return few;
  return many;
}
function triad(n, fem) {
  const out = [];
  out.push(HUND[Math.floor(n / 100)]);
  const t = n % 100;
  if (t >= 10 && t < 20) out.push(TEENS[t - 10]);
  else { out.push(TENS[Math.floor(t / 10)]); out.push((fem ? ONES_F : ONES_M)[t % 10]); }
  return out.filter(Boolean).join(' ');
}
function rubWords(k) {
  let rub = Math.floor(k / 100);
  const cop = k % 100;
  const scales = [
    { forms: ['рубль', 'рубля', 'рублей'], fem: false },
    { forms: ['тысяча', 'тысячи', 'тысяч'], fem: true },
    { forms: ['миллион', 'миллиона', 'миллионов'], fem: false },
    { forms: ['миллиард', 'миллиарда', 'миллиардов'], fem: false },
  ];
  const parts = [];
  if (rub === 0) parts.push('ноль рублей');
  for (let i = 0; rub > 0 || i === 0; i++) {
    const n = rub % 1000;
    rub = Math.floor(rub / 1000);
    if (i === 0) { if (n || parts.length === 0) parts.unshift(`${triad(n, false)} ${plural(n, scales[0].forms)}`.trim()); }
    else if (n) parts.unshift(`${triad(n, scales[i].fem)} ${plural(n, scales[i].forms)}`);
    if (i === 0 && n === 0 && parts[0] === '') parts.shift();
  }
  let s = parts.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
  if (!/рубл/.test(s)) s += ' рублей';
  s += ` ${String(cop).padStart(2, '0')} ${plural(cop, ['копейка', 'копейки', 'копеек'])}`;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// ---------- даты ----------
const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
function ruDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y} г.`;
}

// ---------- сборка HTML ----------
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const party = (p) => [p.name, p.inn && `ИНН ${p.inn}`, p.kpp && `КПП ${p.kpp}`, p.address, p.phone && `тел.: ${p.phone}`]
  .filter(Boolean).map(esc).join(', ');
const s = data.seller, b = data.buyer;

const rows = items.map((it, i) => `<tr>
      <td class="c">${i + 1}</td>
      <td>${esc(it.name)}</td>
      <td class="num">${qty(it.qty)}</td>
      <td class="c">${esc(it.unit || 'шт')}</td>
      <td class="num">${money(it.priceK)}</td>
      <td class="num">${money(it.sumK)}</td>
    </tr>`).join('\n    ');

const vals = {
  number: esc(data.number),
  date: ruDate(data.date),
  bank_name: esc(s.bank.name),
  bank_bik: esc(s.bank.bik),
  bank_corr: esc(s.bank.corr_account),
  bank_account: esc(s.bank.account),
  seller_inn: esc(s.inn),
  seller_kpp: esc(s.kpp || ''),
  seller_name: esc(s.name),
  seller_full: party(s),
  buyer_full: party(b),
  basis_row: data.basis ? `<tr><td>Основание:</td><td><b>${esc(data.basis)}</b></td></tr>` : '',
  item_rows: rows,
  subtotal: money(subtotalK),
  vat_label: esc(vatLabel),
  vat_amount: mode === 'none' ? '—' : money(vatK),
  total: money(totalK),
  items_count: items.length,
  total_words: esc(rubWords(totalK)),
  due_row: data.due_date ? `<div class="note">Оплатить не позднее ${ruDate(data.due_date)}</div>` : '',
  note_row: data.note ? `<div class="note">${esc(data.note).replace(/\n/g, '<br>')}</div>` : '',
  director_title: esc(s.director_title || 'Руководитель'),
  director_name: esc(s.director),
  accountant_name: esc(s.accountant || s.director),
};
const tpl = readFileSync(resolve(here, 'template.html'), 'utf8');
const html = tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => {
  if (!(k in vals)) throw new Error(`В шаблоне неизвестное поле {{${k}}}`);
  return vals[k];
});
if (htmlOut) writeFileSync(htmlOut, html);

// ---------- PDF ----------
const out = outArg || resolve(dirname(input), basename(input).replace(/\.json$/i, '') + '.pdf');
let chromium;
try { ({ chromium } = await import('playwright')); }
catch {
  const globalPw = '/opt/node22/lib/node_modules/playwright/index.mjs';
  if (!existsSync(globalPw)) { console.error('Не найден playwright: выполните npm i -D playwright'); process.exit(1); }
  ({ chromium } = await import(globalPw));
}
const exe = process.env.CHROMIUM_PATH || (existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined);
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'load' });
await page.pdf({ path: out, format: 'A4', preferCSSPageSize: true, printBackground: true });
await browser.close();
console.log(`Готово: ${out}  (итого к оплате ${money(totalK)} руб.)`);
