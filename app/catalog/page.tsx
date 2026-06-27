import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WbProductCard } from '@/components/WbProductCard';
import {
  buildCatalogUrl,
  catalogColors,
  catalogGenders,
  catalogTags,
  categories,
  getFilteredProducts,
} from '@/lib/catalog';
import { wbProducts, type WbProduct } from '@/lib/products';

type CatalogSearchParams = {
  q?: string;
  category?: string;
  tag?: string;
  gender?: string;
  color?: string;
  limit?: string;
  sort?: string;
};

function formatNumber(value: number) {
  return new Intl.NumberFormat('ru-RU').format(value);
}

function getCleanTagList() {
  const hiddenTags = new Set([
    'черный',
    'белый',
    'красный',
    'серый',
    'мужской',
    'женский',
    'детский',
    'детские',
    'детям',
    'детская',
    'праздник',
    'белый',
  ]);

  return catalogTags.filter((tag) => !hiddenTags.has(tag.title.toLowerCase()));
}

function getProductScore(product: WbProduct) {
  return (
    (product.tags?.length || 0) * 3 +
    (product.availableSizes?.length || 0) +
    (product.categories?.length || 0) * 2
  );
}

function sortProducts(products: WbProduct[], sort: string) {
  const sorted = [...products];

  if (sort === 'title') {
    return sorted.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  }

  if (sort === 'sizes') {
    return sorted.sort((a, b) => (b.availableSizes?.length || 0) - (a.availableSizes?.length || 0));
  }

  if (sort === 'new') {
    return sorted.sort((a, b) => Number(b.id) - Number(a.id));
  }

  return sorted.sort((a, b) => getProductScore(b) - getProductScore(a));
}

function catalogUrlWithSort(params: {
  query: string;
  category: string;
  tag: string;
  gender: string;
  color: string;
  sort?: string;
  limit?: number;
}) {
  const base = buildCatalogUrl({
    query: params.query,
    category: params.category,
    tag: params.tag,
    gender: params.gender,
    color: params.color,
    limit: params.limit,
  });

  if (!params.sort || params.sort === 'popular') return base;
  const separator = base.includes('?') ? '&' : '?';
  return `${base}${separator}sort=${encodeURIComponent(params.sort)}`;
}

