import Link from 'next/link';
import { categories } from '@/lib/catalog';

export function HomeCollections() {
  const mainCategory = categories[0];
  const secondaryCategories = categories.slice(1, 7);

  return (
    <section id="collections" className="editorialCollections">
      <div className="editorialCollectionsHead">
        <p className="eyebrow">Подборки</p>

        <div>
          <h2>Каталог идей, а не просто список товаров</h2>
          <p>
            Подборки помогают быстро найти принт под конкретный повод:
            подарок, имя, профессию, праздник, семью или чувство юмора.
          </p>
        </div>
      </div>

      <div className="editorialCollectionGrid">
        <Link
          href={`/catalog/category/${mainCategory.slug}`}
          className="editorialCollectionCard editorialCollectionLarge"
        >
          <div
            className="editorialCollectionImage"
            style={{ backgroundImage: `url(${mainCategory.image})` }}
          />

          <div className="editorialCollectionOverlay">
            <span>Главная подборка</span>
            <h3>{mainCategory.title}</h3>
            <p>{mainCategory.description}</p>
          </div>
        </Link>

        {secondaryCategories.map((category) => (
          <Link
            key={category.slug}
            href={`/catalog/category/${category.slug}`}
            className="editorialCollectionCard"
          >
            <div
              className="editorialCollectionImage"
              style={{ backgroundImage: `url(${category.image})` }}
            />

            <div className="editorialCollectionOverlay">
              <span>Коллекция</span>
              <h3>{category.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}