import { Product, Promotion, CartItem } from "@core/cart";
import { PromotionType } from "./index";

export class FixedPromotion implements Promotion {
    type: PromotionType.FIXED;
    amount: number;
    rule: (total: number) => boolean;
    
    constructor(amount: number, rule: (total: number) => boolean = () => true) {
        if (amount < 0) {
            throw new Error('Discount amount must be non-negative');
        }
        this.type = PromotionType.FIXED;
        this.amount = amount;
        this.rule = rule;
    }
    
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