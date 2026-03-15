/**
 * Usage Examples for Shopping Basket Pricing Library
 * 
 * This file demonstrates various usage patterns and best practices
 * for integrating the basket pricing library into different systems.
 */

import { calculateTotal, Product, CartItem, Promotion } from '../core/cart';
import { BuyXGetYDiscount } from '../promotions/BuyXGetYDiscount';
import { PercentageDiscount } from '../promotions/percentageDiscount';
import { CategoryBuyXGetY } from '../promotions/CategoryBuyXGetY';
import { FixedPromotion } from '../promotions/FixedPromotion';

// ============================================================================
// Example 1: Basic Usage - Online Shop Checkout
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
// Example 2: Cash Register Integration
// ============================================================================

export class CashRegister {
  private catalogue: Product[];
  private dailyPromotions: Promotion[];

  constructor(catalogue: Product[], promotions: Promotion[]) {
    this.catalogue = catalogue;
    this.dailyPromotions = promotions;
  }

  scanItems(scannedItems: CartItem[]) {
    return calculateTotal(this.catalogue, scannedItems, this.dailyPromotions);
  }

  updatePromotions(newPromotions: Promotion[]) {
    this.dailyPromotions = newPromotions;
  }
}

export function cashRegisterExample() {
  const products: Product[] = [
    { id: 'MILK', name: 'Milk 2L', price: 1.50, categoryId: 'Dairy' },
    { id: 'BREAD', name: 'White Bread', price: 0.85, categoryId: 'Bakery' }
  ];

  const todaysPromotions: Promotion[] = [
    new BuyXGetYDiscount('MILK', 1, 1), // BOGOF on milk
  ];

  const register = new CashRegister(products, todaysPromotions);
  
  const scannedItems: CartItem[] = [
    { productId: 'MILK', quantity: 2 },
    { productId: 'BREAD', quantity: 1 }
  ];

  return register.scanItems(scannedItems);
}

// ============================================================================
// Example 3: Multi-Buy Promotions
// ============================================================================

export function multiBuyExample() {
  const products: Product[] = [
    { id: 'COLA', name: 'Cola 2L', price: 1.99, categoryId: 'Drinks' },
    { id: 'CRISPS', name: 'Crisps', price: 0.99, categoryId: 'Snacks' }
  ];

  const cart: CartItem[] = [
    { productId: 'COLA', quantity: 6 },  // Buy 6 colas
    { productId: 'CRISPS', quantity: 3 }
  ];

  const promotions: Promotion[] = [
    new BuyXGetYDiscount('COLA', 2, 1),  // 3 for 2 on Cola
    new BuyXGetYDiscount('CRISPS', 1, 1) // BOGOF on Crisps
  ];

  return calculateTotal(products, cart, promotions);
}

// ============================================================================
// Example 4: Category-Wide Promotions
// ============================================================================

export function categoryPromotionExample() {
  const products: Product[] = [
    { id: 'SHAMPOO_SM', name: 'Shampoo Small', price: 2.00, categoryId: 'Personal Care' },
    { id: 'SHAMPOO_MD', name: 'Shampoo Medium', price: 2.50, categoryId: 'Personal Care' },
    { id: 'SHAMPOO_LG', name: 'Shampoo Large', price: 3.50, categoryId: 'Personal Care' },
    { id: 'SOAP', name: 'Soap Bar', price: 1.00, categoryId: 'Personal Care' }
  ];

  const cart: CartItem[] = [
    { productId: 'SHAMPOO_LG', quantity: 2 },
    { productId: 'SHAMPOO_SM', quantity: 2 },
    { productId: 'SOAP', quantity: 1 }
  ];

  // Buy any 3 Personal Care items, get cheapest free
  const promotions: Promotion[] = [
    new CategoryBuyXGetY('Personal Care', 3, 1)
  ];

  return calculateTotal(products, cart, promotions);
}

// ============================================================================
// Example 5: Conditional Fixed Discounts
// ============================================================================

