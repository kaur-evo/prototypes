/**
 * logs.js — Changeovers, checklists and the action log for Shift Diary.
 *
 * Loaded after Vue (STORE is reactive) and after data.js (it converts the
 * seeded 'changeover' entries into changeover records plus 'Added' log rows).
 *
 * Log rows follow the Activity logs rules (Shift View logs):
 *  - one user action = one row; system actions (e.g. a checklist going Missed) are never logged
 *  - Added: full list of values · Edited: changed values only (old → new), identity fields always shown
 *  - Deleted: all values before deleting
 *  - a saved row never changes: it stores plain strings, not references
 *  - the row sits at the event's time on the timeline (context is recorded at the event start)
 *
 * A log row in SHIFT_DIARY_DATA:
 *  { date, shift, time, type: 'log', event: 'changeover'|'checklist', action, subject,
 *    lines: [{ label, value } | { label, old, new }], refId, user, username, role, actionAt }
 */

const PRODUCTS = [
  { name: 'Bottle 500ml', code: 'B-500' },
  { name: 'Bottle 750ml', code: 'B-750' },
  { name: 'Cans 0,33l', code: 'C-330' },
  { name: 'Cans 0,5l', code: 'C-500' },
  { name: '659541 Evocon device', code: '659541' },
];

const CHECKLIST_TEMPLATES = [
  { id: 'startup', name: 'Start-up check', manual: false, tasks: [
    { label: 'Guards in place', type: 'yesno' },
    { label: 'Filler temperature', type: 'measure', unit: '°C', min: 70, max: 80 },
    { label: 'Label roll loaded', type: 'done' },
    { label: 'Notes for next check', type: 'text' },
  ]},
  { id: 'quality', name: 'Quality check', manual: false, tasks: [
    { label: 'Fill level', type: 'measure', unit: 'ml', min: 495, max: 505 },
    { label: 'Cap torque', type: 'measure', unit: 'Nm', min: 1.2, max: 2.0 },
    { label: 'Label position correct', type: 'yesno' },
  ]},
  { id: 'hygiene', name: 'Hygiene check', manual: true, tasks: [
    { label: 'Floor clean and dry', type: 'yesno' },
    { label: 'Conveyor wiped down', type: 'done' },
    { label: 'Hand wash station stocked', type: 'yesno' },
  ]},
  { id: 'foreign', name: 'Foreign body check', manual: true, tasks: [
    { label: 'Metal detector test piece rejected', type: 'yesno' },
    { label: 'Glass breakage found', type: 'yesno' },
    { label: 'Comment', type: 'text' },
  ]},
];

const STORE = Vue.reactive({ changeovers: [], checklists: [] });

let _logSeq = 0;
const nextId = (p) => p + (++_logSeq);

// ── Formatting ──
function fmtQty(n) {
  if (n === null || n === undefined || n === '') return '';
  const [i, d] = String(n).split('.');
  return i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (d ? ',' + d : '');
}
function productLabel(name) {
  const p = PRODUCTS.find(x => x.name === name);
  return p ? `${p.name} (${p.code})` : name;
}
function rangeOf(task) { return `${fmtQty(task.min)}–${fmtQty(task.max)} ${task.unit}`; }
function templateById(id) { return CHECKLIST_TEMPLATES.find(t => t.id === id); }

const STATUS_LABEL = { new: 'To do', successful: 'Successful', unsuccessful: 'Unsuccessful', missed: 'Missed' };

/** One task result as the log shows it: YES / 75 ml (70–80 ml) / Done / text / '-' */
function formatResult(task, v, withRange = true) {
  if (v === null || v === undefined || v === '' || v === 'na') return '-';
  if (task.type === 'yesno') return v === 'yes' ? 'YES' : 'NO';
  if (task.type === 'measure') return `${fmtQty(v)} ${task.unit}` + (withRange ? ` (${rangeOf(task)})` : '');
  if (task.type === 'done') return 'Done';
  return String(v);
}

