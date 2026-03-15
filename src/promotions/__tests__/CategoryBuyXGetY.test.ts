import { describe, expect, it } from "vitest";
import { CategoryBuyXGetY } from "@promotions/CategoryBuyXGetY";
import { calculateTotal, type Product } from "@core/cart";

const testProducts: Product[] = [
	{
		id: "BEANS",
		name: "Baked Beans",
		price: 0.99,
		categoryId: "Food",
	},
	{
		id: "BISCUITS",
		name: "Biscuits",
		price: 1.2,
		categoryId: "Food",
	},
	{
		id: "SARDINES",
		name: "Sardines",
		price: 1.89,
		categoryId: "Food",
	},
	{
		id: "SHAMPOO_SM",
		name: "Shampoo Small",
		price: 2.0,
		categoryId: "Personal Care",
	},
	{
		id: "SHAMPOO_MD",
		name: "Shampoo Medium",
		price: 2.5,
		categoryId: "Personal Care",
	},
	{
		id: "SHAMPOO_LG",
		name: "Shampoo Large",
		price: 3.5,
		categoryId: "Personal Care",
	},
];

describe("CategoryBuyXGetY", () => {
	it("should give cheapest item free when multiple products in category", () => {
		const promotion = new CategoryBuyXGetY("Personal Care", 3, 1);
		const productMap = new Map(testProducts.map((p) => [p.id, p]));
		const cartItems = [
			{ productId: "SHAMPOO_LG", quantity: 2 },
			{ productId: "SHAMPOO_MD", quantity: 1 },
			{ productId: "SHAMPOO_SM", quantity: 1 },
		];

		const discount = promotion.applyPromotion(productMap, cartItems);

		expect(discount).toBeCloseTo(2.5, 2);
	});

	it("should handle multiple groups with mixed products", () => {
		const promotion = new CategoryBuyXGetY("Personal Care", 3, 1);
		const productMap = new Map(testProducts.map((p) => [p.id, p]));
		const cartItems = [
			{ productId: "SHAMPOO_LG", quantity: 4 },
			{ productId: "SHAMPOO_MD", quantity: 2 },
			{ productId: "SHAMPOO_SM", quantity: 2 },
		];

		const discount = promotion.applyPromotion(productMap, cartItems);

		expect(discount).toBeCloseTo(6.0, 2);
	});

	it("should return 0 when no items from category in cart", () => {
		const promotion = new CategoryBuyXGetY("Personal Care", 3, 1);
		const productMap = new Map(testProducts.map((p) => [p.id, p]));
		const cartItems = [{ productId: "BEANS", quantity: 10 }];

		expect(promotion.applyPromotion(productMap, cartItems)).toBe(0);
	});
});
