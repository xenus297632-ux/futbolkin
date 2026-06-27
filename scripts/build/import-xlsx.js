const fs = require('fs');
const path = require('path');

const XLSX_EXTENSIONS = new Set(['.xlsx', '.xls']);

function requireXlsxPackage() {
  try {
    return require('xlsx');
  } catch (error) {
    throw new Error(
      'Для чтения Excel-выгрузок нужен пакет xlsx. Выполните: npm install, затем повторите npm run build-products.'
    );
  }
}

function unique(values) {
  return Array.from(new Set(values.filter(Boolean)));
}

function clean(value) {
  return String(value ?? '').replace(/\s+/g, ' ').trim();
}

function splitImages(value) {
  return unique(
    clean(value)
      .split(';')
      .map((item) => clean(item))
      .filter((item) => /^https?:\/\//i.test(item))
  );
}

function sortSizes(sizes) {
  const order = ['xxs', 'xs', 's', 'm', 'l', 'xl', 'xxl', '2xl', '3xl', '4xl', '5xl', '6xl'];
  return [...sizes].sort((a, b) => {
    const aa = order.indexOf(clean(a.size).toLowerCase());
    const bb = order.indexOf(clean(b.size).toLowerCase());
    if (aa !== -1 || bb !== -1) return (aa === -1 ? 999 : aa) - (bb === -1 ? 999 : bb);
    return clean(a.size).localeCompare(clean(b.size), 'ru');
  });
}

function findHeaderRow(rows) {
  return rows.findIndex((row) => row.includes('Артикул WB') && row.includes('Наименование'));
}

function buildRowObject(headers, row) {
  const obj = {};
  headers.forEach((header, index) => {
    if (header) obj[header] = row[index] ?? '';
  });
  return obj;
}

function getXlsxFiles(inputDir) {
  if (!fs.existsSync(inputDir)) return [];

  return fs.readdirSync(inputDir)
    .filter((fileName) => XLSX_EXTENSIONS.has(path.extname(fileName).toLowerCase()))
    .map((fileName) => path.join(inputDir, fileName));
}

function importWbXlsxFiles(inputDir) {
  const XLSX = requireXlsxPackage();
  const files = getXlsxFiles(inputDir);

  if (!files.length) {
    return { products: [], meta: { files: 0, rows: 0, cards: 0, source: inputDir } };
  }

  const cards = new Map();
  let totalRows = 0;
  const skippedRows = [];

  for (const filePath of files) {
    const workbook = XLSX.readFile(filePath, { cellDates: false });
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });
    const headerIndex = findHeaderRow(rows);

    if (headerIndex === -1) {
      skippedRows.push({ file: path.basename(filePath), reason: 'Не найдена строка заголовков' });
      continue;
    }

    const headers = rows[headerIndex].map(clean);

    for (const row of rows.slice(headerIndex + 1)) {
      const item = buildRowObject(headers, row);
      const id = clean(item['Артикул WB']);
      const title = clean(item['Наименование']);

      if (!/^\d+$/.test(id) || !title) {
        continue;
      }

      totalRows += 1;

      const photos = splitImages(item['Фото']);
      const size = clean(item['Размер']);
      const russianSize = clean(item['Рос. размер']);
      const barcode = clean(item['Баркод']);
      const vendorCode = clean(item['Артикул продавца']);

      if (!cards.has(id)) {
        cards.set(id, {
          id,
          nmId: id,
          vendorCode,
          title,
          description: clean(item['Описание']),
          image: photos[0] || '',
          images: photos,
          wbUrl: `https://www.wildberries.ru/catalog/${id}/detail.aspx`,
          gender: clean(item['Пол']),
          brand: clean(item['Бренд']),
          color: clean(item['Цвет']),
          collection: clean(item['Коллекция']),
          picture: clean(item['Любимые герои']),
          purpose: clean(item['Назначение']),
          sellerCategory: clean(item['Категория продавца']),
          composition: clean(item['Состав']),
          sizes: [],
          sourceFiles: [path.basename(filePath)],
          sourceRows: 0,
        });
      }

      const card = cards.get(id);
      card.sourceRows += 1;
      card.vendorCode = card.vendorCode || vendorCode;
      card.description = card.description || clean(item['Описание']);
      card.gender = card.gender || clean(item['Пол']);
      card.brand = card.brand || clean(item['Бренд']);
      card.color = card.color || clean(item['Цвет']);
      card.collection = card.collection || clean(item['Коллекция']);
      card.picture = card.picture || clean(item['Любимые герои']);
      card.purpose = card.purpose || clean(item['Назначение']);
      card.sellerCategory = card.sellerCategory || clean(item['Категория продавца']);
      card.images = unique([...(card.images || []), ...photos]);
      card.image = card.image || card.images[0] || '';
      card.sourceFiles = unique([...(card.sourceFiles || []), path.basename(filePath)]);

      if (size || russianSize || barcode) {
        const sizeKey = `${size}|${russianSize}|${barcode}`;
        const exists = card.sizes.some((s) => `${s.size}|${s.russianSize}|${s.barcode}` === sizeKey);
        if (!exists) card.sizes.push({ size, russianSize, barcode });
      }
    }
  }

  const products = Array.from(cards.values()).map((card) => ({
    ...card,
    sizes: sortSizes(card.sizes),
    availableSizes: unique(sortSizes(card.sizes).map((item) => item.size)),
  }));

  return {
    products,
    meta: {
      source: inputDir,
      files: files.length,
      rows: totalRows,
      cards: products.length,
      skippedRows,
    },
  };
}

module.exports = { importWbXlsxFiles, getXlsxFiles };
