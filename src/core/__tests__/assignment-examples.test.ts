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

describe("Assignment Examples - Exact Test Cases", () => {
	describe("Example 1: Baked Beans x4, Biscuits x1", () => {
		it("should calculate subtotal £5.16, discount £0.99, total £4.17", () => {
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
	});

	describe("Example 2: Baked Beans x2, Biscuits x1, Sardines x2", () => {
		it("should calculate subtotal £6.96, discount £0.95, total £6.01", () => {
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

			const expectedSubTotal = 0.99 * 2 + 1.20 * 1 + 1.89 * 2;
			const sardinesDiscount = 1.89 * 2 * 0.25;

			expect(result.subTotal).toBeCloseTo(6.96, 2);
			expect(result.subTotal).toBeCloseTo(expectedSubTotal, 2);
			expect(result.discount).toBeCloseTo(0.945, 2);
			expect(result.discount).toBeCloseTo(sardinesDiscount, 2);
			expect(result.total).toBeCloseTo(6.015, 2);
		});
	});

	describe("Detailed breakdown tests", () => {
		it("Example 1: should apply Buy 2 Get 1 Free on Beans correctly", () => {
			const cartItems: CartItem[] = [
				{ productId: "BEANS", quantity: 4 },
			];

			const promotions = [
				new BuyXGetYDiscount("BEANS", 2, 1),
			];

			const result = calculateTotal(catalogueProducts, cartItems, promotions);

			const expectedSubTotal = 0.99 * 4;
			const expectedDiscount = 0.99 * 1;

			expect(result.subTotal).toBeCloseTo(expectedSubTotal, 2);
			expect(result.discount).toBeCloseTo(expectedDiscount, 2);
			expect(result.total).toBeCloseTo(expectedSubTotal - expectedDiscount, 2);
		});

		it("Example 2: should apply 25% discount on Sardines correctly", () => {
			const cartItems: CartItem[] = [
				{ productId: "SARDINES", quantity: 2 },
			];

			const promotions = [
				new PercentageDiscount(["SARDINES"], 25),
			];

			const result = calculateTotal(catalogueProducts, cartItems, promotions);

			const expectedSubTotal = 1.89 * 2;
			const expectedDiscount = expectedSubTotal * 0.25;

			expect(result.subTotal).toBeCloseTo(expectedSubTotal, 2);
			expect(result.discount).toBeCloseTo(expectedDiscount, 2);
			expect(result.total).toBeCloseTo(expectedSubTotal - expectedDiscount, 2);
		});
	});

	describe("Edge cases from assignment", () => {
		it("Buy 2 Get 1 Free: should give 6 for price of 4", () => {
			const cartItems: CartItem[] = [
				{ productId: "BEANS", quantity: 6 },
			];

			const promotions = [
				new BuyXGetYDiscount("BEANS", 2, 1),
			];

			const result = calculateTotal(catalogueProducts, cartItems, promotions);

			const expectedSubTotal = 0.99 * 6;
			const expectedDiscount = 0.99 * 2;

			expect(result.subTotal).toBeCloseTo(expectedSubTotal, 2);
			expect(result.discount).toBeCloseTo(expectedDiscount, 2);
			expect(result.total).toBeCloseTo(expectedSubTotal - expectedDiscount, 2);
		});

		it("Buy 2 Get 1 Free: should give 9 for price of 6", () => {
			const cartItems: CartItem[] = [
				{ productId: "BEANS", quantity: 9 },
			];

			const promotions = [
				new BuyXGetYDiscount("BEANS", 2, 1),
			];

			const result = calculateTotal(catalogueProducts, cartItems, promotions);

			const expectedSubTotal = 0.99 * 9;
			const expectedDiscount = 0.99 * 3;

			expect(result.subTotal).toBeCloseTo(expectedSubTotal, 2);
			expect(result.discount).toBeCloseTo(expectedDiscount, 2);
			expect(result.total).toBeCloseTo(expectedSubTotal - expectedDiscount, 2);
		});
	});

	describe("Example 3: Shampoo Category Promotion", () => {
		it("should calculate subtotal £17.00, discount £5.50, total £11.50", () => {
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
	});

	describe("No negative prices", () => {
		it("should not allow negative total price", () => {
			const cartItems: CartItem[] = [
				{ productId: "BEANS", quantity: 1 },
			];

			const promotions = [
				new PercentageDiscount(["BEANS"], 100),
			];

			const result = calculateTotal(catalogueProducts, cartItems, promotions);

			expect(result.total).toBeGreaterThanOrEqual(0);
			expect(result.total).toBe(0);
		});
	});
});
