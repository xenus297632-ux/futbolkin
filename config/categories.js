const CATEGORIES = [
  { id: 'imennye', title: 'Именные принты', priority: 120 },
  { id: 'novogodnie', title: 'Новогодняя коллекция', priority: 115 },
  { id: 'detskie', title: 'Детские принты', priority: 110 },
  { id: 'pop-kultura', title: 'Поп-культура / игры / аниме', priority: 105 },
  { id: 'semya', title: 'Семья', priority: 100 },
  { id: 'armiya-23-fevralya', title: 'Армия и 23 февраля', priority: 95 },
  { id: 'sssr', title: 'СССР и ностальгия', priority: 90 },
  { id: 'yumor', title: 'Юмор и мемы', priority: 85 },
  { id: 'zhivotnye', title: 'Животные', priority: 80 },
  { id: 'professii', title: 'Профессии', priority: 75 },
  { id: 'muzyka', title: 'Музыка и артисты', priority: 70 },
  { id: 'kino-serialy', title: 'Кино и сериалы', priority: 68 },
  { id: 'goroda-strany', title: 'Города, страны и флаги', priority: 66 },
  { id: 'kompanii', title: 'Компании и организации', priority: 65 },
  { id: 'eda', title: 'Еда и напитки', priority: 57 },
  { id: 'priroda', title: 'Цветы и природа', priority: 55 },
  { id: 'gadzhety', title: 'Гаджеты и технологии', priority: 53 },
  { id: 'den-rozhdeniya', title: 'День рождения', priority: 64 },
  { id: '8-marta', title: '8 марта', priority: 63 },
  { id: 'god-rozhdeniya', title: 'Год рождения', priority: 61 },
  { id: '9-maya', title: '9 мая', priority: 62 },
  { id: 'zodiak', title: 'Знаки зодиака', priority: 60 },
  { id: 'avto-moto', title: 'Авто и мото', priority: 58 },
  { id: 'sport', title: 'Спорт', priority: 56 },
  { id: 'rybalka-ohota', title: 'Рыбалка, охота и дача', priority: 54 },
  { id: 'streetwear', title: 'Бренды и стритвир', priority: 52 },
  { id: 'vypusknoy', title: 'Выпускной и школа', priority: 50 },
  { id: 'vse', title: 'Все дизайны', priority: 0 },
];

const FALLBACK_CATEGORY = CATEGORIES.find((category) => category.id === 'vse');
const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((category) => [category.id, category]));

module.exports = { CATEGORIES, FALLBACK_CATEGORY, CATEGORY_BY_ID };
