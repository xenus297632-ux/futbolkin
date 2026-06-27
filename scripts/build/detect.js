const { DICTIONARIES } = require('../../config/dictionaries');
const { normalizeText, unique } = require('./text');

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isLooseStem(word) {
  return word.length >= 6 && !word.includes(' ') && !['футбол'].includes(word);
}

function matchesTerm(text, term) {
  const word = normalizeText(term);
  if (!word) return false;

  // Короткие слова ищем как отдельные слова, чтобы "муж" не срабатывал на "мужской",
  // а "футбол" не срабатывал на "футболка".
  if (!isLooseStem(word)) {
    const pattern = new RegExp(`(^|[^a-zа-я0-9])${escapeRegExp(word)}($|[^a-zа-я0-9])`, 'i');
    return pattern.test(text);
  }

  // Длинные основы вроде "новогод", "советск", "военн" можно искать как часть слова.
  return text.includes(word);
}

function findDictionaryMatches(text, words) {
  return unique(words
    .map((word) => normalizeText(word))
    .filter((word) => matchesTerm(text, word)));
}


function detectNamePatterns(text) {
  const names = DICTIONARIES.names || [];
  const detected = [];

  for (const name of names) {
    const n = normalizeText(name);
    const patterns = [
      `для ${n}`,
      `есть ${n}`,
      `лучший ${n}`,
      `лучшая ${n}`,
      `самый лучший ${n}`,
      `самая лучшая ${n}`,
      `царь ${n}`,
      `королева ${n}`,
      `босс ${n}`,
      `легенда ${n}`,
    ];

    if (patterns.some((pattern) => text.includes(pattern))) detected.push(n);
  }

  return unique(detected);
}

function detectSignals(text) {
  const normalized = normalizeText(text);
  const signals = {};

  for (const [key, words] of Object.entries(DICTIONARIES)) {
    signals[key] = findDictionaryMatches(normalized, words);
  }

  signals.names = unique([...(signals.names || []), ...detectNamePatterns(normalized)]);

  if (/год выпуска\s+(19|20)\d{2}/i.test(normalized) || /vintage\s+(19|20)\d{2}/i.test(normalized)) {
    signals.birthYear = unique([...(signals.birthYear || []), 'год выпуска']);
  }

  return signals;
}

module.exports = { detectSignals };
