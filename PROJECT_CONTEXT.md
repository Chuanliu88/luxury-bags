# Project Context

This project is the live Astro website for Chinoiserie Luxe Bags, an English manual-order catalog for Chinese-inspired boutique handbags.

It is not a normal ecommerce site. Customers browse products, send item codes, then the seller confirms stock and shipping before sending a PayPal invoice.

## Business Rules

- Do not add a cart.
- Do not add checkout.
- Do not add login.
- Do not add online payment.
- Do not present the site as an instant-purchase ecommerce store.
- Keep the manual-order flow clear: browse products, send item code, confirm stock and shipping, then receive a PayPal invoice.

## Product Images

Product images are stored in:

```text
public/products
```

Product folder names follow this pattern:

```text
CODE - 价格：USD_PRICE
```

The price in the folder name is the front-end USD product price.

Example:

```text
public/products/TX-1 - 价格：362/1.webp
```

Image rules:

- `1.webp` is normally the main product image.
- Other numbered display images are used in the product gallery.
- `信息图.png`, `信息图.webp`, or any image filename containing `信息` is only for internal product information reference.
- Internal information images must not be displayed on the website.
- Do not delete product images unless explicitly asked.

## Supplier Information

Do not display supplier-facing information on the public website, including:

- Supplier brands
- Taobao
- Tmall
- 1688
- Factory logos
- Chinese supplier information
- Supplier shop names
- Supplier trademarks or watermarks

If supplier information is visible in an internal reference image, keep that image internal and do not render it publicly.

## Product Data Flow

Product data is generated from folders in `public/products` by:

```text
scripts/generate-products.mjs
```

The generated product file is:

```text
src/data/products.generated.json
```

Manual English product content is enhanced through:

```text
src/data/product-overrides.json
```

Use `product-overrides.json` for titles, short titles, descriptions, categories, style tags, specs, highlights, notes, and review flags. Do not remove existing product data unless explicitly asked.

## Contact Information

Contact information is managed in:

```text
src/site.config.ts
```

Important fields include:

- `whatsappNumber`
- `email`
- `instagram`
- `siteName`
- `siteDescription`

## Development Rules

- Before making changes, inspect the existing files and follow the current project structure.
- Avoid rebuilding the project from scratch.
- Keep changes scoped to the requested task.
- Do not change domain or deployment settings unless explicitly asked.
- Every change must keep this command passing:

```bash
npm run build
```
