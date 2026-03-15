import { describe, expect, it } from "vitest";
import { PercentageDiscount } from "@promotions/percentageDiscount";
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

describe("PercentageDiscount", () => {
	it("should apply percentage discount to single product", () => {
		const promotion = new PercentageDiscount(["BEANS"], 10);
		const productMap = new Map(testProducts.map((p) => [p.id, p]));
		const cartItems = [{ productId: "BEANS", quantity: 10 }];

		const discount = promotion.applyPromotion(productMap, cartItems);

		expect(discount).toBeCloseTo(0.99, 2);
	});

	it("should apply discount to multiple products", () => {
		const promotion = new PercentageDiscount(["BEANS", "BISCUITS"], 15);
		const productMap = new Map(testProducts.map((p) => [p.id, p]));
		const cartItems = [
			{ productId: "BEANS", quantity: 10 },
			{ productId: "BISCUITS", quantity: 10 },
		];

		const discount = promotion.applyPromotion(productMap, cartItems);

		const expectedDiscount = (0.99 * 10 * 0.15) + (1.2 * 10 * 0.15);
		expect(discount).toBeCloseTo(expectedDiscount, 2);
	});

	it("should throw error for empty product list", () => {
		expect(() => {
			new PercentageDiscount([], 20);
		}).toThrow('At least one product ID must be specified');
	});
});
