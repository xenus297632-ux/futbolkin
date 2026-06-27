const { normalizeText } = require('./text');

function countBy(items, getKey) {
  const result = {};
  for (const item of items) {
    const key = getKey(item);
    if (!key) continue;
    result[key] = (result[key] || 0) + 1;
  }
  return Object.fromEntries(Object.entries(result).sort((a, b) => b[1] - a[1]));
}

function cleanTheme(title) {
  return normalizeText(title)
    .replace(/(^|\s)(футболка|майка)(\s|$)/g, ' ')
    .replace(/\s+(с принтом|принт на спине|принт|с надписью)\s+/g, ' ')
    .replace(/^c\s+/, '')
    .replace(/\s+/g, ' ')
    .trim() || normalizeText(title);
}

function buildUnknownThemes(products, fallbackCategory) {
  const groups = new Map();

  for (const product of products.filter((item) => item.category === fallbackCategory.id)) {
    const theme = cleanTheme(product.title);
    if (!groups.has(theme)) {
      groups.set(theme, { theme, count: 0, examples: [], tags: new Set() });
    }
    const group = groups.get(theme);
    group.count += 1;
    if (group.examples.length < 5) group.examples.push({ id: product.id, title: product.title });
    for (const tag of product.tags || []) group.tags.add(tag);
  }

  return Array.from(groups.values())
    .map((group) => ({
      theme: group.theme,
      count: group.count,
      tags: Array.from(group.tags).slice(0, 12),
      examples: group.examples,
    }))
    .sort((a, b) => b.count - a.count || a.theme.localeCompare(b.theme, 'ru'));
}

function buildReport({ rootSource, rootOutput, importMeta, rawProducts, products, duplicates, invalid, fallbackCategory }) {
  const tagStats = {};

  for (const product of products) {
    for (const tag of product.tags || []) {
      tagStats[tag] = (tagStats[tag] || 0) + 1;
    }
  }

  const sizeStats = {};
  for (const product of products) {
    for (const size of product.availableSizes || []) {
      sizeStats[size] = (sizeStats[size] || 0) + 1;
    }
  }

  const fallbackProducts = products
    .filter((product) => product.category === fallbackCategory.id)
    .slice(0, 300)
    .map((product) => ({ id: product.id, title: product.title, tags: product.tags || [] }));

  const unknownThemes = buildUnknownThemes(products, fallbackCategory);

  return {
    version: '4.0-knowledge-2',
    source: rootSource,
    output: rootOutput,
    import: importMeta || null,
    rawProducts: rawProducts.length,
    products: products.length,
    duplicatesRemoved: duplicates.length,
    invalidRemoved: invalid.length,
    categoryStats: countBy(products, (product) => product.categoryTitle),
    genderStats: countBy(products, (product) => product.gender || 'Не указан'),
    topTags: Object.fromEntries(Object.entries(tagStats).sort((a, b) => b[1] - a[1]).slice(0, 100)),
    sizeStats: Object.fromEntries(Object.entries(sizeStats).sort((a, b) => b[1] - a[1])),
    fallbackProducts,
    fallbackCount: fallbackProducts.length ? products.filter((product) => product.category === fallbackCategory.id).length : 0,
    unknownThemes: unknownThemes.slice(0, 200),
    unknownThemeCount: unknownThemes.length,
    duplicates: duplicates.slice(0, 300),
    invalid: invalid.slice(0, 300),
    recommendations: [
      'Теперь смотрите сначала unknownThemes: это сгруппированные неизвестные темы, а не отдельные карточки.',
      'Если тема повторяется много раз, добавляйте её в config/dictionaries.js или в отдельный словарь знаний.',
      'Для массовой WB-выгрузки кладите все Excel-файлы в data/wb и запускайте npm run build-products.',
      'Описание WB используется для поиска, но не для основной классификации, чтобы не ловить ложные праздники из SEO-текста.',
    ],
  };
}

module.exports = { buildReport };
