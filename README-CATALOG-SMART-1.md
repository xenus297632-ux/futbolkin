# ФУТБОЛКИН — Smart Catalog 1.0

Этот патч переводит каталог сайта на реальное использование данных Builder 4.0:

- поиск по словам работает по названию, тегам, категории, полу, цвету и searchText;
- добавлен фильтр по категориям;
- добавлен фильтр по топ-тегам;
- добавлены фильтры по полу и цвету;
- страница товара показывает теги, пол, цвет и размеры;
- похожие товары подбираются не только по категории, но и по тегам;
- страница категории больше не выводит сразу сотни товаров, а использует кнопку «Показать ещё».

## Файлы для замены

```text
lib/catalog.ts
app/catalog/page.tsx
app/catalog/category/[slug]/page.tsx
app/catalog/product/[id]/page.tsx
```

## После замены

```bash
npm run build-products
npm run dev
```

Проверить:

```text
http://localhost:3000/catalog
http://localhost:3000/catalog?tag=музыка
http://localhost:3000/catalog?category=muzyka
```

Если какой-то slug категории отличается, используй тот, который есть в `data/categories.json`.
