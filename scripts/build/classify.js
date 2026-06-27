const { CATEGORIES, FALLBACK_CATEGORY } = require('../../config/categories');

function valueScore(values, base) {
  return Array.isArray(values) && values.length ? base + values.length : 0;
}

function scoreCategory(signals) {
  const scores = {
    imennye: valueScore([...(signals.names || []), ...(signals.personalization || [])], 120),
    novogodnie: valueScore(signals.holidays, 115),
    detskie: valueScore(signals.children, 110),
    'pop-kultura': valueScore([...(signals.popCulture || []), ...(signals.games || []), ...(signals.anime || []), ...(signals.cartoons || []), ...(signals.movies || [])], 105),
    semya: valueScore(signals.family, 100),
    'armiya-23-fevralya': valueScore(signals.army, 95),
    sssr: valueScore(signals.retro, 90),
    yumor: valueScore(signals.humor, 85),
    zhivotnye: valueScore(signals.animals, 80),
    professii: valueScore(signals.professions, 75),
    muzyka: valueScore(signals.music, 70),
    'kino-serialy': valueScore(signals.movies, 68),
    'goroda-strany': valueScore(signals.countries, 66),
    kompanii: valueScore(signals.companies, 65),
    'den-rozhdeniya': valueScore(signals.birthday, 64),
    '8-marta': valueScore(signals.march8, 63),
    '9-maya': valueScore(signals.victoryDay, 62),
    'god-rozhdeniya': valueScore(signals.birthYear, 61),
    zodiak: valueScore(signals.zodiac, 60),
    'avto-moto': valueScore(signals.autoMoto, 58),
    eda: valueScore(signals.food, 57),
    sport: valueScore(signals.sport, 56),
    'rybalka-ohota': valueScore(signals.fishingHunting, 54),
    priroda: valueScore(signals.nature, 55),
    gadzhety: valueScore(signals.gadgets, 53),
    streetwear: valueScore([...(signals.streetwear || []), ...(signals.brandsStreetwear || [])], 52),
    vypusknoy: valueScore(signals.graduation, 50),
  };

  const sorted = Object.entries(scores)
    .filter(([, score]) => score > 0)
    .sort((a, b) => b[1] - a[1]);

  if (!sorted.length) {
    return { category: FALLBACK_CATEGORY, secondaryCategories: [] };
  }

  const mainCategory = CATEGORIES.find((category) => category.id === sorted[0][0]) || FALLBACK_CATEGORY;
  const secondaryCategories = sorted
    .slice(1)
    .map(([id]) => CATEGORIES.find((category) => category.id === id))
    .filter(Boolean);

  return { category: mainCategory, secondaryCategories };
}

module.exports = { scoreCategory };
