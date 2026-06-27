import Link from 'next/link';

const popularSearches = [
  'Папе',
  'Маме',
  'Дедушке',
  'Коллеге',
  'Охотнику',
  'Рыбаку',
  'Врачу',
  'Новогодние',
];

export function HomeHero() {
  return (
    <section className="homeHeroV2">
      <div className="homeHeroContent">
        <p className="heroEyebrow">
          ФУТБОЛКИН • ФУТБОЛКИ СО СМЫСЛОМ
        </p>

        <h1>
          Найди принт,
          <br />
          который говорит за тебя.
        </h1>

        <p className="heroLead">
          Более 10 000 принтов для подарков, семьи, профессий, юмора и любимых
          увлечений.
        </p>

        <form className="heroSearch" action="/catalog">
          <input
            type="search"
            name="q"
            placeholder="Что ищем? Например: папе, Андрей, врач, Новый год"
          />

          <button type="submit">Найти</button>
        </form>

        <div className="popularSearches">
          <span>Популярное:</span>

          {popularSearches.map((item) => (
            <Link key={item} href={`/catalog?q=${encodeURIComponent(item)}`}>
              {item}
            </Link>
          ))}
        </div>
      </div>

      <div className="homeHeroAside">
        <div className="heroStat">
          <strong>10 000+</strong>
          <span>принтов в каталоге</span>
        </div>

        <div className="heroStat">
          <strong>
            Футболки
            <br />
            со смыслом
          </strong>
          <span>на любой случай</span>
        </div>

        <div className="heroStat">
          <strong>WB</strong>
          <span>покупка через Wildberries</span>
        </div>
      </div>
    </section>
  );
}