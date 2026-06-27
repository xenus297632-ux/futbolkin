import Link from 'next/link';
import type { Category } from '@/lib/catalog';

const images: Record<string, string> = {
  imennye:
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80',
  pape:
    'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80',
  yumor:
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
  'sssr-retro':
    'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80',
  armiya:
    'https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=1200&q=80',
  detskie:
    'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=1200&q=80',
  zhivotnye:
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80',
  professii:
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
  semya:
    'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=80',
  'pop-kultura':
    'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80',
  vse:
    'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80',
};

export function CategoryCard({ category }: { category: Category }) {
  const image = images[category.slug] || images.vse;

  return (
    <Link
      href={`/catalog/category/${category.slug}`}
      className="categoryCard imageCategory"
    >
      <div
        className="categoryImage"
        style={{ backgroundImage: `url(${image})` }}
      >
        <div className="categoryOverlay">
          <div className="categoryLabel">Коллекция</div>

          <div className="categoryInfo">
            <h3>{category.title}</h3>
            <p>{category.description}</p>
            <span className="categoryArrow">Смотреть →</span>
          </div>
        </div>
      </div>
    </Link>
  );
}