import type { Product } from '../../products/types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  title: string;
  products: Product[];
  onAddProduct: (product: Product) => void;
}

export function ProductGrid({ title, products, onAddProduct }: ProductGridProps) {
  return (
    <section className="product-area" aria-label="Products">
      <div className="product-area__heading">
        <h2>{title}</h2>
        <span>{products.length} {products.length === 1 ? 'item' : 'items'}</span>
      </div>
      <div className="product-grid">
        {products.map((product) => <ProductCard key={product.id} product={product} onAddProduct={onAddProduct} />)}
      </div>
    </section>
  );
}