/** Status from results: one bad task (NO, out of range, not done, empty) → Unsuccessful. N/A is neutral. */
function computeStatus(template, results) {
  const bad = template.tasks.some((t, i) => {
    const v = results[i];
    if (v === 'na') return false;
    if (t.type === 'text') return false;
    if (v === null || v === undefined || v === '') return true;
    if (t.type === 'yesno') return v !== 'yes';
    if (t.type === 'measure') return Number(v) < t.min || Number(v) > t.max;
    return false;
  });
  return bad ? 'unsuccessful' : 'successful';
}

// ── Actor ──
const ROLE_LABELS = {
  'shift-view-user': 'Shift View user', 'office-user': 'Office user',
  'factory-admin': 'Factory administrator', 'company-admin': 'Company administrator',
};
function actorFrom(username) {
  const u = USERS[username] || {};
  return {
    user: `${u.firstName || ''} ${u.lastName || ''}`.trim() || username,
    username,
    role: ROLE_LABELS[u.role] || u.role || '',
  };
}
function nowStamp() {
  const n = new Date();
  return `${pad2(n.getDate())}.${pad2(n.getMonth() + 1)}.${String(n.getFullYear()).slice(-2)} ${pad2(n.getHours())}:${pad2(n.getMinutes())}`;
}

function pushLog(row, actor, actionAt) {
  const log = Object.assign({ type: 'log' }, row, actor, { actionAt: actionAt || nowStamp() });
  SHIFT_DIARY_DATA.push(log);
  return log;
}

// ── Changeover values (Product name, Product code, Target, LOT/Batch, Extra note) ──
function changeoverValues(co) {
  const p = PRODUCTS.find(x => x.name === co.product) || {};
  return [
    { label: 'Product', value: co.product },
    { label: 'Product code', value: p.code || '' },
    { label: 'Target', value: co.target ? fmtQty(co.target) + ' pcs' : '' },
    { label: 'LOT/Batch', value: co.lot || '' },
    { label: 'Extra note', value: co.note || '' },
  ];
}

function logChangeover(action, co, before, actor, actionAt) {
  let lines;
  if (action === 'Added') {
    lines = changeoverValues(co).filter(l => l.value);           // only fields with a value
  } else if (action === 'Deleted') {
    lines = changeoverValues(co).filter(l => l.value);
  } else {
    const a = changeoverValues(before), b = changeoverValues(co);
    lines = [];
    a.forEach((l, i) => {
      if (l.value !== b[i].value) lines.push({ label: l.label, old: l.value || '-', new: b[i].value || '-' });
    });
    // Product is the identity of the row: always visible
    if (!lines.some(l => l.label === 'Product')) lines.unshift({ label: 'Product', value: co.product, unchanged: true });
  }
  return pushLog({
    date: co.date, shift: co.shift, time: co.time,
    event: 'changeover', action, subject: co.product, refId: co.id, lines,
  }, actor, actionAt);
}

// ── Checklist values ──
function checklistLines(cl, results, status) {
  const t = templateById(cl.templateId);
  const lines = [{ label: 'Status', value: STATUS_LABEL[status] }];
  t.tasks.forEach((task, i) => lines.push({ label: `${i + 1}. ${task.label}`, value: formatResult(task, results[i]) }));
  return lines;
}