export function conditionalDiscountExample() {
  const products: Product[] = [
    { id: 'LAPTOP', name: 'Laptop', price: 599.99, categoryId: 'Electronics' },
    { id: 'MOUSE', name: 'Mouse', price: 19.99, categoryId: 'Electronics' },
    { id: 'KEYBOARD', name: 'Keyboard', price: 49.99, categoryId: 'Electronics' }
  ];

  const cart: CartItem[] = [
    { productId: 'LAPTOP', quantity: 1 },
    { productId: 'MOUSE', quantity: 1 }
  ];

  const promotions: Promotion[] = [
    // £50 off when spending over £500
    new FixedPromotion(50, (total) => total > 500),
    // Additional £20 off when spending over £1000
    new FixedPromotion(20, (total) => total > 1000)
  ];

  return calculateTotal(products, cart, promotions);
}

// ============================================================================
// Example 6: Combining Multiple Promotion Types
// ============================================================================

export function combinedPromotionsExample() {
  const products: Product[] = [
    { id: 'WINE', name: 'Red Wine', price: 12.99, categoryId: 'Alcohol' },
    { id: 'BEER', name: 'Beer 6-pack', price: 8.99, categoryId: 'Alcohol' },
    { id: 'CHEESE', name: 'Cheddar Cheese', price: 3.99, categoryId: 'Dairy' },
    { id: 'CRACKERS', name: 'Crackers', price: 2.49, categoryId: 'Snacks' }
  ];

  const cart: CartItem[] = [
    { productId: 'WINE', quantity: 3 },
    { productId: 'BEER', quantity: 2 },
    { productId: 'CHEESE', quantity: 2 },
    { productId: 'CRACKERS', quantity: 1 }
  ];

  const promotions: Promotion[] = [
    new BuyXGetYDiscount('WINE', 2, 1),           // 3 for 2 on wine
    new PercentageDiscount(['BEER'], 10),         // 10% off beer
    new CategoryBuyXGetY('Dairy', 1, 1),          // BOGOF on dairy
    new FixedPromotion(5, (total) => total > 50)  // £5 off orders over £50
  ];

  return calculateTotal(products, cart, promotions);
}

// ============================================================================
// Example 7: Dynamic Promotion Loading (e.g., from Database)
// ============================================================================

interface PromotionConfig {
  type: 'percentage' | 'buyXGetY' | 'category' | 'fixed';
  params: any;
}

export function loadPromotionsFromConfig(configs: PromotionConfig[]): Promotion[] {
  return configs.map(config => {
    switch (config.type) {
      case 'percentage':
        return new PercentageDiscount(
          config.params.productIds,
          config.params.percent
        );
      case 'buyXGetY':
        return new BuyXGetYDiscount(
          config.params.productId,
          config.params.buyQuantity,
          config.params.getQuantity
        );
      case 'category':
        return new CategoryBuyXGetY(
          config.params.categoryId,
          config.params.buyQuantity,
          config.params.getQuantity
        );
      case 'fixed':
        return new FixedPromotion(
          config.params.amount,
          config.params.rule || (() => true)
        );
      default:
        throw new Error(`Unknown promotion type: ${config.type}`);
    }
  });
}

export function dynamicPromotionExample() {
  const promotionConfigs: PromotionConfig[] = [
    {
      type: 'percentage',
      params: { productIds: ['BEANS'], percent: 20 }
    },
    {
      type: 'buyXGetY',
      params: { productId: 'MILK', buyQuantity: 2, getQuantity: 1 }
    }
  ];

  const promotions = loadPromotionsFromConfig(promotionConfigs);
  
  const products: Product[] = [
    { id: 'BEANS', name: 'Baked Beans', price: 0.99, categoryId: 'Food' },
    { id: 'MILK', name: 'Milk', price: 1.50, categoryId: 'Dairy' }
  ];

  const cart: CartItem[] = [
    { productId: 'BEANS', quantity: 5 },
    { productId: 'MILK', quantity: 3 }
  ];

  return calculateTotal(products, cart, promotions);
}

// ============================================================================
// Example 8: Error Handling & Validation
// ============================================================================

