import { CartItem, Product, Promotion } from "@core/cart";
import { PromotionType } from "@promotions/index";

/**
 * Category-based Buy X Get Y promotion
 * 
 * Applies discount across all products in a category.
 * For each group of buyQuantity items, the cheapest getQuantity items are free.
 * Items are sorted by price descending, then grouped to maximize customer benefit.
 * 
 * @example
 * // Buy 3 shampoos, get cheapest one free
 * const promotion = new CategoryBuyXGetY("Personal Care", 3, 1);
 * // Cart: 3× Large (£3.50), 1× Medium (£2.50), 2× Small (£2.00)
 * // Sorted: [3.50, 3.50, 3.50, 2.50, 2.00, 2.00]
 * // Group 1: [3.50, 3.50, 3.50] → cheapest is £3.50 free
 * // Group 2: [2.50, 2.00, 2.00] → cheapest is £2.00 free
 * // Total discount: £5.50
 */
export class CategoryBuyXGetY implements Promotion {
    /** Promotion type identifier */
    type: PromotionType.CATEGORY_BUY_X_GET_Y;
    /** Category ID this promotion applies to */
    categoryId: string;
    /** Number of items needed to qualify for the promotion */
    buyQuantity: number;
    /** Number of items that are free per group */
    getQuantity: number;
    
    /**
     * Creates a new category-based Buy X Get Y promotion
     * 
     * @param categoryId - Category ID this promotion applies to
     * @param buyQuantity - Number of items needed to qualify (must be > 0)
     * @param getQuantity - Number of items that are free (must be > 0)
     * @throws {Error} If buyQuantity or getQuantity is <= 0
     * @throws {Error} If categoryId is empty
     */
    constructor(categoryId: string, buyQuantity: number, getQuantity: number) {
        if (buyQuantity <= 0 || getQuantity <= 0) {
            throw new Error('Buy quantity and get quantity must be greater than 0');
        }
        if (!categoryId) {
            throw new Error('Category ID must be specified');
        }
        this.type = PromotionType.CATEGORY_BUY_X_GET_Y;
        this.categoryId = categoryId;
        this.buyQuantity = buyQuantity;
        this.getQuantity = getQuantity;
    }
    
    /**
     * Calculates the discount for category-based Buy X Get Y promotion
     * 
     * Collects all items from the target category, sorts them by price descending,
     * divides into groups of buyQuantity, and makes the cheapest item in each group free.
     * 
     * @param productMap - Map of product IDs to Product objects
     * @param cartItems - Array of items in the shopping cart
     * @returns The total discount amount (sum of free items' values)
     */
    applyPromotion(productMap: Map<string, Product>, cartItems: CartItem[]): number {
        // Filter cart items to only include items from the target category
        const categoryItems = cartItems.filter(cartItem => {
            const product = productMap.get(cartItem.productId);
            return product && product.categoryId === this.categoryId;
        });
        
        if (categoryItems.length === 0) return 0;
        
        // Get all unit prices from category items and sort by price descending
        // to maximize discount (most expensive items free)
        const allUnitPrices = categoryItems
            .reduce((acc: number[], item) => {
                const product = productMap.get(item.productId);
                if (product) {
                    for (let i = 0; i < item.quantity; i++) {
                        acc.push(product.price);
                    }
                }
                return acc;
            }, [])
            .sort((a, b) => b - a);
        
        // Calculate total quantity across all category items
        const totalQuantity = allUnitPrices.length
        
        // Determine how many complete promotion groups we have
        const numberOfCompleteGroups = Math.floor(totalQuantity / this.buyQuantity);
        
        if (numberOfCompleteGroups === 0) return 0;
        
        // Select cheapest item from each group to maximize customer discount
        let discount = 0;
        for (let group = 0; group < numberOfCompleteGroups; group++) {
            const cheapestIndex = (group + 1) * this.buyQuantity - 1;
            discount += allUnitPrices[cheapestIndex];
        }
        
        return discount;
    }
}