function logChecklist(action, cl, before, actor, actionAt) {
  let lines;
  if (action === 'Added') {
    lines = [];
  } else if (action === 'First fill' || action === 'Deleted') {
    lines = checklistLines(cl, cl.results, cl.status);
  } else {
    const t = templateById(cl.templateId);
    lines = [];
    if (before.status !== cl.status) lines.push({ label: 'Status', old: STATUS_LABEL[before.status], new: STATUS_LABEL[cl.status] });
    t.tasks.forEach((task, i) => {
      const o = formatResult(task, before.results[i], false), n = formatResult(task, cl.results[i], false);
      // Task name is always visible: it is how the reader knows which task changed.
      // On an edit the accepted range is shown once, next to the task name.
      const label = `${i + 1}. ${task.label}` + (task.type === 'measure' ? ` (${rangeOf(task)})` : '');
      if (o !== n) lines.push({ label, old: o, new: n });
    });
  }
  return pushLog({
    date: cl.date, shift: cl.shift, time: cl.time,
    event: 'checklist', action, subject: cl.name, refId: cl.id, lines,
  }, actor, actionAt);
}

// ═══════════════════════════════════════
// ACTIONS (called from the Shift View dialogs)
// ═══════════════════════════════════════
const ShiftActions = {
  addChangeover(section, fields, username) {
    const co = { id: nextId('co'), date: section.dateKey, shift: section.shift, ...fields };
    STORE.changeovers.push(co);
    logChangeover('Added', co, null, actorFrom(username));
    return co;
  },
  editChangeover(id, fields, username) {
    const co = STORE.changeovers.find(c => c.id === id);
    if (!co) return null;
    const before = { ...co };
    Object.assign(co, fields);
    const changed = ['product', 'target', 'lot', 'note'].some(k => (before[k] || '') !== (co[k] || ''));
    if (changed) logChangeover('Edited', co, before, actorFrom(username));
    return changed;
  },
  deleteChangeover(id, username) {
    const i = STORE.changeovers.findIndex(c => c.id === id);
    if (i < 0) return;
    const co = { ...STORE.changeovers[i] };
    STORE.changeovers.splice(i, 1);
    logChangeover('Deleted', co, null, actorFrom(username));
  },
  startChecklist(section, templateId, time, username) {
    const t = templateById(templateId);
    const cl = { id: nextId('cl'), date: section.dateKey, shift: section.shift, time, templateId, name: t.name,
                 manual: true, status: 'new', filled: false, results: t.tasks.map(() => null) };
    STORE.checklists.push(cl);
    logChecklist('Added', cl, null, actorFrom(username));
    return cl;
  },
  saveChecklist(id, results, username) {
    const cl = STORE.checklists.find(c => c.id === id);
    if (!cl) return null;
    const before = { status: cl.status, results: [...cl.results] };
    const t = templateById(cl.templateId);
    cl.results = [...results];
    cl.status = computeStatus(t, cl.results);
    if (!cl.filled) {
      cl.filled = true;
      logChecklist('First fill', cl, null, actorFrom(username));
      return 'First fill';
    }
    const changed = before.status !== cl.status || before.results.some((v, i) => (v ?? null) !== (cl.results[i] ?? null));
    if (changed) logChecklist('Edited', cl, before, actorFrom(username));
    return changed ? 'Edited' : null;
  },
  deleteChecklist(id, username) {
    const i = STORE.checklists.findIndex(c => c.id === id);
    if (i < 0) return;
    const cl = { ...STORE.checklists[i], results: [...STORE.checklists[i].results] };
    STORE.checklists.splice(i, 1);
    logChecklist('Deleted', cl, null, actorFrom(username));
  },
};

