import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WbProductCard } from '@/components/WbProductCard';
import { categories, catalogTags } from '@/lib/catalog';
import { homepageProducts } from '@/lib/products';

const newProducts = homepageProducts.slice(0, 8);

const heroChips = [
  { title: 'Папе', href: '/catalog?q=папе' },
  { title: 'Маме', href: '/catalog?q=маме' },
  { title: 'Музыка', href: '/catalog?category=muzyka' },
  { title: 'Игры', href: '/catalog?category=pop-kultura' },
  { title: 'Новый год', href: '/catalog?category=novogodnie' },
  { title: 'Юмор', href: '/catalog?category=yumor' },
];

const mainThemes = [
  {
    title: 'Именные',
    subtitle: 'Принты с именами и персональными надписями',
    href: '/catalog?category=imennye',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Подарки семье',
    subtitle: 'Папе, маме, дедушке, бабушке и близким',
    href: '/catalog?category=semya',
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Игры и аниме',
    subtitle: 'Поп-культура, герои, мемы и фандомы',
    href: '/catalog?category=pop-kultura',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Музыка',
    subtitle: 'Группы, артисты, рок и культовые принты',
    href: '/catalog?category=muzyka',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Новогодние',
    subtitle: 'Праздничные дизайны для подарков и фотосессий',
    href: '/catalog?category=novogodnie',
    image: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Детские',
    subtitle: 'Яркие футболки для детей и подростков',
    href: '/catalog?category=detskie',
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=80',
  },
];

const giftThemes = [
  { title: 'Папе', href: '/catalog?q=папе' },
  { title: 'Маме', href: '/catalog?q=маме' },
  { title: 'Дедушке', href: '/catalog?q=дедушке' },
  { title: 'Мужу', href: '/catalog?q=мужу' },
  { title: 'Коллеге', href: '/catalog?q=коллеге' },
  { title: 'Рыбаку', href: '/catalog?tag=рыбалка' },
  { title: 'Врачу', href: '/catalog?q=врач' },
  { title: 'Охотнику', href: '/catalog?tag=охота' },
];

const stats = [
  { value: '10 000+', label: 'дизайнов и идей' },
  { value: '2 300+', label: 'карточек в каталоге' },
  { value: 'WB', label: 'покупка через Wildberries' },
];

const topCategoryCount = categories.filter((category) => category.slug !== 'vse').length;
const topTags = catalogTags.slice(0, 12);

export default function HomePage() {
  return (
    <main className="homeV2">
      <Header />

      <section className="homeV2Hero">
        <div className="homeV2HeroInner">
          <div className="homeV2HeroText">
            <p className="homeV2Eyebrow">ФУТБОЛКИН / каталог принтов</p>
            <h1 className="homeV2HeroTitle">Найди принт, который говорит за тебя.</h1>
            <p className="homeV2Lead">
              Большой каталог футболок для подарков, семьи, профессий, юмора,
              музыки, игр и любимых увлечений.
            </p>

            <form action="/catalog" className="homeV2Search">
              <input
                name="q"
                placeholder="Что ищем? Например: папе, Андрей, врач, Новый год"
              />
              <button type="submit">Найти</button>
            </form>

            <div className="homeV2Chips" aria-label="Популярные запросы">
              {heroChips.map((chip) => (
                <Link key={chip.title} href={chip.href}>
                  {chip.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="homeV2HeroPanel">
            <div className="homeV2StatCard homeV2StatCardMain">
              <strong>10 000+</strong>
              <span>принтов для подарков, семьи и самовыражения</span>
            </div>
            <div className="homeV2MiniCards">
              <Link href="/catalog" className="homeV2MiniCard">
                <span>Каталог</span>
                <strong>{topCategoryCount}+ тематик</strong>
              </Link>
              <Link href="/catalog?tag=музыка" className="homeV2MiniCard accent">
                <span>Теги</span>
                <strong>умный поиск</strong>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="homeV2Section homeV2ThemesSection">
        <div className="homeV2SectionHead">
          <p className="homeV2Eyebrow">Популярные темы</p>
          <h2>Выбери направление — остальное найдёт каталог</h2>
          <p>
            Главная стала короче: только основные входы в каталог, поиск и
            несколько сильных подборок.
          </p>
        </div>

        <div className="homeV2ThemeGrid">
          {mainThemes.map((theme, index) => (
            <Link
              key={theme.title}
              href={theme.href}
              className={index === 0 ? 'homeV2ThemeCard large' : 'homeV2ThemeCard'}
              style={{ backgroundImage: `url(${theme.image})` }}
            >
              <span>Коллекция</span>
              <strong>{theme.title}</strong>
              <em>{theme.subtitle}</em>
            </Link>
          ))}
        </div>
      </section>

      <section className="homeV2Section homeV2GiftSection">
        <div className="homeV2SplitHead">
          <div>
            <p className="homeV2Eyebrow">Подарки</p>
            <h2>Быстрые подборки</h2>
          </div>
          <Link href="/catalog" className="homeV2TextLink">
            Смотреть весь каталог →
          </Link>
        </div>

        <div className="homeV2GiftGrid">
          {giftThemes.map((theme) => (
            <Link key={theme.title} href={theme.href} className="homeV2GiftCard">
              <span>Подарок</span>
              <strong>{theme.title}</strong>
              <em>Перейти →</em>
            </Link>
          ))}
        </div>
      </section>

      <section className="homeV2Section homeV2TagSection">
        <div className="homeV2SectionHead compact">
          <p className="homeV2Eyebrow">Поиск по интересам</p>
          <h2>Популярные теги</h2>
        </div>

        <div className="homeV2TagCloud">
          {topTags.map((tag) => (
            <Link key={tag.title} href={`/catalog?tag=${encodeURIComponent(tag.title)}`}>
              #{tag.title}
              <span>{tag.count}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="homeV2Section homeV2ProductsSection">
        <div className="homeV2SplitHead">
          <div>
            <p className="homeV2Eyebrow">Новинки</p>
            <h2>Новые дизайны в каталоге</h2>
            <p>
              Короткая витрина из свежих карточек. Полный ассортимент доступен
              через поиск, категории и теги.
            </p>
          </div>
          <Link href="/catalog" className="homeV2TextLink">
            В каталог →
          </Link>
        </div>

        <div className="wbProductGrid compactProducts homeV2ProductGrid">
          {newProducts.map((product) => (
            <WbProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="homeV2Proof">
        {stats.map((item) => (
          <div key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="homeV2FinalCta">
        <div>
          <p className="homeV2Eyebrow">ФУТБОЛКИН</p>
          <h2>Каталог идей для футболок, который помогает выбрать быстрее</h2>
          <p>
            Сначала находите подходящий принт на сайте, потом открываете карточку
            и переходите к покупке на Wildberries.
          </p>
        </div>
        <Link href="/catalog" className="homeV2Button">
          Перейти в каталог
        </Link>
      </section>

      <Footer />
    </main>
  );
}
