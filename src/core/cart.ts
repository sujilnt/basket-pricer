/**
 * Represents a product in the catalog
 */
export interface Product {
	/** Unique identifier for the product */
	id: string;
	/** Display name of the product */
	name: string;
	/** Unit price of the product in pounds */
	price: number;
	/** Category identifier for grouping products */
	categoryId: string;
}

/**
 * Represents an item in the shopping cart
 */
export interface CartItem {
	/** Reference to the product ID */
	productId: string;
	/** Quantity of this product in the cart */
	quantity: number;
}

/**
 * Result of pricing calculation including subtotal, discounts, and final total
 */
export interface PricingResult {
	/** Subtotal before any discounts are applied */
	subTotal: number;
	/** Total discount amount from all promotions */
	discount: number;
	/** Final total after discounts (subtotal - discount) */
	total: number;
}

/**
 * Interface for promotion implementations
 */
export interface Promotion {
	/**
	 * Applies the promotion logic and returns the discount amount
	 * @param productMap - Map of product IDs to Product objects for quick lookup
	 * @param cartItems - Array of items in the shopping cart
	 * @returns The total discount amount to be applied
	 */
	applyPromotion(productMap: Map<string, Product>, cartItems: CartItem[]): number;
}

/**
 * Calculates the total price for a shopping basket including any applicable promotions
 * 
 * @param products - Array of available products in the catalog
 * @param cartItems - Array of items in the shopping cart
 * @param promotions - Array of promotions to apply
 * @returns PricingResult containing subtotal, discount, and final total
 * 
 * @example
 * ```typescript
 * const products = [{ id: "BEANS", name: "Baked Beans", price: 0.99, categoryId: "Food" }];
 * const cart = [{ productId: "BEANS", quantity: 2 }];
 * const result = calculateTotal(products, cart, []);
 * // result: { subTotal: 1.98, discount: 0, total: 1.98 }
 * ```
 */
export function calculateTotal(
	products: Product[] = [],
	cartItems: CartItem[] = [],
	promotions: Promotion[] = [],
): PricingResult {
	const hasProducts = products.length > 0;
	const hasCartItems = cartItems.length > 0;
	const hasPromotions = promotions.length > 0;
	
	let discount = 0;

	if (!hasProducts || !hasCartItems) {
		return { subTotal: 0, discount: 0, total: 0 };
	}
    
	const productMap = new Map(products.map((p) => [p.id, p]));
	let subTotal = calculateSubTotal(productMap, cartItems);
	
	if (hasPromotions) {
		discount = promotions.reduce((total, promotion) => {
			if (promotion && typeof promotion.applyPromotion === 'function') {
				return total + promotion.applyPromotion(productMap, cartItems);
			}
			return total;
		}, 0);
	}
    
	return { 
		subTotal,
		discount,
		total: Math.max(0, subTotal - discount)
	};
}

/**
 * Calculates the subtotal for cart items before any discounts
 * 
 * @param productMap - Map of product IDs to Product objects
 * @param cartItems - Array of items in the shopping cart
 * @returns The subtotal amount (sum of price × quantity for all items)
 */
export function calculateSubTotal(productMap: Map<string, Product>, cartItems: CartItem[]): number {
	return cartItems.reduce((acc, cartItem) => {
		const product = productMap.get(cartItem.productId);
		if (product) {
			acc += cartItem.quantity * product.price;
		}
		return acc;
	}, 0);
}

