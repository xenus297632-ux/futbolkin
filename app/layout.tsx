import type { Metadata } from 'next';

import './styles.css';

import './styles/globals.css';
import './styles/header.css';
import './styles/hero.css';
import './styles/cards.css';
import './styles/catalog.css';
import './styles/product.css';
import './styles/animations.css';
import './styles/home-v2.css';

export const metadata: Metadata = {
  title: 'ФУТБОЛКИН — каталог футболок',
  description:
    'Большой каталог футболок с принтами для мужчин, женщин и детей.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}