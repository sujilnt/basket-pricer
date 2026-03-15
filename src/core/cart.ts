
export interface Product {
	id: string;
	name: string;
	price: number;
    categoryId: string;
}

export interface CartItem {
	productId: string;
	quantity: number;
}

export interface PricingResult {
	subTotal: number;
	discount: number;
	total: number;
}

export interface Promotion {
	applyPromotion(productMap: Map<string, Product>, cartItems: CartItem[]): number;
}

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



export function calculateSubTotal(productMap: Map<string, Product>, cartItems: CartItem[]): number {
    return cartItems.reduce((acc, cartItem) => {
        const product = productMap.get(cartItem.productId);
        if (product) {
            acc += cartItem.quantity * product.price;
        }
        return acc;
    }, 0);
    
}

