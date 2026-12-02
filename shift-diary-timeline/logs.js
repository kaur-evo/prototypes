/**
 * logs.js — Changeovers and checklists shown as log rows in the Shift Diary.
 *
 * Loaded after Vue (STORE is reactive) and after data.js (the seeded 'changeover'
 * entries become changeover records).
 *
 * The diary shows one log row per changeover and per filled-in checklist, at the
 * item's time. The row's icon follows the item: a changeover is blue, a checklist is
 * green (Successful) or orange (Unsuccessful). Checklists that are To do or Missed
 * have no row: nobody acted on them yet. Clicking a row opens the item itself.
 *
 * Item fields shared by both kinds:
 *  { id, date, shift, time, by, byType }   byType: undefined = operator, 'user' = user account
 */

const PRODUCTS = [
  { name: 'Bottle 500ml', code: 'B-500' },
  { name: 'Bottle 750ml', code: 'B-750' },
  { name: 'Cans 0,33l', code: 'C-330' },
  { name: 'Cans 0,5l', code: 'C-500' },
  { name: '659541 Evocon device', code: '659541' },
];

const CHECKLIST_TEMPLATES = [
  { id: 'startup', name: 'Start-up check', tasks: [
    { label: 'Guards in place', type: 'yesno' },
    { label: 'Filler temperature', type: 'measure', unit: '°C', min: 70, max: 80 },
    { label: 'Label roll loaded', type: 'done' },
    { label: 'Notes for next check', type: 'text' },
  ]},
  { id: 'quality', name: 'Quality check', tasks: [
    { label: 'Fill level', type: 'measure', unit: 'ml', min: 495, max: 505 },
    { label: 'Cap torque', type: 'measure', unit: 'Nm', min: 1.2, max: 2.0 },
    { label: 'Label position correct', type: 'yesno' },
  ]},
  { id: 'hygiene', name: 'Hygiene check', tasks: [
    { label: 'Floor clean and dry', type: 'yesno' },
    { label: 'Conveyor wiped down', type: 'done' },
    { label: 'Hand wash station stocked', type: 'yesno' },
  ]},
];

const STATUS_LABEL = { new: 'To do', successful: 'Successful', unsuccessful: 'Unsuccessful', missed: 'Missed' };

const STORE = Vue.reactive({ changeovers: [], checklists: [] });

let _seq = 0;
const nextId = (p) => p + (++_seq);

function fmtQty(n) {
  if (n === null || n === undefined || n === '') return '';
  const [i, d] = String(n).split('.');
  return i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (d ? ',' + d : '');
}
function templateById(id) { return CHECKLIST_TEMPLATES.find(t => t.id === id); }

/** One bad task (NO, out of range, not done, empty) → Unsuccessful. N/A is neutral. Free text never fails. */
function computeStatus(template, results) {
  const bad = template.tasks.some((t, i) => {
    const v = results[i];
    if (v === 'na' || t.type === 'text') return false;
    if (v === null || v === undefined || v === '') return true;
    if (t.type === 'yesno') return v !== 'yes';
    if (t.type === 'measure') return Number(v) < t.min || Number(v) > t.max;
    return false;
  });
  return bad ? 'unsuccessful' : 'successful';
}

/** Who acts: a Shift View user acts as the operator registered at that time; others as themselves. */
function actorFor(username, date, shift, time) {
  const u = USERS[username] || {};
  if (u.role === 'shift-view-user') {
    const reg = SHIFT_DIARY_DATA
      .filter(e => e.type === 'operator-change' && e.date === date && e.shift === shift && timeKey(e) <= timeKey({ shift, time }))
      .pop();
    if (reg) return { by: reg.toOperator, byType: undefined };
  }
  return { by: `${u.firstName || ''} ${u.lastName || ''}`.trim() || username, byType: 'user' };
}

