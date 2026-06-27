import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { buildCatalogUrl, categories, getProductsByCategorySlug } from '@/lib/catalog';
import { WbProductCard } from '@/components/WbProductCard';

export default function CategoryPage({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams?: { limit?: string };
}) {
  const category = categories.find((item) => item.slug === params.slug);

  if (!category) {
    notFound();
  }

  const rawLimit = Number(searchParams?.limit || 48);
  const limit = Number.isFinite(rawLimit) && rawLimit > 0 ? rawLimit : 48;
  const filteredProducts = getProductsByCategorySlug(params.slug);
  const products = filteredProducts.slice(0, limit);
  const hasMore = filteredProducts.length > products.length;

  const otherCategories = categories
    .filter((item) => item.slug !== params.slug)
    .slice(0, 8);

  return (
    <main>
      <Header />

      <section className="categoryDesignHero">
        <div className="breadcrumbs">
          <Link href="/">Главная</Link>
          <span>/</span>
          <Link href="/catalog">Каталог</Link>
          <span>/</span>
          <span>{category.title}</span>
        </div>

        <div className="categoryDesignHeroGrid">
          <div>
            <p className="eyebrow">Коллекция ФУТБОЛКИН</p>

            <h1>{category.title}</h1>

            <p>{category.description}</p>

            <div className="categoryHeroActions">
              <Link href="/catalog" className="buttonSecondary">
                Все категории
              </Link>

              <Link href={buildCatalogUrl({ category: params.slug })} className="buttonPrimary">
                Открыть с фильтрами
              </Link>
            </div>
          </div>

          <div
            className="categoryDesignPreview"
            style={{ backgroundImage: `url(${category.image})` }}
          />
        </div>
      </section>

      <section className="catalogDesignResult" id="products">
        <div className="catalogResultHead">
          <div>
            <p className="eyebrow">Товары коллекции</p>
            <h2>Футболки «{category.title}»</h2>
          </div>

          <span>{filteredProducts.length} товаров</span>
        </div>

        {products.length > 0 ? (
          <>
            <div className="wbProductGrid compactProducts">
              {products.map((product) => (
                <WbProductCard key={product.id} product={product} />
              ))}
            </div>

            {hasMore ? (
              <div className="loadMoreWrap">
                <Link
                  href={`/catalog/category/${params.slug}?limit=${limit + 48}`}
                  className="buttonSecondary"
                >
                  Показать ещё
                </Link>
              </div>
            ) : null}
          </>
        ) : (
          <div className="emptyCatalog">
            В этой коллекции пока нет товаров.
          </div>
        )}
      </section>

      <section className="categoryDesignMore">
        <div className="catalogResultHead">
          <div>
            <p className="eyebrow">Ещё подборки</p>
            <h2>Другие коллекции</h2>
          </div>
        </div>

        <div className="catalogDesignFilters">
          {otherCategories.map((item) => (
            <Link key={item.slug} href={`/catalog/category/${item.slug}`}>
              {item.title}
              {item.count ? ` · ${item.count}` : ''}
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
