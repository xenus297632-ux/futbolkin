const fs = require('fs');
const path = require('path');
const { CATEGORIES, FALLBACK_CATEGORY } = require('../config/categories');
const { normalizeProduct } = require('./build/normalize');
const { getProductText } = require('./build/text');
const { detectSignals } = require('./build/detect');
const { buildTags } = require('./build/tags');
const { scoreCategory } = require('./build/classify');
const { buildSearchText, buildSearchIndex } = require('./build/search');
const { buildReport } = require('./build/report');
const { importWbXlsxFiles, getXlsxFiles } = require('./build/import-xlsx');

const ROOT_DIR = path.resolve(__dirname, '..');
const WB_INPUT_DIR = path.join(ROOT_DIR, 'data', 'wb');
const RAW_FILE = path.join(ROOT_DIR, 'data', 'products.raw.json');
const OUTPUT_FILE = path.join(ROOT_DIR, 'data', 'products.json');
const REPORT_FILE = path.join(ROOT_DIR, 'data', 'products.report.json');
const CATEGORIES_FILE = path.join(ROOT_DIR, 'data', 'categories.json');
const TAGS_FILE = path.join(ROOT_DIR, 'data', 'tags.json');
const SEARCH_INDEX_FILE = path.join(ROOT_DIR, 'data', 'search-index.json');

function readJson(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Файл не найден: ${filePath}`);
  }

  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

function loadSourceProducts() {
  const wbFiles = getXlsxFiles(WB_INPUT_DIR);

  if (wbFiles.length) {
    const imported = importWbXlsxFiles(WB_INPUT_DIR);
    return {
      rawProducts: imported.products,
      importMeta: imported.meta,
      sourceLabel: path.relative(ROOT_DIR, WB_INPUT_DIR),
    };
  }

  const rawProducts = readJson(RAW_FILE);
  if (!Array.isArray(rawProducts)) {
    throw new Error('data/products.raw.json должен быть JSON-массивом товаров. Или положите Excel-файлы WB в data/wb.');
  }

  return {
    rawProducts,
    importMeta: { source: path.relative(ROOT_DIR, RAW_FILE), mode: 'json' },
    sourceLabel: path.relative(ROOT_DIR, RAW_FILE),
  };
}

function unique(values) {
  return Array.from(new Set(values.filter(Boolean)));
}

function buildProducts() {
  const { rawProducts, importMeta, sourceLabel } = loadSourceProducts();
  const seenIds = new Set();
  const duplicates = [];
  const invalid = [];
  const products = [];

  for (const rawProduct of rawProducts) {
    const product = normalizeProduct(rawProduct);

    if (!product.id || !product.title) {
      invalid.push(product);
      continue;
    }

    if (seenIds.has(product.id)) {
      duplicates.push(product.id);
      continue;
    }

    seenIds.add(product.id);

    const classificationText = getProductText(product);
    const signals = detectSignals(classificationText);
    const tags = buildTags(product, signals);
    const { category, secondaryCategories } = scoreCategory(signals);
    const categories = unique([category.id, ...secondaryCategories.map((item) => item.id)]);

    const finalProduct = {
      ...product,
      category: category.id,
      categoryTitle: category.title,
      categories,
      tags,
    };

    finalProduct.searchText = buildSearchText(finalProduct);
    products.push(finalProduct);
  }

  const report = buildReport({
    rootSource: sourceLabel,
    rootOutput: path.relative(ROOT_DIR, OUTPUT_FILE),
    importMeta,
    rawProducts,
    products,
    duplicates,
    invalid,
    fallbackCategory: FALLBACK_CATEGORY,
  });

  const tags = Object.entries(report.topTags).map(([title, count]) => ({ title, count }));
  const searchIndex = buildSearchIndex(products);
  const categories = CATEGORIES.map((category) => ({
    ...category,
    count: products.filter((product) => product.category === category.id).length,
    totalWithSecondary: products.filter((product) => (product.categories || []).includes(category.id)).length,
  }));

  writeJson(OUTPUT_FILE, products);
  writeJson(REPORT_FILE, report);
  writeJson(CATEGORIES_FILE, categories);
  writeJson(TAGS_FILE, tags);
  writeJson(SEARCH_INDEX_FILE, searchIndex);

  console.log('==============================');
  console.log('ФУТБОЛКИН: build-products 4.0 knowledge-2');
  console.log('==============================');

  if (importMeta && importMeta.files) {
    console.log(`Excel-файлов WB: ${importMeta.files}`);
    console.log(`Строк WB после заголовков: ${importMeta.rows}`);
    console.log(`Карточек WB после объединения размеров: ${importMeta.cards}`);
  } else {
    console.log(`Источник: ${sourceLabel}`);
  }

  console.log(`Исходных товаров: ${report.rawProducts}`);
  console.log(`Готовых товаров: ${report.products}`);
  console.log(`Дублей удалено: ${report.duplicatesRemoved}`);
  console.log(`Некорректных удалено: ${report.invalidRemoved}`);
  console.log('');
  console.log('Категории:');

  Object.entries(report.categoryStats).forEach(([title, count]) => {
    console.log(`- ${title}: ${count}`);
  });

  console.log('');
  console.log('Топ тегов:');
  Object.entries(report.topTags)
    .slice(0, 20)
    .forEach(([title, count]) => {
      console.log(`- ${title}: ${count}`);
    });

  if (report.fallbackCount) {
    console.log('');
    console.log(`Без точной категории: ${report.fallbackCount}`);
    console.log(`Первые примеры см. в ${path.relative(ROOT_DIR, REPORT_FILE)}`);
  }

  console.log('');
  console.log(`Записано: ${path.relative(ROOT_DIR, OUTPUT_FILE)}`);
  console.log(`Категории: ${path.relative(ROOT_DIR, CATEGORIES_FILE)}`);
  console.log(`Теги: ${path.relative(ROOT_DIR, TAGS_FILE)}`);
  console.log(`Поиск: ${path.relative(ROOT_DIR, SEARCH_INDEX_FILE)}`);
  console.log(`Отчёт: ${path.relative(ROOT_DIR, REPORT_FILE)}`);
}

buildProducts();
