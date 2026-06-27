# ФУТБОЛКИН — Catalog Sprint 1

Файлы для замены:

```text
app/catalog/page.tsx
components/WbProductCard.tsx
app/styles/catalog.css
```

После замены:

```bash
npm run build-products
npm run dev
```

Проверить:

```text
/catalog
/catalog?q=папа
/catalog?tag=музыка
/catalog?category=imennye
/catalog?tag=рыбалка
```

Что добавлено:

- профессиональная hero-зона каталога;
- крупная строка поиска;
- статистика каталога;
- левая панель фильтров;
- активные фильтры с быстрым снятием;
- сортировка: популярные / новые / больше размеров / по названию;
- новая сетка товаров;
- новая карточка товара;
- размеры и теги прямо в карточке;
- адаптация под планшет и мобильные экраны.
