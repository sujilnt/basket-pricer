/**
 * Usage Examples for Shopping Basket Pricing Library
 */

import { calculateTotal, Product, CartItem, Promotion } from '@core/cart';
import { BuyXGetYDiscount } from '@promotions/BuyXGetYDiscount';
import { PercentageDiscount } from '@promotions/percentageDiscount';
import { CategoryBuyXGetY } from '@promotions/CategoryBuyXGetY';
import { FixedPromotion } from '@promotions/FixedPromotion';

// ============================================================================
// Example 1: Basic Checkout with Multiple Promotions
// ============================================================================

export function basicCheckoutExample() {
  const catalogue: Product[] = [
    { id: 'BEANS', name: 'Baked Beans', price: 0.99, categoryId: 'Food' },
    { id: 'BISCUITS', name: 'Biscuits', price: 1.20, categoryId: 'Food' },
    { id: 'SARDINES', name: 'Sardines', price: 1.89, categoryId: 'Food' }
  ];

  const cart: CartItem[] = [
    { productId: 'BEANS', quantity: 4 },
    { productId: 'BISCUITS', quantity: 1 }
  ];

  const activePromotions: Promotion[] = [
    new BuyXGetYDiscount('BEANS', 2, 1),
    new PercentageDiscount(['SARDINES'], 25)
  ];

  const result = calculateTotal(catalogue, cart, activePromotions);
  
  console.log('Checkout Summary:');
  console.log(`Subtotal: £${result.subTotal.toFixed(2)}`);
  console.log(`Discount: £${result.discount.toFixed(2)}`);
  console.log(`Total: £${result.total.toFixed(2)}`);
  
  return result;
}

// ============================================================================
// Example 2: Category-Wide Promotion
// ============================================================================

export function categoryPromotionExample() {
  const products: Product[] = [
    { id: 'SHAMPOO_SM', name: 'Shampoo Small', price: 2.00, categoryId: 'Personal Care' },
    { id: 'SHAMPOO_MD', name: 'Shampoo Medium', price: 2.50, categoryId: 'Personal Care' },
    { id: 'SHAMPOO_LG', name: 'Shampoo Large', price: 3.50, categoryId: 'Personal Care' }
  ];

  const cart: CartItem[] = [
    { productId: 'SHAMPOO_LG', quantity: 3 },
    { productId: 'SHAMPOO_MD', quantity: 1 },
    { productId: 'SHAMPOO_SM', quantity: 2 }
  ];

  const promotions: Promotion[] = [
    new CategoryBuyXGetY('Personal Care', 3, 1)
  ];

  return calculateTotal(products, cart, promotions);
}

// ============================================================================
// Example 3: Combined Promotions with Fixed Discount
// ============================================================================

export function combinedPromotionsExample() {
  const products: Product[] = [
    { id: 'WINE', name: 'Red Wine', price: 12.99, categoryId: 'Alcohol' },
    { id: 'BEER', name: 'Beer 6-pack', price: 8.99, categoryId: 'Alcohol' },
    { id: 'CHEESE', name: 'Cheddar Cheese', price: 3.99, categoryId: 'Dairy' }
  ];

  const cart: CartItem[] = [
    { productId: 'WINE', quantity: 3 },
    { productId: 'BEER', quantity: 2 },
    { productId: 'CHEESE', quantity: 2 }
  ];

  const promotions: Promotion[] = [
    new BuyXGetYDiscount('WINE', 2, 1),
    new PercentageDiscount(['BEER'], 10),
    new FixedPromotion(5, (total) => total > 50)
  ];

  return calculateTotal(products, cart, promotions);
}
