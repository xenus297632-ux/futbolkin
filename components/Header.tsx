import Link from "next/link";

export function Header() {
  return (
    <header className="header">

      <Link href="/" className="brand">
       <div className="logoIcon">
  <img src="/logo.svg" alt="ФУТБОЛКИН" />
</div>

        <div>
          <div className="brandText">
            ФУТБОЛКИН
          </div>

          <div className="brandSubtext">
            Футболки со смыслом
          </div>
        </div>
      </Link>

      <nav className="nav">
        <Link href="/">
          Главная
        </Link>

        <Link href="/catalog">
          Каталог
        </Link>

      <Link href="/#collections">
  Коллекции
</Link>

<Link href="/#new">
  Новинки
</Link>

        <Link href="/catalog" className="navButton">
          Смотреть каталог
        </Link>
      </nav>

    </header>
  );
}