export function errorHandlingExample() {
  try {
    // This will throw an error - invalid percentage
    const invalidPromo = new PercentageDiscount(['BEANS'], 150);
  } catch (error) {
    console.error('Validation error:', (error as Error).message);
  }

  try {
    // This will throw an error - negative quantity
    const invalidPromo2 = new BuyXGetYDiscount('MILK', -1, 1);
  } catch (error) {
    console.error('Validation error:', (error as Error).message);
  }

  // Safe usage with validation
  const products: Product[] = [
    { id: 'ITEM1', name: 'Item 1', price: 5.00, categoryId: 'Cat1' }
  ];

  const cart: CartItem[] = [
    { productId: 'ITEM1', quantity: 2 },
    { productId: 'UNKNOWN', quantity: 1 } // Unknown product - safely ignored
  ];

  const promotions: Promotion[] = [
    new PercentageDiscount(['ITEM1'], 10)
  ];

  // Unknown products are gracefully handled
  return calculateTotal(products, cart, promotions);
}

// ============================================================================
// Example 9: Performance Testing with Large Baskets
// ============================================================================

export function performanceExample() {
  // Generate large catalogue
  const products: Product[] = Array.from({ length: 1000 }, (_, i) => ({
    id: `PROD_${i}`,
    name: `Product ${i}`,
    price: Math.random() * 100,
    categoryId: `CAT_${i % 10}`
  }));

  // Large cart
  const cart: CartItem[] = Array.from({ length: 100 }, (_, i) => ({
    productId: `PROD_${i}`,
    quantity: Math.floor(Math.random() * 10) + 1
  }));

  // Multiple promotions
  const promotions: Promotion[] = [
    new PercentageDiscount(['PROD_0', 'PROD_1', 'PROD_2'], 10),
    new BuyXGetYDiscount('PROD_5', 2, 1),
    new CategoryBuyXGetY('CAT_1', 3, 1)
  ];

  const startTime = performance.now();
  const result = calculateTotal(products, cart, promotions);
  const endTime = performance.now();

  console.log(`Calculation time: ${(endTime - startTime).toFixed(2)}ms`);
  return result;
}

// ============================================================================
// Example 10: Real-World Assignment Scenarios
// ============================================================================

export function assignmentScenario1() {
  const catalogue: Product[] = [
    { id: 'BEANS', name: 'Baked Beans', price: 0.99, categoryId: 'Food' },
    { id: 'BISCUITS', name: 'Biscuits', price: 1.20, categoryId: 'Food' },
    { id: 'SARDINES', name: 'Sardines', price: 1.89, categoryId: 'Food' }
  ];

  const basket: CartItem[] = [
    { productId: 'BEANS', quantity: 4 },
    { productId: 'BISCUITS', quantity: 1 }
  ];

  const offers: Promotion[] = [
    new BuyXGetYDiscount('BEANS', 2, 1),
    new PercentageDiscount(['SARDINES'], 25)
  ];

  const result = calculateTotal(catalogue, basket, offers);
  
  console.log('Assignment Scenario 1:');
  console.log(`Sub-total: £${result.subTotal.toFixed(2)}`);  // £5.16
  console.log(`Discount: £${result.discount.toFixed(2)}`);   // £0.99
  console.log(`Total: £${result.total.toFixed(2)}`);         // £4.17
  
  return result;
}

export function assignmentScenario2() {
  const catalogue: Product[] = [
    { id: 'BEANS', name: 'Baked Beans', price: 0.99, categoryId: 'Food' },
    { id: 'BISCUITS', name: 'Biscuits', price: 1.20, categoryId: 'Food' },
    { id: 'SARDINES', name: 'Sardines', price: 1.89, categoryId: 'Food' }
  ];

  const basket: CartItem[] = [
    { productId: 'BEANS', quantity: 2 },
    { productId: 'BISCUITS', quantity: 1 },
    { productId: 'SARDINES', quantity: 2 }
  ];

  const offers: Promotion[] = [
    new BuyXGetYDiscount('BEANS', 2, 1),
    new PercentageDiscount(['SARDINES'], 25)
  ];

  const result = calculateTotal(catalogue, basket, offers);
  
  console.log('Assignment Scenario 2:');
  console.log(`Sub-total: £${result.subTotal.toFixed(2)}`);  // £6.96
  console.log(`Discount: £${result.discount.toFixed(2)}`);   // £0.95
  console.log(`Total: £${result.total.toFixed(2)}`);         // £6.01
  
  return result;
}
