/**
 * logic.js — Business logic for Shift Diary
 *
 * Provides:
 *  - Sorting & grouping entries into sections (date + shift)
 *  - Pagination by shift count (1 shift = date + shift name)
 *  - Date navigation helpers
 *  - Formatting utilities
 */

const DAY_NAMES = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const SHIFT_ORDER = { 'Day': 0, 'Night': 1 };
const SHIFTS_PER_PAGE = 10;

/**
 * Sort entries: newest date first, day shift before night, then oldest time first (chronological).
 */
function sortEntries(entries) {
  return [...entries].sort((a, b) => {
    if (a.date !== b.date) return b.date.localeCompare(a.date);
    const sa = SHIFT_ORDER[a.shift] ?? 0;
    const sb = SHIFT_ORDER[b.shift] ?? 0;
    if (sa !== sb) return sa - sb;
    return timeKey(a).localeCompare(timeKey(b));
  });
}

/** Night shift times after midnight sort after the evening ones. */
function timeKey(e) {
  return (e.shift === 'Night' && e.time < '12:00' ? '1' : '0') + e.time;
}

/**
 * Group sorted entries into sections.
 * Each section: { dateKey, shift, label, entries[] }
 */
function groupIntoSections(sortedEntries) {
  const groups = [];
  let currentKey = null;
  let currentGroup = null;

  for (const entry of sortedEntries) {
    const key = entry.date + '|' + entry.shift;
    if (key !== currentKey) {
      const d = new Date(entry.date + 'T00:00:00');
      const label = `${DAY_NAMES[d.getDay()]} ${pad2(d.getDate())}.${pad2(d.getMonth() + 1)} - ${entry.shift}`;
      currentGroup = { dateKey: entry.date, shift: entry.shift, label, entries: [] };
      groups.push(currentGroup);
      currentKey = key;
    }
    currentGroup.entries.push(entry);
  }
  return groups;
}

/**
 * Get all sections from raw data.
 */
function getAllSections(rawEntries) {
  return groupIntoSections(sortEntries(rawEntries));
}

/**
 * Paginate sections: return first `shiftCount` sections.
 */
function paginateSections(allSections, shiftCount) {
  return allSections.slice(0, shiftCount);
}

/**
 * Get unique dates from entries, sorted newest first.
 */
function getUniqueDates(entries) {
  const set = new Set(entries.map(e => e.date));
  return [...set].sort((a, b) => b.localeCompare(a));
}

/**
 * Format a date string (YYYY-MM-DD) to "DayName DD.MM"
 */
function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return `${DAY_NAMES[d.getDay()]} ${pad2(d.getDate())}.${pad2(d.getMonth() + 1)}`;
}

/**
 * Navigate to previous day (older) in the date list.
 * Returns the new date string, or null if already at oldest.
 */
function getPrevDay(currentDate, uniqueDates) {
  const idx = uniqueDates.indexOf(currentDate);
  return idx < uniqueDates.length - 1 ? uniqueDates[idx + 1] : null;
}

/**
 * Navigate to next day (newer) in the date list.
 * Returns the new date string, or null if already at newest.
 */
function getNextDay(currentDate, uniqueDates) {
  const idx = uniqueDates.indexOf(currentDate);
  return idx > 0 ? uniqueDates[idx - 1] : null;
}

/**
 * Get the latest (newest) date.
 */
function getLatestDate(uniqueDates) {
  return uniqueDates.length ? uniqueDates[0] : null;
}

/** Zero-pad to 2 digits */
function pad2(n) {
  return String(n).padStart(2, '0');
}
