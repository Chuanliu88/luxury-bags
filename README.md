# Chinoiserie Luxe Bags

English static product catalog for Chinese-inspired boutique handbags. This site is a manual-order catalog, not a cart or online payment store.

## Product Images

Put product folders in:

```text
public/products
```

Folder naming format:

```text
CODE - 价格：USD_PRICE
```

Example:

```text
public/products/WNA-3 - 价格：143/1.webp
public/products/WNA-3 - 价格：143/2.webp
public/products/WNA-3 - 价格：143/3.webp
public/products/WNA-3 - 价格：143/4.webp
public/products/WNA-3 - 价格：143/信息图.png
```

Rules:

- `1.webp` is the main image.
- Other product images such as `2.webp`, `3.webp`, and `4.webp` are shown in the detail gallery.
- `信息图.png` or `信息图.webp` is only for internal product reference and is not shown on the website.
- `价格：143` means the frontend USD price: `$143`.
- Do not show supplier shop names, supplier branding, logos, trademarks, or Chinese supplier marks on the frontend.

## Product Data

Generate product data from the folders:

```bash
npm run generate-products
```

The script scans `public/products` and writes:

```text
src/data/products.generated.json
```

To manually edit English titles, description, material, size, color, or other specs, update:

```text
src/data/product-overrides.json
```

Example:

```json
{
  "WNA-3": {
    "title": "Ivory Chinoiserie Brocade Handbag",
    "description": "An elegant Chinese-inspired brocade handbag with a soft ivory floral pattern.",
    "specs": {
      "Color": "Ivory / Gold",
      "Material": "Brocade fabric",
      "Style": "Handheld / Shoulder bag"
    }
  }
}
```

If an internal supplier code is useful, you can store it as `internalSupplierCode` in overrides, but it is not displayed on the frontend.

## Contact Settings

Edit contact details in:

```text
src/site.config.ts
```

Fields:

- `whatsappNumber`
- `email`
- `instagram`
- `siteName`
- `siteDescription`

## Run Locally

```bash
npm install
npm run generate-products
npm run dev
npm run build
```

`npm run build` automatically runs `npm run generate-products` first through `prebuild`.
