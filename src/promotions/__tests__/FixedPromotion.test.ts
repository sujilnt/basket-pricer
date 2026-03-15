import { describe, expect, it } from "vitest";
import { FixedPromotion } from "@promotions/FixedPromotion";
import { type Product } from "@core/cart";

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
];

describe("FixedPromotion", () => {
	it("should apply fixed discount with default rule", () => {
		const promotion = new FixedPromotion(5.0);
		const productMap = new Map(testProducts.map((p) => [p.id, p]));
		const cartItems = [{ productId: "BEANS", quantity: 10 }];

		const discount = promotion.applyPromotion(productMap, cartItems);

		expect(discount).toBe(5.0);
	});

	it("should apply discount when rule condition is met", () => {
		const promotion = new FixedPromotion(5.0, (total) => total > 30);
		const productMap = new Map(testProducts.map((p) => [p.id, p]));
		const cartItems = [
			{ productId: "BEANS", quantity: 20 },
			{ productId: "BISCUITS", quantity: 10 },
		];

		const discount = promotion.applyPromotion(productMap, cartItems);

		expect(discount).toBe(5.0);
	});

	it("should NOT apply discount when rule condition is not met", () => {
		const promotion = new FixedPromotion(5.0, (total) => total > 30);
		const productMap = new Map(testProducts.map((p) => [p.id, p]));
		const cartItems = [{ productId: "BEANS", quantity: 10 }];

		const discount = promotion.applyPromotion(productMap, cartItems);

		expect(discount).toBe(0);
	});
});
