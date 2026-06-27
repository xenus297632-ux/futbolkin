import { wbSellerUrl } from '@/lib/catalog';

export function ProductCard({ title, category, price }: { title: string; category: string; price: string }) {
  return (
    <article className="productCard">
      <div className="shirtMockup">
        <div className="shirtShape" />
        <div className="printBox">{category}</div>
      </div>
      <div className="productBody">
        <p className="productCategory">{category}</p>
        <h3>{title}</h3>
        <div className="productBottom">
          <strong>{price}</strong>
          <a href={wbSellerUrl} target="_blank" rel="noreferrer">На WB</a>
        </div>
      </div>
    </article>
  );
}
