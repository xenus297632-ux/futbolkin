const { unique, normalizeText } = require('./text');

function has(values) {
  return Array.isArray(values) && values.length > 0;
}

function add(tags, ...values) {
  for (const value of values.flat()) {
    const tag = normalizeText(value);
    if (tag) tags.push(tag);
  }
}

function buildTags(product, signals) {
  const tags = [];

  if (has(signals.names) || has(signals.personalization)) add(tags, 'именная', signals.names);
  if (has(signals.family)) add(tags, 'семья', signals.family);
  if (has(signals.holidays)) add(tags, 'новый год', 'праздник', signals.holidays);
  if (has(signals.army)) add(tags, 'армия', '23 февраля', signals.army);
  if (has(signals.professions)) add(tags, 'профессии', signals.professions);
  if (has(signals.retro)) add(tags, 'ссср', 'ретро', 'ностальгия', signals.retro);
  if (has(signals.popCulture)) add(tags, 'поп-культура', 'игры', 'аниме', signals.popCulture);
  if (has(signals.animals)) add(tags, 'животные', signals.animals);
  if (has(signals.humor)) add(tags, 'юмор', 'мемы', signals.humor);
  if (has(signals.fishingHunting)) add(tags, 'рыбалка', 'охота', 'дача', signals.fishingHunting);
  if (has(signals.children)) add(tags, 'детские', 'детям', signals.children);
  if (has(signals.music)) add(tags, 'музыка', 'артисты', signals.music);
  if (has(signals.games)) add(tags, 'игры', signals.games);
  if (has(signals.anime)) add(tags, 'аниме', signals.anime);
  if (has(signals.cartoons)) add(tags, 'мультфильмы', signals.cartoons);
  if (has(signals.movies)) add(tags, 'кино', 'сериалы', signals.movies);
  if (has(signals.countries)) add(tags, 'города', 'страны', 'флаги', signals.countries);
  if (has(signals.companies)) add(tags, 'компании', 'организации', signals.companies);
  if (has(signals.birthday)) add(tags, 'день рождения', 'подарок', signals.birthday);
  if (has(signals.birthYear)) add(tags, 'год рождения', 'год выпуска', signals.birthYear);
  if (has(signals.march8)) add(tags, '8 марта', 'женский праздник', signals.march8);
  if (has(signals.victoryDay)) add(tags, '9 мая', 'день победы', signals.victoryDay);
  if (has(signals.zodiac)) add(tags, 'зодиак', 'гороскоп', signals.zodiac);
  if (has(signals.autoMoto)) add(tags, 'авто', 'мото', signals.autoMoto);
  if (has(signals.food)) add(tags, 'еда', signals.food);
  if (has(signals.nature)) add(tags, 'природа', 'цветы', signals.nature);
  if (has(signals.gadgets)) add(tags, 'гаджеты', 'технологии', signals.gadgets);
  if (has(signals.sport)) add(tags, 'спорт', signals.sport);
  if (has(signals.streetwear) || has(signals.brandsStreetwear)) add(tags, 'стритвир', 'бренды', signals.streetwear || [], signals.brandsStreetwear || []);
  if (has(signals.graduation)) add(tags, 'выпускной', 'школа', signals.graduation);

  const gender = normalizeText(product.gender);
  if (gender.includes('жен')) add(tags, 'женский');
  if (gender.includes('муж')) add(tags, 'мужской');

  const color = normalizeText(product.color);
  if (color) add(tags, color);

  return unique(tags);
}

module.exports = { buildTags };
