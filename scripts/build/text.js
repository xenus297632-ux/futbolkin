function normalizeText(value) {
  return String(value || '')
    .replace(/ё/g, 'е')
    .replace(/[«»“”„]/g, '"')
    .replace(/[–—]/g, '-')
    .replace(/[^a-zа-я0-9\-\s".]+/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function unique(values) {
  return Array.from(new Set(values.filter(Boolean)));
}

function getProductText(product) {
  // Важно: описание WB часто содержит универсальный SEO-текст
  // с праздниками и подарками, поэтому для классификации используем
  // более точные поля карточки.
  return normalizeText([
    product.title,
    product.picture,
    product.collection,
    product.purpose,
    product.sellerCategory,
    product.gender,
    product.color,
    product.vendorCode,
    product.id,
  ].filter(Boolean).join(' '));
}

function getSearchText(product) {
  return normalizeText([
    product.id,
    product.vendorCode,
    product.title,
    product.description,
    product.category,
    product.categoryTitle,
    product.gender,
    product.collection,
    product.picture,
    product.purpose,
    product.color,
    ...(product.tags || []),
    ...(product.categories || []),
  ].filter(Boolean).join(' '));
}

module.exports = { normalizeText, unique, getProductText, getSearchText };
