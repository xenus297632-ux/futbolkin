const CATEGORY_RULES = [
  {
    category: 'novogodnie',
    categoryTitle: 'Новогодняя коллекция',
    keywords: ['новогод', 'новый год', 'дед мороз', 'снегуроч', 'ёлк', 'елк', 'снежин', 'змей', 'змейка', 'змеёныш'],
  },
  {
    category: 'armiya-23-fevralya',
    categoryTitle: 'Армия и 23 февраля',
    keywords: ['вдв', '23 февраля', 'защитник', 'войска', 'армия', 'танк', 'солдат', 'военн', 'десант'],
  },
  {
    category: 'professii',
    categoryTitle: 'Профессии',
    keywords: ['повар', 'программист', 'учитель', 'инженер', 'механик', 'дальнобойщик', 'врач', 'доктор', 'водитель', 'строитель', 'бухгалтер', 'директор'],
  },
  {
    category: 'rybalka-ohota',
    categoryTitle: 'Рыбалка и охота',
    keywords: ['рыбалка', 'рыбак', 'рыбац', 'охота', 'охотник', 'охотнич', 'дача', 'дачник'],
  },
  {
    category: 'sssr',
    categoryTitle: 'СССР и ностальгия',
    keywords: ['ссср', 'советск', 'рожденный в ссср', 'рожденная в ссср', 'ретро', '90-е', 'ностальг'],
  },
  {
    category: 'pop-kultura',
    categoryTitle: 'Поп-культура',
    keywords: ['anime', 'аниме', 'roblox', 'роблокс', 'hello kitty', 'alphabet lore', 'garten of banban', 'chainsaw', 'человек бензопила', 'rainbow friends', 'smurf', 'смурф'],
  },
  {
    category: 'zhivotnye',
    categoryTitle: 'Животные',
    keywords: ['кот', 'котик', 'кошка', 'собака', 'пёс', 'пес', 'волк', 'медвед', 'животн', 'banana cat'],
  },
  {
    category: 'detskie',
    categoryTitle: 'Детские принты',
    keywords: ['детская', 'детский', 'детские', 'мальчик', 'девочка', 'сын', 'дочка', 'roblox', 'роблокс', 'rainbow friends'],
  },
  {
    category: 'semya',
    categoryTitle: 'Семья',
    keywords: ['папа', 'папе', 'мама', 'маме', 'дедушка', 'дедушке', 'бабушка', 'бабушке', 'дочь', 'сын', 'семья', 'семей', 'муж', 'жена', 'брат', 'сестра', 'парные', 'влюбленных'],
  },
  {
    category: 'yumor',
    categoryTitle: 'Юмор и приколы',
    keywords: ['мем', 'улыбаемся', 'прикол', 'шутка', 'смешн', 'юмор', 'сарказм', 'банан'],
  },
  {
    category: 'imennye',
    categoryTitle: 'Именные принты',
    keywords: ['именная', 'именной', 'имя', 'для андре', 'для ири', 'для саш', 'для ксюш', 'для наталь', 'для свет', 'для юл', 'для алис', 'есть андрей'],
  },
];

const FALLBACK_CATEGORY = {
  category: 'vse',
  categoryTitle: 'Все дизайны',
};

module.exports = {
  CATEGORY_RULES,
  FALLBACK_CATEGORY,
};
