import { CartItem, Product, Promotion } from "@core/cart";
import { PromotionType } from "./index";

export class BuyXGetYDiscount implements Promotion {
    type: PromotionType.BUY_X_GET_Y;
    productId: string;
    buyQuantity: number;
    getQuantity: number;
    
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