import Link from 'next/link';
import type { WbProduct } from '@/lib/products';

function getDesignTitle(title: string) {
  const cleanedTitle = title
    .replace(/^Футболка с надписью именная для\s*/i, '')
    .replace(/^Футболка с надписью\s*/i, '')
    .replace(/^Футболка с принтом\s*/i, '')
    .replace(/^Футболка\s*/i, '')
    .replace(/^футболка\s*/i, '')
    .replace(/\s+футболка$/i, '')
    .replace(/^именная\s*/i, '')
    .replace(/^детская\s*/i, '')
    .trim();

  return cleanedTitle || title;
}

function getVisibleTags(product: WbProduct) {
  const hidden = new Set([
    product.gender?.toLowerCase(),
    product.color?.toLowerCase(),
    product.category?.toLowerCase(),
    product.categoryTitle?.toLowerCase(),
    'черный',
    'белый',
    'красный',
    'мужской',
    'женский',
    'детский',
    'детские',
    'детям',
  ].filter(Boolean));

  return (product.tags || [])
    .filter((tag) => !hidden.has(tag.toLowerCase()))
    .slice(0, 4);
}

export function WbProductCard({ product }: { product: WbProduct }) {
  const designTitle = getDesignTitle(product.title);
  const visibleTags = getVisibleTags(product);
  const sizePreview = product.availableSizes?.slice(0, 5) || [];
  const hiddenSizeCount = Math.max((product.availableSizes?.length || 0) - sizePreview.length, 0);

  return (
    <article className="catalogRedesignCard">
      <Link
        href={`/catalog/product/${product.id}`}
        className="catalogRedesignCardImage"
        aria-label={product.title}
      >
        <img src={product.image} alt={product.title} loading="lazy" />
        <span className="catalogRedesignCardBadge">WB</span>
        {product.categoryTitle ? <span className="catalogRedesignCardCategory">{product.categoryTitle}</span> : null}
      </Link>

      <div className="catalogRedesignCardBody">
        <div className="catalogRedesignCardMeta">
          {product.gender ? <span>{product.gender}</span> : null}
          {product.color ? <span>{product.color}</span> : null}
        </div>

        <h3>
          <Link href={`/catalog/product/${product.id}`}>{designTitle}</Link>
        </h3>

        {visibleTags.length > 0 ? (
          <div className="catalogRedesignCardTags">
            {visibleTags.map((tag) => (
              <Link key={tag} href={`/catalog?tag=${encodeURIComponent(tag)}`}>
                #{tag}
              </Link>
            ))}
          </div>
        ) : null}

        {sizePreview.length > 0 ? (
          <div className="catalogRedesignCardSizes" aria-label="Размеры">
            {sizePreview.map((size) => (
              <span key={size}>{size}</span>
            ))}
            {hiddenSizeCount > 0 ? <span>+{hiddenSizeCount}</span> : null}
          </div>
        ) : null}

        <div className="catalogRedesignCardActions">
          <Link href={`/catalog/product/${product.id}`}>Подробнее</Link>
          <a href={product.wbUrl} target="_blank" rel="noreferrer">На WB</a>
        </div>
      </div>
    </article>
  );
}
