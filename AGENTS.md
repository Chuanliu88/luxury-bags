# Agent Instructions

This repository contains the live Astro website for Chinoiserie Luxe Bags. Treat it as a manual-order product catalog, not a conventional ecommerce application.

## Required Behavior

Before making changes:

- Inspect the existing files first.
- Preserve the current Astro project structure.
- Avoid rebuilding or replacing the project.
- Keep edits narrow and aligned with the existing components, data flow, and styling.
- Do not remove existing product data.
- Do not delete product images.

After making changes:

- Run `npm run build`.
- Fix any build errors caused by the change.

## Manual-Order Catalog Rules

The site must support this customer flow:

1. Customer browses the catalog.
2. Customer sends an item code.
3. Seller confirms stock and shipping.
4. Seller sends a PayPal invoice.

Do not add:

- Cart
- Checkout
- Login
- Account system
- Online payment
- Instant purchase buttons

Payment language may mention PayPal invoice after stock and shipping confirmation, but the site must not collect payment directly.

## Product Images

Product images live in:

```text
public/products
```

Folder names use this format:

```text
CODE - 价格：USD_PRICE
```

The price in the folder name is the front-end USD price.

Files containing `信息`, such as `信息图.png` or `信息图.webp`, are internal product information references only. They must not be displayed on the website.

## Supplier Information Safety

Do not display public-facing supplier information, including:

- Supplier brands
- Taobao
- Tmall
- 1688
- Factory logos
- Chinese supplier details
- Supplier shop names
- Supplier trademarks or watermarks

If a source image or reference contains supplier information, keep it out of the rendered public pages.

## Product Data Flow

Product data is generated from `public/products` by:

```text
scripts/generate-products.mjs
```

The generated output is:

```text
src/data/products.generated.json
```

Manual product content is managed in:

```text
src/data/product-overrides.json
```

Use overrides for customer-facing English product names, descriptions, specs, categories, style tags, highlights, notes, and review flags.

## Contact Information

Contact settings are managed in:

```text
src/site.config.ts
```

Use that file for WhatsApp, email, Instagram, site name, and site description changes.

## Build Requirement

Every change must keep the production build passing:

```bash
npm run build
```
