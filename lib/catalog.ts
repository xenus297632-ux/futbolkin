import categoryData from '@/data/categories.json';
import tagData from '@/data/tags.json';
import { WbProduct, wbProducts } from './products';

export type Category = {
  title: string;
  slug: string;
  description: string;
  badge?: string;
  image: string;
  count?: number;
  totalWithSecondary?: number;
};

export type CatalogTag = {
  title: string;
  count: number;
};

export type CatalogFilters = {
  query?: string;
  category?: string;
  tag?: string;
  gender?: string;
  color?: string;
};

export const wbSellerUrl = 'https://www.wildberries.ru/seller/431688';

const CATEGORY_META: Record<string, Omit<Category, 'slug' | 'title' | 'count' | 'totalWithSecondary'>> = {
  imennye: {
    description: 'Футболки с именами, фамилиями и персональными надписями.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    badge: 'Хит',
  },
  novogodnie: {
    description: 'Праздничные футболки для семьи, подарков и фотосессий.',
    image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=900&q=80',
    badge: 'Сезон',
  },
  detskie: {
    description: 'Яркие футболки для детей и подростков.',
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=80',
  },
  'pop-kultura': {
    description: 'Аниме, игры, мемные персонажи и популярные принты.',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80',
  },
  semya: {
    description: 'Футболки для мамы, папы, бабушки, дедушки, мужа и жены.',
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=80',
  },
  'armiya-23-fevralya': {
    description: 'Патриотические, армейские и подарочные футболки.',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
  },
  sssr: {
    description: 'Ретро-принты, советская эстетика и ностальгические дизайны.',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
  },
  yumor: {
    description: 'Смешные футболки для себя, друзей, семьи и работы.',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
  },
  zhivotnye: {
    description: 'Кошки, собаки, волки, медведи и другие популярные принты.',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=80',
  },
  professii: {
    description: 'Принты для водителей, строителей, врачей, учителей и мастеров.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
  },
  muzyka: {
    description: 'Футболки с музыкантами, группами, роком и музыкальными образами.',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=900&q=80',
  },
  'kino-serialy': {
    description: 'Фильмы, сериалы, герои и культовые персонажи.',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=80',
  },
  'goroda-strany': {
    description: 'Города, страны, флаги, регионы и локальная идентичность.',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80',
  },
  'den-rozhdeniya': {
    description: 'Футболки на день рождения, юбилей и праздничные подарки.',
    image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80',
  },
  '9-maya': {
    description: 'Патриотические дизайны ко Дню Победы.',
    image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=900&q=80',
  },
  '8-marta': {
    description: 'Футболки к 8 марта и женским праздникам.',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=80',
  },
  zodiak: {
    description: 'Знаки зодиака, гороскопы и астрологические принты.',
    image: 'https://images.unsplash.com/photo-1532968961962-8a0cb3a2d4f5?auto=format&fit=crop&w=900&q=80',
  },
  'avto-moto': {
    description: 'Авто, мото, гараж, водители и автомобильная тематика.',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80',
  },
  sport: {
    description: 'Футболки про спорт, тренировки, команды и активный образ жизни.',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=80',
  },
  'rybalka-ohota': {
    description: 'Футболки для отдыха, природы, рыбалки, охоты и дачи.',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
  },
  streetwear: {
    description: 'Уличный стиль, бренды, oversize и современные принты.',
    image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80',
  },
  kompanii: {
    description: 'Компании, организации, корпоративные и узнаваемые принты.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
  },
  'eda-napitki': {
    description: 'Еда, напитки, сладости и забавные гастро-принты.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
  },
  'gadzhety-tehnologii': {
    description: 'Гаджеты, технологии, интернет и цифровая культура.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  },
  'god-rozhdeniya': {
    description: 'Футболки с годом рождения и персональными датами.',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
  },
  'tsvety-priroda': {
    description: 'Цветы, растения, природа и лёгкие летние принты.',
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80',
  },
  vypusknoy: {
    description: 'Футболки для школы, выпускников и последнего звонка.',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80',
  },
  vse: {
    description: 'Большой каталог дизайнов ФУТБОЛКИН на Wildberries.',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80',
  },
};

export const categories: Category[] = (categoryData as Array<{
  id: string;
  title: string;
  count?: number;
  totalWithSecondary?: number;
}>).map((category) => ({
  title: category.title,
  slug: category.id,
  count: category.count,
  totalWithSecondary: category.totalWithSecondary,
  ...(CATEGORY_META[category.id] || CATEGORY_META.vse),
}));

export const catalogTags: CatalogTag[] = (tagData as CatalogTag[])
  .filter((tag) => tag.title && tag.count > 1)
  .slice(0, 60);

export const catalogGenders = Array.from(
  new Set(wbProducts.map((product) => product.gender).filter(Boolean) as string[])
).sort((a, b) => a.localeCompare(b, 'ru'));

export const catalogColors = Array.from(
  new Set(wbProducts.map((product) => product.color).filter(Boolean) as string[])
)
  .sort((a, b) => a.localeCompare(b, 'ru'))
  .slice(0, 24);

export const featuredProducts = [
  { title: 'Коллекция: папе и дедушке', category: 'Подарки', price: 'от 699 ₽' },
  { title: 'Именные футболки', category: 'Имена', price: 'от 799 ₽' },
  { title: 'Футболки с юмором', category: 'Юмор', price: 'от 699 ₽' },
  { title: 'СССР и ретро-принты', category: 'Ретро', price: 'от 799 ₽' },
  { title: 'Армия и 23 февраля', category: 'Праздники', price: 'от 749 ₽' },
  { title: 'Новогодние футболки', category: 'Сезон', price: 'от 749 ₽' },
];

export function getProductsByCategorySlug(slug: string) {
  if (slug === 'vse') return wbProducts;
  return wbProducts.filter((product) => (product.categories || [product.category]).includes(slug));
}

export function productMatchesQuery(product: WbProduct, rawQuery: string) {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return true;

  const words = query.split(/\s+/).filter(Boolean);
  const text = [
    product.title,
    product.category,
    product.categoryTitle,
    product.gender,
    product.brand,
    product.color,
    product.collection,
    product.picture,
    product.purpose,
    product.id,
    product.searchText,
    ...(product.tags || []),
    ...(product.categories || []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  return words.every((word) => text.includes(word));
}

export function getFilteredProducts(filters: CatalogFilters) {
  const query = filters.query?.trim() || '';
  const category = filters.category || '';
  const tag = filters.tag?.trim().toLowerCase() || '';
  const gender = filters.gender || '';
  const color = filters.color || '';

  return wbProducts.filter((product) => {
    const matchesCategory = category
      ? (product.categories || [product.category]).includes(category)
      : true;

    const matchesTag = tag
      ? (product.tags || []).some((productTag) => productTag.toLowerCase() === tag)
      : true;

    const matchesGender = gender ? product.gender === gender : true;
    const matchesColor = color ? product.color === color : true;

    return (
      matchesCategory &&
      matchesTag &&
      matchesGender &&
      matchesColor &&
      productMatchesQuery(product, query)
    );
  });
}

export function buildCatalogUrl(filters: CatalogFilters & { limit?: number | string }) {
  const params = new URLSearchParams();

  if (filters.query) params.set('q', filters.query);
  if (filters.category) params.set('category', filters.category);
  if (filters.tag) params.set('tag', filters.tag);
  if (filters.gender) params.set('gender', filters.gender);
  if (filters.color) params.set('color', filters.color);
  if (filters.limit) params.set('limit', String(filters.limit));

  const query = params.toString();
  return query ? `/catalog?${query}` : '/catalog';
}
