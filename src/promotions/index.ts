import { type Product, type CartItem } from "@core/cart";

/**
 * Enumeration of available promotion types
 */
export enum PromotionType {
    /** Percentage-based discount on specific products */
    PERCENTAGE = "PERCENTAGE",
    /** Fixed amount discount on total purchase */
    FIXED = "FIXED",
    /** Buy X items, get Y items free on a specific product */
    BUY_X_GET_Y = "BUY_X_GET_Y",
    /** Buy X items from a category, get Y items free (cheapest in group) */
    CATEGORY_BUY_X_GET_Y = "CATEGORY_BUY_X_GET_Y"
}

/**
 * Buy X Get Y promotion configuration
 * Example: Buy 2 get 1 free
 */
export interface BuyXGetYPromotionConfig {
    readonly type: PromotionType.BUY_X_GET_Y;
    readonly productId: string;
    readonly buyQuantity: number;
    readonly getQuantity: number;
}

/**
 * Category Buy X Get Y promotion configuration
 * Example: Buy 3 items from Personal Care category, get cheapest one free
 */
export interface CategoryBuyXGetYPromotionConfig {
    readonly type: PromotionType.CATEGORY_BUY_X_GET_Y;
    readonly categoryId: string;
    readonly buyQuantity: number;
    readonly getQuantity: number;
}

/**
 * Percentage discount promotion configuration
 * Example: 20% off selected products
 */
export interface PercentagePromotionConfig {
    readonly type: PromotionType.PERCENTAGE;
    readonly productIds: readonly string[];
    readonly percent: number;
}

/**
 * Fixed amount discount promotion configuration
 * Example: £5 off total purchase
 */
export interface FixedPromotionConfig {
    readonly type: PromotionType.FIXED;
    readonly amount: number;
}

export type PromotionConfig = 
    | PercentagePromotionConfig 
    | BuyXGetYPromotionConfig 
    | CategoryBuyXGetYPromotionConfig
    | FixedPromotionConfig;

// Export promotion class implementations
export { PercentageDiscount } from "./percentageDiscount";
export { BuyXGetYDiscount } from "./BuyXGetYDiscount";
export { CategoryBuyXGetY } from "./CategoryBuyXGetY";
export { FixedPromotion } from "./FixedPromotion";