// ═══════════════════════════════════════
// SEED
// ═══════════════════════════════════════
(function seed() {
  const SVU = actorFrom('fbf-user@evocon.com');
  const stamp = (date, time) => `${date.slice(8, 10)}.${date.slice(5, 7)}.${date.slice(2, 4)} ${time}`;

  // 1. Seeded 'changeover' entries → changeover records + an 'Added' log row each
  const targets = [5000, 6000, 4000, 5000];
  SHIFT_DIARY_DATA.filter(e => e.type === 'changeover').forEach((e, i) => {
    const co = { id: nextId('co'), date: e.date, shift: e.shift, time: e.time,
                 product: e.toProduct, target: targets[i % targets.length], lot: `L${e.date.slice(5, 7)}${e.date.slice(8, 10)}-${i + 1}`, note: '' };
    STORE.changeovers.push(co);
    logChangeover('Added', co, null, SVU, stamp(e.date, e.time));
    SHIFT_DIARY_DATA.splice(SHIFT_DIARY_DATA.indexOf(e), 1);   // the log row replaces the seed entry
  });

  // 2. Checklists for every shift with data, plus the next (live) shift
  const sections = [...new Set(SHIFT_DIARY_DATA.map(e => e.date + '|' + e.shift))].sort();
  const [lastDate, lastShift] = sections[sections.length - 1].split('|');
  let liveKey;
  if (lastShift === 'Day') liveKey = lastDate + '|Night';
  else {
    const d = new Date(lastDate + 'T00:00:00'); d.setDate(d.getDate() + 1);
    liveKey = d.toISOString().slice(0, 10) + '|Day';
  }

  const PLAN = {
    Day:   [['06:20', 'startup'], ['08:00', 'quality'], ['10:00', 'quality'], ['11:30', 'hygiene'], ['12:00', 'quality']],
    Night: [['18:20', 'startup'], ['20:00', 'quality'], ['21:40', 'hygiene'], ['22:00', 'quality']],
  };
  const GOOD = {
    startup: ['yes', 74, true, ''],
    quality: [499, 1.6, 'yes'],
    hygiene: ['yes', true, 'yes'],
  };

  sections.forEach((key, si) => {
    const [date, shift] = key.split('|');
    PLAN[shift].forEach(([time, tid], pi) => {
      const t = templateById(tid);
      const cl = { id: nextId('cl'), date, shift, time, templateId: tid, name: t.name, manual: t.manual,
                   status: 'new', filled: false, results: t.tasks.map(() => null) };
      const isLastOfShift = pi === PLAN[shift].length - 1;
      if (isLastOfShift && si % 2 === 0) { cl.status = 'missed'; STORE.checklists.push(cl); return; }   // system status, no log
      if (t.manual) logChecklist('Added', cl, null, SVU, stamp(date, time));
      const results = [...GOOD[tid]];
      if (tid === 'quality' && (si + pi) % 3 === 0) results[0] = 492;            // fill level out of range
      if (tid === 'startup' && si % 3 === 1) results[3] = 'Slight leak at filler valve 3, watch it';
      cl.results = results;
      cl.status = computeStatus(t, results);
      cl.filled = true;
      STORE.checklists.push(cl);
      logChecklist('First fill', cl, null, SVU, stamp(date, time));
    });
  });

  // 3. A few later edits by other users, so every log variant is visible without clicking
  const kar = actorFrom('karl.schmidt@evocon.com');
  const adm = actorFrom('admin.master@evocon.com');
  const co30 = STORE.changeovers.find(c => c.date === '2026-07-30');
  if (co30) {
    const before = { ...co30 };
    co30.target = 8000; co30.note = 'Customer order raised to 8 000 pcs';
    logChangeover('Edited', co30, before, kar, '30.07.26 14:20');
  }
  const q30 = STORE.checklists.find(c => c.date === '2026-07-30' && c.templateId === 'quality' && c.status === 'unsuccessful');
  if (q30) {
    const before = { status: q30.status, results: [...q30.results] };
    q30.results[0] = 498; q30.status = computeStatus(templateById('quality'), q30.results);
    logChecklist('Edited', q30, before, adm, '30.07.26 16:05');
  }

  // 4. Live shift: checklists due but not done yet
  const [liveDate, liveShift] = liveKey.split('|');
  const first = PLAN[liveShift][0];
  STORE.checklists.push({ id: nextId('cl'), date: liveDate, shift: liveShift, time: first[0], templateId: first[1],
    name: templateById(first[1]).name, manual: false, status: 'new', filled: false,
    results: templateById(first[1]).tasks.map(() => null) });
})();
