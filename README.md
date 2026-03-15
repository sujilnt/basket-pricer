# Shopping Basket Pricing Library

A TypeScript library for calculating shopping basket prices with support for various promotional offers. This component is designed to be reusable accross different systems such as online shops and cash registers.

## Features

- **Flexible Promotion System**: Support for multiple promotion types
  - Percentage discounts (e.g., 25% off)
  - Buy X Get Y Free (e.g., Buy 2 Get 1 Free)
  - Category-based promotions (e.g., Buy 3 shampoos, get cheapest free)
  - Fixed amount discounts with conditional rules
- **Type-Safe**: Full TypeScript support with strict typing
- **Extensible**: Easy to add new promotion types

## Usage

### Quick start

```typescript
import { calculateTotal, Product, CartItem } from './src/core/cart';
import { BuyXGetYDiscount, PercentageDiscount } from './src/promotions';

const products: Product[] = [
  { id: 'BEANS', name: 'Baked Beans', price: 0.99, categoryId: 'Food' },
  { id: 'BISCUITS', name: 'Biscuits', price: 1.20, categoryId: 'Food' }
];

const cart: CartItem[] = [
  { productId: 'BEANS', quantity: 4 },
  { productId: 'BISCUITS', quantity: 1 }
];

const promotions = [
  new BuyXGetYDiscount('BEANS', 2, 1)
];

const result = calculateTotal(products, cart, promotions);
// { subTotal: 5.16, discount: 0.99, total: 4.17 }
```

### Available Promotion Types

#### 1. Percentage Discount

Applies a percentage discount to specific products.

```typescript
import { PercentageDiscount } from './src/promotions/percentageDiscount';

// 25% off Sardines
const promo = new PercentageDiscount(['SARDINES'], 25);
```

#### 2. Buy X Get Y Free

Buy a certain quantity and get additional items free.

```typescript
import { BuyXGetYDiscount } from './src/promotions/BuyXGetYDiscount';

// Buy 2 Get 1 Free on Baked Beans
const promo = new BuyXGetYDiscount('BEANS', 2, 1);
```

#### 3. Category Buy X Get Y

Buy items from a category and get the cheapest item free.

```typescript
import { CategoryBuyXGetY } from './src/promotions/CategoryBuyXGetY';

// Buy 3 shampoos (any size), get cheapest one free
const promo = new CategoryBuyXGetY('Personal Care', 3, 1);
```

#### 4. Fixed Amount Discount

Apply a fixed discount amount based on custom rules.

```typescript
import { FixedPromotion } from './src/promotions/FixedPromotion';

// £5 off when total is over £50
const promo = new FixedPromotion(5, (total) => total > 50);
```

## API Reference

### `calculateTotal(products, cartItems, promotions)`

Calculates the pricing result for a shopping basket.

**Parameters:**
- `products: Product[]` - Array of available products
- `cartItems: CartItem[]` - Array of items in the cart
- `promotions: Promotion[]` - Array of applicable promotions

**Returns:** `PricingResult`
```typescript
{
  subTotal: number;   // Total before discounts
  discount: number;   // Total discount amount
  total: number;      // Final price after discounts
}
```

### Types

```typescript
interface Product {
  id: string;
  name: string;
  price: number;
  categoryId: string;
}

interface CartItem {
  productId: string;
  quantity: number;
}

interface Promotion {
  applyPromotion(productMap: Map<string, Product>, cartItems: CartItem[]): number;
}
```

## Running tests

```bash
# Run tests
pnpm test

# Run tests with UI
pnpm test:ui

# Run tests with coverage
pnpm test:coverage
```

## Building

```bash
# Build the library
pnpm build
```

## Code Quality

```bash
# Lint code
pnpm lint

# Fix linting issues
pnpm lint:fix

# Format code
pnpm format
```

## Assignment examples

The library handles the assignment examples correctly:

### Example 1
**Basket:** Baked Beans x4, Biscuits x1  
**Offers:** Buy 2 Get 1 Free on Beans, 25% off Sardines  
**Result:**
- Sub-total: £5.16
- Discount: £0.99
- Total: £4.17

### Example 2
**Basket:** Baked Beans x2, Biscuits x1, Sardines x2  
**Offers:** Buy 2 Get 1 Free on Beans, 25% off Sardines  
**Result:**
- Sub-total: £6.96
- Discount: £0.95
- Total: £6.01

### Example 3
**Basket:** Shampoo Large x3, Medium x1, Small x2  
**Offer:** Buy 3 get cheapest free (Personal Care category)  
**Result:**
- Sub-total: £17.00
- Discount: £5.50 (cheapest items from 2 groups)
- Total: £11.50

## Design decisions

1. **Separation of Concerns**: Promotions are seperate classes implementing a common interface
2. **Type Safety**: Strict TypeScript typing throughout to prevent runtime errors
3. **Immutability**: The basket pricer doesn't modify cart state
4. **Extensibility**: New promotion types can be added by implementing the `Promotion` interface
5. **Validation**: Input validation in constructors to prevent invalid promotions
6. **Precision**: All calculations are accurate to at least 2 decimal places

## Project structure

```
src/
├── core/
│   ├── cart.ts                      # Core pricing logic
│   └── __tests__/
│       ├── cart.test.ts             # Core tests (5 tests)
│       └── assignment-examples.test.ts  # Assignment examples (4 tests)
├── promotions/
│   ├── index.ts                     # Promotion exports
│   ├── percentageDiscount.ts        # Percentage discount
│   ├── BuyXGetYDiscount.ts          # Buy X Get Y
│   ├── CategoryBuyXGetY.ts          # Category promotion
│   ├── FixedPromotion.ts            # Fixed discount
│   └── __tests__/                   # Promotion tests (13 tests)
└── index.ts                         # Main exports
```


## Notes

- All prices are in GBP (£)
- Floating-point numbers are used for money values
- Baskets cannot have negative prices (minimum total is £0)
- The library handles edge cases like unknown products and empty baskets
- Promotions on products not in the catalogue are safely ignored