export default function CatalogPage({
  searchParams,
}: {
  searchParams?: CatalogSearchParams;
}) {
  const query = searchParams?.q?.trim() || '';
  const selectedCategory = searchParams?.category || '';
  const selectedTag = searchParams?.tag || '';
  const selectedGender = searchParams?.gender || '';
  const selectedColor = searchParams?.color || '';
  const selectedSort = searchParams?.sort || 'popular';
  const rawLimit = Number(searchParams?.limit || 48);
  const limit = Number.isFinite(rawLimit) && rawLimit > 0 ? rawLimit : 48;

  const selectedCategoryData = categories.find(
    (category) => category.slug === selectedCategory
  );

  const filteredProducts = sortProducts(
    getFilteredProducts({
      query,
      category: selectedCategory,
      tag: selectedTag,
      gender: selectedGender,
      color: selectedColor,
    }),
    selectedSort
  );

  const products = filteredProducts.slice(0, limit);
  const hasMore = filteredProducts.length > products.length;
  const cleanTags = getCleanTagList();
  const topCategories = categories
    .filter((category) => category.slug !== 'vse')
    .slice(0, 14);

  const nextLimitUrl = catalogUrlWithSort({
    query,
    category: selectedCategory,
    tag: selectedTag,
    gender: selectedGender,
    color: selectedColor,
    sort: selectedSort,
    limit: limit + 48,
  });

  const hasActiveFilters = Boolean(
    query || selectedCategory || selectedTag || selectedGender || selectedColor
  );

  const activeChips = [
    selectedCategoryData ? { label: selectedCategoryData.title, href: buildCatalogUrl({ query, tag: selectedTag, gender: selectedGender, color: selectedColor }) } : null,
    selectedTag ? { label: `#${selectedTag}`, href: buildCatalogUrl({ query, category: selectedCategory, gender: selectedGender, color: selectedColor }) } : null,
    selectedGender ? { label: selectedGender, href: buildCatalogUrl({ query, category: selectedCategory, tag: selectedTag, color: selectedColor }) } : null,
    selectedColor ? { label: selectedColor, href: buildCatalogUrl({ query, category: selectedCategory, tag: selectedTag, gender: selectedGender }) } : null,
  ].filter(Boolean) as Array<{ label: string; href: string }>;

  const heroTitle = query
    ? `Поиск: ${query}`
    : selectedCategoryData
      ? selectedCategoryData.title
      : selectedTag
        ? `Тема: ${selectedTag}`
        : 'Каталог принтов';

  return (
    <main className="catalogRedesignPage">
      <Header />

      <section className="catalogRedesignHero">
        <div className="catalogRedesignHeroText">
          <p className="eyebrow">ФУТБОЛКИН / умный каталог</p>
          <h1>{heroTitle}</h1>
          <p>
            {selectedCategoryData?.description ||
              `Быстрый поиск по ${formatNumber(wbProducts.length)} карточкам Wildberries, категориям, тегам, полу, цвету и размерам.`}
          </p>
        </div>

        <form className="catalogRedesignSearch" action="/catalog">
          <label htmlFor="catalogSearch">Найти дизайн</label>
          <div>
            <input
              id="catalogSearch"
              type="search"
              name="q"
              placeholder="Например: папа, рыбалка, музыка, Minecraft"
              defaultValue={query}
            />
            {selectedCategory ? <input type="hidden" name="category" value={selectedCategory} /> : null}
            {selectedTag ? <input type="hidden" name="tag" value={selectedTag} /> : null}
            {selectedGender ? <input type="hidden" name="gender" value={selectedGender} /> : null}
            {selectedColor ? <input type="hidden" name="color" value={selectedColor} /> : null}
            {selectedSort !== 'popular' ? <input type="hidden" name="sort" value={selectedSort} /> : null}
            <button type="submit">Найти</button>
          </div>
        </form>
      </section>

      <section className="catalogRedesignStats" aria-label="Статистика каталога">
        <div>
          <strong>{formatNumber(wbProducts.length)}</strong>
          <span>карточек WB</span>
        </div>
        <div>
          <strong>{categories.length}</strong>
          <span>категории</span>
        </div>
        <div>
          <strong>{catalogTags.length}</strong>
          <span>топ-тегов</span>
        </div>
        <div>
          <strong>{formatNumber(filteredProducts.length)}</strong>
          <span>найдено сейчас</span>
        </div>
      </section>

      <section className="catalogRedesignLayout">
        <aside className="catalogRedesignSidebar" aria-label="Фильтры каталога">
          <div className="catalogRedesignSideHead">
            <strong>Фильтры</strong>
            {hasActiveFilters ? <Link href="/catalog">Сбросить</Link> : null}
          </div>

          {activeChips.length > 0 || query ? (
            <div className="catalogRedesignActive">
              <span>Выбрано</span>
              <div>
                {query ? <Link href={buildCatalogUrl({ category: selectedCategory, tag: selectedTag, gender: selectedGender, color: selectedColor })}>“{query}” ×</Link> : null}
                {activeChips.map((chip) => (
                  <Link key={chip.label} href={chip.href}>{chip.label} ×</Link>
                ))}
              </div>
            </div>
          ) : null}

          <div className="catalogRedesignFilterBlock">
            <h3>Категории</h3>
            <Link
              href={buildCatalogUrl({ query, tag: selectedTag, gender: selectedGender, color: selectedColor })}
              className={!selectedCategory ? 'isActive' : ''}
            >
              <span>Все товары</span>
              <em>{formatNumber(wbProducts.length)}</em>
            </Link>
            {topCategories.map((category) => (
              <Link
                key={category.slug}
                href={buildCatalogUrl({
                  query,
                  category: category.slug,
                  tag: selectedTag,
                  gender: selectedGender,
                  color: selectedColor,
                })}
                className={selectedCategory === category.slug ? 'isActive' : ''}
              >
                <span>{category.title}</span>
                {category.count ? <em>{formatNumber(category.count)}</em> : null}
              </Link>
            ))}
          </div>

          <div className="catalogRedesignFilterBlock">
            <h3>Популярные темы</h3>
            {cleanTags.slice(0, 22).map((tag) => (
              <Link
                key={tag.title}
                href={buildCatalogUrl({
                  query,
                  category: selectedCategory,
                  tag: tag.title,
                  gender: selectedGender,
                  color: selectedColor,
                })}
                className={selectedTag === tag.title ? 'isActive' : ''}
              >
                <span>#{tag.title}</span>
                <em>{formatNumber(tag.count)}</em>
              </Link>
            ))}
          </div>

          <div className="catalogRedesignFilterBlock smallGrid">
            <h3>Пол</h3>
            {catalogGenders.map((gender) => (
              <Link
                key={gender}
                href={buildCatalogUrl({
                  query,
                  category: selectedCategory,
                  tag: selectedTag,
                  gender,
                  color: selectedColor,
                })}
                className={selectedGender === gender ? 'isActive' : ''}
              >
                <span>{gender}</span>
              </Link>
            ))}
          </div>

          <div className="catalogRedesignFilterBlock smallGrid">
            <h3>Цвет</h3>
            {catalogColors.slice(0, 14).map((color) => (
              <Link
                key={color}
                href={buildCatalogUrl({
                  query,
                  category: selectedCategory,
                  tag: selectedTag,
                  gender: selectedGender,
                  color,
                })}
                className={selectedColor === color ? 'isActive' : ''}
              >
                <span>{color}</span>
              </Link>
            ))}
          </div>
        </aside>

        <section className="catalogRedesignContent">
          <div className="catalogRedesignToolbar">
            <div>
              <p className="eyebrow">Результаты</p>
              <h2>{formatNumber(filteredProducts.length)} товаров</h2>
            </div>

            <div className="catalogRedesignSort" aria-label="Сортировка">
              {[
                ['popular', 'Популярные'],
                ['new', 'Новые'],
                ['sizes', 'Больше размеров'],
                ['title', 'По названию'],
              ].map(([sort, label]) => (
                <Link
                  key={sort}
                  href={catalogUrlWithSort({
                    query,
                    category: selectedCategory,
                    tag: selectedTag,
                    gender: selectedGender,
                    color: selectedColor,
                    sort,
                  })}
                  className={selectedSort === sort ? 'isActive' : ''}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div className="catalogRedesignQuickTags">
            {cleanTags.slice(0, 12).map((tag) => (
              <Link
                key={tag.title}
                href={buildCatalogUrl({
                  query,
                  category: selectedCategory,
                  tag: tag.title,
                  gender: selectedGender,
                  color: selectedColor,
                })}
                className={selectedTag === tag.title ? 'isActive' : ''}
              >
                {tag.title}
              </Link>
            ))}
          </div>

          {products.length > 0 ? (
            <>
              <div className="catalogRedesignGrid">
                {products.map((product) => (
                  <WbProductCard key={product.id} product={product} />
                ))}
              </div>

              {hasMore ? (
                <div className="catalogRedesignMore">
                  <Link href={nextLimitUrl}>
                    Показать ещё {Math.min(48, filteredProducts.length - products.length)}
                  </Link>
                  <span>
                    Показано {formatNumber(products.length)} из {formatNumber(filteredProducts.length)}
                  </span>
                </div>
              ) : null}
            </>
          ) : (
            <div className="catalogRedesignEmpty">
              <h3>Ничего не найдено</h3>
              <p>
                Попробуйте убрать часть фильтров или ввести более короткий запрос:
                «папа», «музыка», «игры», «новый год», «рыбалка».
              </p>
              <Link href="/catalog">Сбросить фильтры</Link>
            </div>
          )}
        </section>
      </section>

      <Footer />
    </main>
  );
}