/** Log rows for one diary section, built from the items so they always show the current state. */
function logRowsFor(section) {
  if (!section) return [];
  const inSection = (x) => x.date === section.dateKey && x.shift === section.shift;
  const rows = [];
  STORE.changeovers.filter(inSection).forEach(co => rows.push({
    type: 'log', kind: 'changeover', refId: co.id, date: co.date, shift: co.shift, time: co.time,
    title: 'Changeover', icon: 'img/log/changeover.svg', by: co.by, byType: co.byType,
  }));
  STORE.checklists.filter(c => inSection(c) && (c.status === 'successful' || c.status === 'unsuccessful')).forEach(cl => rows.push({
    type: 'log', kind: 'checklist', refId: cl.id, date: cl.date, shift: cl.shift, time: cl.time,
    title: 'Checklist', icon: `img/log/checklist-${cl.status}.svg`, by: cl.by, byType: cl.byType,
  }));
  return rows;
}

// ═══════════════════════════════════════
// ACTIONS (from the item dialog)
// ═══════════════════════════════════════
const ShiftActions = {
  editChangeover(id, fields, username) {
    const co = STORE.changeovers.find(c => c.id === id);
    if (!co) return false;
    const changed = ['product', 'target', 'lot', 'note'].some(k => (co[k] || '') !== (fields[k] || ''));
    if (changed) Object.assign(co, fields, actorFor(username, co.date, co.shift, co.time));
    return changed;
  },
  deleteChangeover(id) {
    const i = STORE.changeovers.findIndex(c => c.id === id);
    if (i >= 0) STORE.changeovers.splice(i, 1);
  },
  saveChecklist(id, results, username) {
    const cl = STORE.checklists.find(c => c.id === id);
    if (!cl) return false;
    const changed = cl.results.some((v, i) => (v ?? null) !== (results[i] ?? null));
    if (!changed) return false;
    cl.results = [...results];
    cl.status = computeStatus(templateById(cl.templateId), cl.results);
    Object.assign(cl, actorFor(username, cl.date, cl.shift, cl.time));
    return true;
  },
  deleteChecklist(id) {
    const i = STORE.checklists.findIndex(c => c.id === id);
    if (i >= 0) STORE.checklists.splice(i, 1);
  },
};

// ═══════════════════════════════════════
// SEED
// ═══════════════════════════════════════
(function seed() {
  const SVU = 'fbf-user@evocon.com';

  // 1. Seeded 'changeover' entries → changeover records, made by the operator who marked them
  const targets = [5000, 6000, 4000, 5000];
  SHIFT_DIARY_DATA.filter(e => e.type === 'changeover').forEach((e, i) => {
    STORE.changeovers.push({
      id: nextId('co'), date: e.date, shift: e.shift, time: e.time,
      product: e.toProduct, target: targets[i % targets.length],
      lot: `L${e.date.slice(5, 7)}${e.date.slice(8, 10)}-${i + 1}`, note: '',
      by: e.author, byType: e.authorType,
    });
  });

  // 2. Checklists for every shift with data
  const sections = [...new Set(SHIFT_DIARY_DATA.map(e => e.date + '|' + e.shift))].sort();
  const PLAN = {
    Day:   [['06:20', 'startup'], ['08:00', 'quality'], ['10:00', 'quality'], ['11:30', 'hygiene'], ['12:00', 'quality']],
    Night: [['18:20', 'startup'], ['20:00', 'quality'], ['21:40', 'hygiene'], ['22:00', 'quality']],
  };
  const GOOD = { startup: ['yes', 74, true, ''], quality: [499, 1.6, 'yes'], hygiene: ['yes', true, 'yes'] };

  sections.forEach((key, si) => {
    const [date, shift] = key.split('|');
    PLAN[shift].forEach(([time, tid], pi) => {
      const t = templateById(tid);
      const cl = { id: nextId('cl'), date, shift, time, templateId: tid, name: t.name,
                   status: 'new', results: t.tasks.map(() => null), by: '', byType: undefined };
      // last check of every other shift was never done: Missed, no log row
      if (pi === PLAN[shift].length - 1 && si % 2 === 0) { cl.status = 'missed'; STORE.checklists.push(cl); return; }
      const results = [...GOOD[tid]];
      if (tid === 'quality' && pi === (si % 2 ? 2 : 1)) results[0] = 492;   // one quality check per shift: fill level out of range
      if (tid === 'startup' && si % 3 === 1) results[3] = 'Slight leak at filler valve 3, watch it';
      cl.results = results;
      cl.status = computeStatus(t, results);
      Object.assign(cl, actorFor(SVU, date, shift, time));
      STORE.checklists.push(cl);
    });
  });
})();
