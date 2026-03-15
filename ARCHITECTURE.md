# Architecture & Design Decisions

## Strategy Pattern

Each promotion type implements the `Promotion` interface:

```typescript
interface Promotion {
  applyPromotion(productMap: Map<string, Product>, cartItems: CartItem[]): number;
}
```

This allows new promotion types to be added without modifying the core `calculateTotal()` function. Each promotion is independent and testable in isolation.

## CategoryBuyXGetY Algorithm

The most complex promotion is the category-based "Buy X Get Y" discount. Here's how it works:

1. Collect all items from the target category
2. Expand into individual unit prices (e.g., 3× £3.50 → [3.50, 3.50, 3.50])
3. Sort by price descending to maximize customer benefit
4. Divide into groups of `buyQuantity` items
5. Make the cheapest item in each group free

**Example:**
- Cart: 3× Large Shampoo (£3.50), 1× Medium (£2.50), 2× Small (£2.00)
- Sorted: [3.50, 3.50, 3.50, 2.50, 2.00, 2.00]
- Buy 3 Get 1 Free → 2 complete groups
- Group 1: [3.50, 3.50, 3.50] → cheapest (£3.50) is free
- Group 2: [2.50, 2.00, 2.00] → cheapest (£2.00) is free
- Total discount: £5.50
