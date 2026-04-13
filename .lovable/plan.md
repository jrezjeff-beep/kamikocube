

## Plan: Replace Cart/Checkout with Shopify Buy Button

### What changes

1. **ProductPage.tsx** — Remove the quantity selector, "Add to Cart" button, "Buy It Now" button, and sticky cart bar. Replace with a `<div id="product-component-1776124431996">` container and a `useEffect` that injects the Shopify Buy Button script exactly as provided. Also remove unused imports (`Minus`, `Plus`, `useCartStore`, `toast`, `Loader2`) and related state (`qty`, `showStickyBar`, `addToCartRef`, `handleAddToCart`, `handleBuyNow`).

2. **Header.tsx** — Remove `<CartDrawer />` from both desktop and mobile nav since cart is now handled by the Shopify Buy Button's built-in toggle/cart.

3. **CartDrawer.tsx** — Can be left in place (unused) or removed entirely. I'll remove the imports from Header but won't delete the file.

### Specifically in ProductPage.tsx

- **Remove** lines 170-201 (quantity selector + Add to Cart + Buy It Now buttons)
- **Remove** lines 225-245 (sticky cart bar + spacer)
- **Insert** the `<div id="product-component-1776124431996">` where the buttons were
- **Add** a `useEffect` that loads the Shopify Buy Button SDK script and initializes it with the exact configuration provided — no modifications to the embed code

### Technical detail

The Buy Button script will be injected via `useEffect` on mount. The script element will be appended to `document.head`. The `ShopifyBuyInit` function will run on script load, creating the product component in the designated div. This preserves the embed code exactly as-is while making it work within React's lifecycle.

