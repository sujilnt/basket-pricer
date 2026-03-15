import { describe, expect, it } from "vitest";
import { BuyXGetYDiscount } from "@promotions/BuyXGetYDiscount";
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

describe("BuyXGetYDiscount", () => {
	it("should apply Buy 2 Get 1 Free", () => {
		const promotion = new BuyXGetYDiscount("BEANS", 2, 1);
		const productMap = new Map(testProducts.map((p) => [p.id, p]));
		const cartItems = [{ productId: "BEANS", quantity: 4 }];

		const discount = promotion.applyPromotion(productMap, cartItems);

		expect(discount).toBeCloseTo(0.99, 2);
	});

	it("should apply discount for multiple sets", () => {
		const promotion = new BuyXGetYDiscount("BISCUITS", 3, 1);
		const productMap = new Map(testProducts.map((p) => [p.id, p]));
		const cartItems = [{ productId: "BISCUITS", quantity: 9 }];

		const discount = promotion.applyPromotion(productMap, cartItems);

		expect(discount).toBeCloseTo(2.4, 2);
	});

	it("should not apply discount when insufficient quantity", () => {
		const promotion = new BuyXGetYDiscount("BEANS", 3, 1);
		const productMap = new Map(testProducts.map((p) => [p.id, p]));
		const cartItems = [{ productId: "BEANS", quantity: 2 }];

		expect(promotion.applyPromotion(productMap, cartItems)).toBe(0);
	});

	it("should return 0 when product not in cart", () => {
		const promotion = new BuyXGetYDiscount("BEANS", 2, 1);
		const productMap = new Map(testProducts.map((p) => [p.id, p]));
		const cartItems = [{ productId: "BISCUITS", quantity: 10 }];

		expect(promotion.applyPromotion(productMap, cartItems)).toBe(0);
	});
});
