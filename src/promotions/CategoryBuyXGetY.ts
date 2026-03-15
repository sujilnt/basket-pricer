import { CartItem, Product, Promotion } from "@core/cart";
import { PromotionType } from "./index";

/**
 * Category-based Buy X Get Y promotion
 * Applies discount across all products in a category
 * For each group of buyQuantity items, the cheapest getQuantity items are free
 * Items are sorted descending, then grouped to maximize total discount
 * 
 * Example: Buy 3 shampoos, get cheapest one free
 * - 6 items sorted: [3.50, 3.50, 3.50, 2.50, 2.00, 2.00]
 * - Group 1: [3.50, 3.50, 3.50] → cheapest is 3.50 free
 * - Group 2: [2.50, 2.00, 2.00] → cheapest is 2.00 free
 * - Total discount: 3.50 + 2.00 = 5.50
 */
export class CategoryBuyXGetY implements Promotion {
    type: PromotionType.CATEGORY_BUY_X_GET_Y;
    categoryId: string;
    buyQuantity: number;
    getQuantity: number;
    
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