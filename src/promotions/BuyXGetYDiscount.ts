import { CartItem, Product, Promotion } from "@core/cart";
import { PromotionType } from "@promotions/index";

/**
 * Buy X Get Y Free promotion
 * 
 * Applies a "buy X get Y free" discount to a specific product.
 * For every (buyQuantity + getQuantity) items purchased, getQuantity items are free.
 * 
 * @example
 * // Buy 2 get 1 free on Sardines
 * const promotion = new BuyXGetYDiscount("SARDINES", 2, 1);
 * // Customer buys 6 sardines: pays for 4, gets 2 free
 * 
 * @example
 * // Buy 3 get 2 free on Beans
 * const promotion = new BuyXGetYDiscount("BEANS", 3, 2);
 * // Customer buys 5 beans: pays for 3, gets 2 free
 */
export class BuyXGetYDiscount implements Promotion {
    /** Promotion type identifier */
    type: PromotionType.BUY_X_GET_Y;
    /** Product ID this promotion applies to */
    productId: string;
    /** Number of items customer must buy to qualify */
    buyQuantity: number;
    /** Number of items customer gets free */
    getQuantity: number;
    
    /**
     * Creates a new Buy X Get Y promotion
     * 
     * @param productId - ID of the product this promotion applies to
     * @param buyQuantity - Number of items to buy (must be > 0)
     * @param getQuantity - Number of items to get free (must be > 0)
     * @throws {Error} If buyQuantity or getQuantity is <= 0
     * @throws {Error} If productId is empty
     */
    constructor(productId: string, buyQuantity: number, getQuantity: number) {
        if (buyQuantity <= 0 || getQuantity <= 0) {
            throw new Error('Buy quantity and get quantity must be greater than 0');
        }
        if (!productId) {
            throw new Error('Product ID must be specified');
        }
        this.type = PromotionType.BUY_X_GET_Y;
        this.productId = productId;
        this.buyQuantity = buyQuantity;
        this.getQuantity = getQuantity;
    }
    
    /**
     * Calculates the discount for this Buy X Get Y promotion
     * 
     * Determines how many complete promotion groups exist in the cart
     * and calculates the value of the free items.
     * 
     * @param productMap - Map of product IDs to Product objects
     * @param cartItems - Array of items in the shopping cart
     * @returns The total discount amount (value of free items)
     * 
     * @example
     * // Buy 2 get 1 free, customer has 6 items at £0.99 each
     * // 6 items = 2 complete groups (each group is 3 items)
     * // 2 groups × 1 free item × £0.99 = £1.98 discount
     */
    applyPromotion(productMap: Map<string, Product>, cartItems: CartItem[]): number {
        const product = productMap.get(this.productId);
        if (!product) return 0;
        
        const cartItem = cartItems.find(item => item.productId === this.productId);
        if (!cartItem) return 0;
        
        const itemsPerPromotionGroup = this.buyQuantity + this.getQuantity;
        const numberOfCompleteGroups = Math.floor(cartItem.quantity / itemsPerPromotionGroup);
        const totalFreeItems = numberOfCompleteGroups * this.getQuantity;
        
        return totalFreeItems * product.price;
    }
}