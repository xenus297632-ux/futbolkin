# ФУТБОЛКИН — Catalog v1.0

Заменить файлы:

- `app/catalog/page.tsx`
- `components/WbProductCard.tsx`
- `app/styles/catalog.css`

После замены:

```bash
npm run build-products
npm run dev
```

Проверить:

- `/catalog`
- `/catalog?q=папа`
- `/catalog?tag=музыка`
- `/catalog?category=imennye`
- `/catalog?gender=Мужской&color=черный`

Что изменилось:

- каталог получил левую панель фильтров;
- категории, темы, пол и цвет вынесены в навигацию;
- добавлены активные фильтры и сброс;
- карточки товаров показывают категорию, цвет, теги, размеры и быстрый переход на WB;
- страница лучше подходит для каталога на 2000+ карточек.
