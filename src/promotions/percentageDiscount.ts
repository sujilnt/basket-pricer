import { Product, Promotion, CartItem } from "@core/cart";
import { PromotionType } from "@promotions/index";

/**
 * PercentageDiscount promotion class
 * 
 * Applies a percentage-based discount to specific products in the shopping cart.
 * The discount is calculated as a percentage of the product's total price (unit price × quantity).
 * 
 * @example
 * // Apply 20% discount to beans and biscuits
 * const promotion = new PercentageDiscount(["BEANS", "BISCUITS"], 20);
 * 
 * @example
 * // Apply 50% discount (half price) to shampoo products
 * const promotion = new PercentageDiscount(["SHAMPOO_SM", "SHAMPOO_MD"], 50);
 */
export class PercentageDiscount implements Promotion {
  type: PromotionType.PERCENTAGE;
  productIds: string[];
  percent: number;
  
  /**
   * Creates a new percentage discount promotion
   * 
   * @param productIds - Array of product IDs that are eligible for the discount
   * @param percent - Discount percentage (0-100). For example, 20 means 20% off
   */
  constructor(productIds: string[], percent: number) {
    if (percent < 0 || percent > 100) {
      throw new Error('Percent must be between 0 and 100');
    }
    if (!productIds || productIds.length === 0) {
      throw new Error('At least one product ID must be specified');
    }
    this.type = PromotionType.PERCENTAGE;
    this.productIds = productIds;
    this.percent = percent;
  }
  
  /**
   * Calculates the total discount amount for eligible products in the cart
   * 
   * Iterates through cart items and applies the percentage discount to products
   * that match the productIds specified in this promotion.
   * 
   * @param productMap - Map of product IDs to Product objects for quick lookup
   * @param cartItems - Array of items currently in the shopping cart
   * @returns The total discount amount to be applied (in pounds)
   * 
   * @example
   * // If cart has 10 BEANS at £0.99 each with 10% discount:
   * // itemTotal = 0.99 * 10 = £9.90
   * // discount = 9.90 * 0.10 = £0.99
   */
  applyPromotion(productMap: Map<string, Product>, cartItems: CartItem[]): number {
    const productIdsSet = new Set(this.productIds);
      
    return cartItems.reduce((acc, cartItem) => {
      if (productIdsSet.has(cartItem.productId)) {
        const product = productMap.get(cartItem.productId);
        if (product) {
          const itemTotal = product.price * cartItem.quantity;
          acc += itemTotal * (this.percent / 100);
        }
      }
      return acc;
    }, 0);
  }
}