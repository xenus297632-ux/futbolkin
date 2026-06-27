import Link from 'next/link';

export function Footer() {
  return (
    <footer className="siteFooter">
      <div className="footerBrand">
        <Link href="/">ФУТБОЛКИН</Link>
      <p>
  Футболки со смыслом. Более 10000 дизайнов для подарков, семьи,
  профессий, юмора и любимых увлечений.
</p>
      </div>

      <div className="footerLinks">
        <div>
          <span>Каталог</span>
          <Link href="/catalog">Все дизайны</Link>
          <Link href="/catalog?category=imennye">Именные</Link>
          <Link href="/catalog?category=yumor">Юмор</Link>
          <Link href="/catalog?category=professii">Профессии</Link>
        </div>

        <div>
          <span>Подборки</span>
          <Link href="/catalog?q=папе">Папе</Link>
          <Link href="/catalog?q=маме">Маме</Link>
          <Link href="/catalog?q=рыбалка">Рыбалка</Link>
          <Link href="/catalog?q=охота">Охота</Link>
        </div>

        <div>
          <span>Покупка</span>
          <Link href="/catalog">Выбрать дизайн</Link>
          <a href="https://www.wildberries.ru/" target="_blank" rel="noreferrer">
            Wildberries
          </a>
        </div>
      </div>
    </footer>
  );
}