function normalizeWbUrl(wbUrl, id) {
  const url = String(wbUrl || '').trim();
  if (url) return url;
  if (!id) return '';
  return `https://www.wildberries.ru/catalog/${id}/detail.aspx`;
}

function firstImage(rawProduct) {
  if (Array.isArray(rawProduct.images) && rawProduct.images.length) return String(rawProduct.images[0] || '').trim();
  return String(rawProduct.image || rawProduct.photo || rawProduct.img || '').trim();
}

function normalizeProduct(rawProduct) {
  const id = String(rawProduct.id || rawProduct.nmId || rawProduct.article || rawProduct['Артикул WB'] || '').trim();
  const title = String(rawProduct.title || rawProduct.name || rawProduct.subjectName || rawProduct['Наименование'] || '').trim();
  const images = Array.isArray(rawProduct.images)
    ? rawProduct.images.map((item) => String(item || '').trim()).filter(Boolean)
    : firstImage(rawProduct) ? [firstImage(rawProduct)] : [];

  return {
    id,
    nmId: String(rawProduct.nmId || id || '').trim(),
    vendorCode: String(rawProduct.vendorCode || rawProduct['Артикул продавца'] || '').trim(),
    title,
    description: String(rawProduct.description || rawProduct['Описание'] || '').trim(),
    image: firstImage({ ...rawProduct, images }),
    images,
    wbUrl: normalizeWbUrl(rawProduct.wbUrl || rawProduct.url, id),
    gender: rawProduct.gender ? String(rawProduct.gender).trim() : '',
    brand: rawProduct.brand ? String(rawProduct.brand).trim() : '',
    color: rawProduct.color ? String(rawProduct.color).trim() : '',
    collection: rawProduct.collection ? String(rawProduct.collection).trim() : '',
    picture: rawProduct.picture ? String(rawProduct.picture).trim() : '',
    purpose: rawProduct.purpose ? String(rawProduct.purpose).trim() : '',
    sellerCategory: rawProduct.sellerCategory ? String(rawProduct.sellerCategory).trim() : '',
    composition: rawProduct.composition ? String(rawProduct.composition).trim() : '',
    sizes: Array.isArray(rawProduct.sizes) ? rawProduct.sizes : [],
    availableSizes: Array.isArray(rawProduct.availableSizes) ? rawProduct.availableSizes : [],
    sourceFiles: Array.isArray(rawProduct.sourceFiles) ? rawProduct.sourceFiles : [],
    sourceRows: Number(rawProduct.sourceRows || 0),
  };
}

module.exports = { normalizeProduct };
