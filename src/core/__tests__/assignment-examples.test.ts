import { describe, expect, it } from "vitest";
import { type CartItem, calculateTotal, type Product } from "@core/cart";
import { BuyXGetYDiscount } from "@promotions/BuyXGetYDiscount";
import { PercentageDiscount } from "@promotions/percentageDiscount";
import { CategoryBuyXGetY } from "@promotions/CategoryBuyXGetY";

const catalogueProducts: Product[] = [
	{
		id: "BEANS",
		name: "Baked Beans",
		price: 0.99,
		categoryId: "Food",
	},
	{
		id: "BISCUITS",
		name: "Biscuits",
		price: 1.20,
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
		name: "Shampoo (Small)",
		price: 2.00,
		categoryId: "Personal Care",
	},
	{
		id: "SHAMPOO_MD",
		name: "Shampoo (Medium)",
		price: 2.50,
		categoryId: "Personal Care",
	},
	{
		id: "SHAMPOO_LG",
		name: "Shampoo (Large)",
		price: 3.50,
		categoryId: "Personal Care",
	},
];

describe("Assignment Examples", () => {
	it("Example 1: Beans x4, Biscuits x1 with Buy 2 Get 1 Free", () => {
		const cartItems: CartItem[] = [
			{ productId: "BEANS", quantity: 4 },
			{ productId: "BISCUITS", quantity: 1 },
		];

		const promotions = [
			new BuyXGetYDiscount("BEANS", 2, 1),
			new PercentageDiscount(["SARDINES"], 25),
		];

		const result = calculateTotal(catalogueProducts, cartItems, promotions);

		expect(result.subTotal).toBeCloseTo(5.16, 2);
		expect(result.discount).toBeCloseTo(0.99, 2);
		expect(result.total).toBeCloseTo(4.17, 2);
	});

	it("Example 2: Beans x2, Biscuits x1, Sardines x2 with multiple promotions", () => {
		const cartItems: CartItem[] = [
			{ productId: "BEANS", quantity: 2 },
			{ productId: "BISCUITS", quantity: 1 },
			{ productId: "SARDINES", quantity: 2 },
		];

		const promotions = [
			new BuyXGetYDiscount("BEANS", 2, 1),
			new PercentageDiscount(["SARDINES"], 25),
		];

		const result = calculateTotal(catalogueProducts, cartItems, promotions);

		expect(result.subTotal).toBeCloseTo(6.96, 2);
		expect(result.discount).toBeCloseTo(0.945, 2);
		expect(result.total).toBeCloseTo(6.015, 2);
	});

	it("Example 3: Shampoo category Buy 3 Get 1 Free", () => {
		const cartItems: CartItem[] = [
			{ productId: "SHAMPOO_LG", quantity: 3 },
			{ productId: "SHAMPOO_MD", quantity: 1 },
			{ productId: "SHAMPOO_SM", quantity: 2 },
		];

		const promotions = [
			new CategoryBuyXGetY("Personal Care", 3, 1),
		];

		const result = calculateTotal(catalogueProducts, cartItems, promotions);

		expect(result.subTotal).toBeCloseTo(17.0, 2);
		expect(result.discount).toBeCloseTo(5.5, 2);
		expect(result.total).toBeCloseTo(11.5, 2);
	});

	it("should not allow negative total price", () => {
		const cartItems: CartItem[] = [
			{ productId: "BEANS", quantity: 1 },
		];

		const promotions = [
			new PercentageDiscount(["BEANS"], 100),
		];

		const result = calculateTotal(catalogueProducts, cartItems, promotions);

		expect(result.total).toBe(0);
	});
});
