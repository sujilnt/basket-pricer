import { describe, expect, it } from "vitest";
import { type CartItem, calculateTotal, type Product } from "@core/cart";
import { PercentageDiscount } from "@promotions/percentageDiscount";

const products: Product[] = [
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

describe("calculateTotal", () => {
	it("should return 0 when cart is empty", () => {
		expect(calculateTotal(products, [], [])).toEqual({
			subTotal: 0,
			total: 0,
			discount: 0,
		});
	});

	it("should calculate total for multiple products", () => {
		const cart: CartItem[] = [
			{ productId: "BEANS", quantity: 2 },
			{ productId: "BISCUITS", quantity: 3 },
		];
		const expected = 0.99 * 2 + 1.2 * 3;
		expect(calculateTotal(products, cart, [])).toEqual({
			subTotal: expected,
			total: expected,
			discount: 0,
		});
	});

	it("should apply single promotion", () => {
		const cart: CartItem[] = [{ productId: "BEANS", quantity: 10 }];
		const promotion = new PercentageDiscount(["BEANS"], 10);
		const result = calculateTotal(products, cart, [promotion]);

		expect(result.discount).toBeCloseTo(0.99, 2);
		expect(result.total).toBeCloseTo(8.91, 2);
	});

	it("should handle multiple promotions", () => {
		const cart: CartItem[] = [
			{ productId: "BEANS", quantity: 10 },
			{ productId: "SARDINES", quantity: 5 },
		];
		const result = calculateTotal(products, cart, [
			new PercentageDiscount(["BEANS"], 10),
			new PercentageDiscount(["SARDINES"], 15),
		]);

		const expectedDiscount = 0.99 * 10 * 0.1 + 1.89 * 5 * 0.15;
		expect(result.discount).toBeCloseTo(expectedDiscount, 2);
	});

	it("should handle 100% discount without negative total", () => {
		const cart: CartItem[] = [{ productId: "BEANS", quantity: 1 }];
		const promotion = new PercentageDiscount(["BEANS"], 100);
		const result = calculateTotal(products, cart, [promotion]);

		expect(result.total).toBe(0);
	});
});
