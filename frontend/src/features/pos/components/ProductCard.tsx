import { formatCurrency } from '../../cart/cartState';
import type { Product } from '../../products/types';
import { MenuIcon } from './MenuIcon';

interface ProductCardProps {
  product: Product;
  onAddProduct: (product: Product) => void;
}

export function ProductCard({ product, onAddProduct }: ProductCardProps) {
  const price = formatCurrency(Number(product.price));

  return (
    <button
      className={product.isActive ? 'product-card' : 'product-card product-card--sold-out'}
      type="button"
      disabled={!product.isActive}
      onClick={() => onAddProduct(product)}
      aria-label={product.isActive ? `Add ${product.name} for ${price}` : `${product.name} is sold out`}
    >
      <MenuIcon className="product-card__icon" category={product.category?.name} />
      <span className="product-card__details">
        <span className="product-card__name">{product.name}</span>
        <span className="product-card__price">{price}</span>
      </span>
      {!product.isActive && <span className="sold-out-label">Sold out</span>}
    </button>
  );
}
