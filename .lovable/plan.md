

## Plan: Link Buttons Directly to Shopify Store

### What changes

Both the header "Buy Now" button and the product page "Add to Cart" button will open the product page on the Shopify store in a new tab instead of using the Storefront API cart/checkout flow.

### Files to modify

1. **`src/components/kamiko/Header.tsx`** — Replace `buyNowDirectCheckout` call with `window.open` to the Shopify product page URL. Remove the `buying`/loading state since it's now instant. The URL will use the product handle from the fetched products: `https://umzt3q-qa.myshopify.com/products/{handle}`.

2. **`src/components/kamiko/ProductPage.tsx`** — Replace `buyNowDirectCheckout` call in the "Add to Cart" button with `window.open` to the Shopify product page, appending the selected variant ID as a query parameter so the correct variant is pre-selected: `https://umzt3q-qa.myshopify.com/products/{handle}?variant={numericVariantId}`. Remove `addingToCart` loading state.

### Technical detail

- The Shopify product URL format is: `https://umzt3q-qa.myshopify.com/products/{handle}`
- To pre-select a variant, append `?variant={numeric_id}` where the numeric ID is extracted from the GraphQL ID (`gid://shopify/ProductVariant/12345` → `12345`)
- Both buttons will use `window.open(url, '_blank')` to open in a new tab

