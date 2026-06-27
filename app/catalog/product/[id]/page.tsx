import { Footer } from '@/components/Footer';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { WbProductCard } from '@/components/WbProductCard';
import { buildCatalogUrl, categories } from '@/lib/catalog';
import { wbProducts } from '@/lib/products';

function getDesignTitle(title: string) {
  return title
    .replace(/^Футболка с надписью именная для\s*/i, '')
    .replace(/^Футболка с надписью\s*/i, '')
    .replace(/^Футболка\s*/i, '')
    .replace(/^именная\s*/i, '')
    .replace(/^детская\s*/i, '')
    .trim();
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = wbProducts.find((item) => String(item.id) === params.id);

  if (!product) {
    return (
      <main>
        <Header />

        <section className="section pageTitle">
          <p className="eyebrow">Товар не найден</p>
          <h1>Такой карточки нет в каталоге</h1>

          <Link href="/catalog" className="buttonPrimary">
            Вернуться в каталог
          </Link>
        </section>

        <Footer />
      </main>
    );
  }

  const designTitle = getDesignTitle(product.title);
  const productCategories = product.categories || [product.category];
  const primaryCategory = categories.find((category) => category.slug === product.category);
  const categoryTitle = primaryCategory?.title || product.categoryTitle || 'Каталог';
  const visibleTags = (product.tags || []).slice(0, 18);

  const relatedProducts = wbProducts
    .filter((item) => {
      if (item.id === product.id) return false;

      const itemCategories = item.categories || [item.category];
      const hasSameCategory = itemCategories.some((category) => productCategories.includes(category));
      const hasSameTag = (item.tags || []).some((tag) => (product.tags || []).includes(tag));

      return hasSameCategory || hasSameTag;
    })
    .slice(0, 6);

  return (
    <main>
      <Header />

      <section className="productDesignPage">
        <div className="productDesignImage">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="productDesignInfo">
          <div className="breadcrumbs">
            <Link href="/">Главная</Link>
            <span>/</span>
            <Link href="/catalog">Каталог</Link>
            <span>/</span>
            <Link href={`/catalog/category/${product.category}`}>
              {categoryTitle}
            </Link>
          </div>

          <p className="eyebrow">{categoryTitle}</p>

          <h1>{designTitle}</h1>

          <p className="productDesignLead">
            Дизайн из каталога ФУТБОЛКИН. Категории и теги определены
            автоматически на основе WB-выгрузки.
          </p>

          {visibleTags.length > 0 ? (
            <div className="catalogDesignFilters">
              {visibleTags.map((tag) => (
                <Link key={tag} href={buildCatalogUrl({ tag })}>
                  #{tag}
                </Link>
              ))}
            </div>
          ) : null}

          <div className="productDesignSpecs">
            <div>
              <span>Тип</span>
              <strong>Футболка с принтом</strong>
            </div>

            <div>
              <span>Коллекция</span>
              <strong>{categoryTitle}</strong>
            </div>

            <div>
              <span>Пол</span>
              <strong>{product.gender || 'Не указан'}</strong>
            </div>

            <div>
              <span>Цвет</span>
              <strong>{product.color || 'Не указан'}</strong>
            </div>

            <div>
              <span>Размеры</span>
              <strong>{product.availableSizes?.slice(0, 8).join(', ') || 'См. на WB'}</strong>
            </div>

            <div>
              <span>Артикул WB</span>
              <strong>{product.id}</strong>
            </div>
          </div>

          <div className="productDesignActions">
            <a
              href={product.wbUrl}
              target="_blank"
              rel="noreferrer"
              className="buttonPrimary"
            >
              Купить на Wildberries
            </a>

            <Link href="/catalog" className="buttonSecondary">
              Назад в каталог
            </Link>
          </div>
        </div>
      </section>

      <section className="section productsSection">
        <div className="v2SectionHeader">
          <p className="eyebrow">Похожие дизайны</p>
          <h2>Ещё по похожим темам</h2>
        </div>

        <div className="wbProductGrid compactProducts">
          {relatedProducts.map((item) => (
            <WbProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
