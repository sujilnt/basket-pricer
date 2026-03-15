import { Product, Promotion, CartItem } from "@core/cart";
import { PromotionType } from "@promotions/index";

/**
 * Fixed amount discount promotion
 * 
 * Applies a fixed discount amount to the total basket price.
 * Optionally includes a rule function to determine if the discount should apply.
 * 
 * @example
 * // £5 off any order
 * const promotion = new FixedPromotion(5.0);
 * 
 * @example
 * // £10 off orders over £50
 * const promotion = new FixedPromotion(10.0, (total) => total >= 50);
 */
export class FixedPromotion implements Promotion {
    /** Promotion type identifier */
    type: PromotionType.FIXED;
    /** Fixed discount amount in pounds */
    amount: number;
    /** Optional rule to determine if discount applies based on cart total */
    rule: (total: number) => boolean;
    
    /**
     * Creates a new fixed amount promotion
     * 
     * @param amount - Fixed discount amount in pounds (must be >= 0)
     * @param rule - Optional function that returns true if discount should apply.
     *               Receives the cart total as parameter. Defaults to always true.
     * @throws {Error} If amount is negative
     * 
     * @example
     * // £15 off orders between £20 and £50
     * new FixedPromotion(15, (total) => total >= 20 && total < 50)
     */
    constructor(amount: number, rule: (total: number) => boolean = () => true) {
        if (amount < 0) {
            throw new Error('Discount amount must be non-negative');
        }
        this.type = PromotionType.FIXED;
        this.amount = amount;
        this.rule = rule;
    }
    
    /**
     * Calculates the fixed discount if the rule condition is met
     * 
     * @param productMap - Map of product IDs to Product objects
     * @param cartItems - Array of items in the shopping cart
     * @returns The fixed discount amount if rule passes, otherwise 0
     */
    applyPromotion(productMap: Map<string, Product>, cartItems: CartItem[]): number {
        if (cartItems.length === 0) {
            return 0;
        }
        const total = cartItems.reduce((acc, item) => {
            const product = productMap.get(item.productId);
            if (product) {
                acc += item.quantity * product.price;
            }
            return acc;
        }, 0);
        return this.rule(total) ? this.amount : 0;
    }
}