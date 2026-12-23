import type { Product } from '../products/types';
import type { CartItem } from './types';

export function addProduct(items: CartItem[], product: Product): CartItem[] {
  if (!product.isActive) return items;

  const existingItem = items.find((item) => item.productId === product.id);
  if (existingItem) {
    return items.map((item) =>
      item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item,
    );
  }

  return [...items, { productId: product.id, name: product.name, price: Number(product.price), quantity: 1 }];
}

export function increaseQuantity(items: CartItem[], productId: string): CartItem[] {
  return items.map((item) =>
    item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
  );
}

export function decreaseQuantity(items: CartItem[], productId: string): CartItem[] {
  return items.flatMap((item) => {
    if (item.productId !== productId) return [item];
    return item.quantity > 1 ? [{ ...item, quantity: item.quantity - 1 }] : [];
  });
}

export function removeItem(items: CartItem[], productId: string): CartItem[] {
  return items.filter((item) => item.productId !== productId);
}

export function clearCart(): CartItem[] {
  return [];
}

export function getCartTotal(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
}

/** GST on top of the subtotal, rounded to paise — mirrors the server's calculation. */
export function getGstAmount(subtotal: number, gstRate: number): number {
  return Math.round(subtotal * gstRate) / 100;
}

export function formatCurrency(amount: number): string {
  // Whole rupees normally; paise only appear once GST makes the amount fractional.
  const fractionDigits = Number.isInteger(amount) ? 0 : 2;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(amount);
}
