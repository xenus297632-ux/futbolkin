const { unique, getSearchText } = require('./text');

function buildSearchText(product) {
  return getSearchText(product);
}

function buildSearchIndex(products) {
  return products.map((product) => ({
    id: product.id,
    title: product.title,
    category: product.category,
    categories: product.categories || [],
    tags: product.tags || [],
    searchText: product.searchText || buildSearchText(product),
  }));
}

module.exports = { buildSearchText, buildSearchIndex };
