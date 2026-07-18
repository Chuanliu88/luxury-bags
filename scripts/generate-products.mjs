import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const rootDir = process.cwd();
const productsDir = path.join(rootDir, "public", "products");
const dataDir = path.join(rootDir, "src", "data");
const generatedPath = path.join(dataDir, "products.generated.json");
const overridesPath = path.join(dataDir, "product-overrides.json");

const defaultOverrides = {
  "WNA-3": {
    title: "Ivory Chinoiserie Brocade Handbag",
    description:
      "An elegant Chinese-inspired brocade handbag with a soft ivory floral pattern. Suitable for gifting, weddings, dinners, and refined everyday styling.",
    specs: {
      Color: "Ivory / Gold",
      Material: "Brocade fabric",
      Style: "Handheld / Shoulder bag",
      Closure: "Zipper",
      Occasion: "Gift, wedding, dinner, daily use"
    }
  }
};

await mkdir(productsDir, { recursive: true });
await mkdir(dataDir, { recursive: true });

async function readJsonOrCreate(filePath, fallback) {
  try {
    return JSON.parse(await readFile(filePath, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }
    await writeFile(filePath, `${JSON.stringify(fallback, null, 2)}\n`);
    return fallback;
  }
}

function slugify(code) {
  return code.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function parseFolderName(folderName) {
  const match = folderName.match(/^(.+?)\s*-\s*价格[:：]\s*(\d+)/);
  if (!match) {
    return null;
  }

  const code = match[1].trim();
  const collection = code.split("-")[0]?.trim() || code;

  return {
    code,
    collection,
    priceUSD: Number(match[2])
  };
}

function isDisplayImage(fileName) {
  const lower = fileName.toLowerCase();
  const isImage = /\.(webp|png|jpe?g|avif)$/i.test(fileName);
  const isInfoImage = fileName.includes("信息");
  return isImage && !isInfoImage && !lower.startsWith(".");
}

function isInfoImage(fileName) {
  return /\.(webp|png|jpe?g|avif)$/i.test(fileName) && fileName.includes("信息");
}

function naturalImageSort(a, b) {
  const aNumber = Number.parseInt(a, 10);
  const bNumber = Number.parseInt(b, 10);

  if (Number.isFinite(aNumber) && Number.isFinite(bNumber) && aNumber !== bNumber) {
    return aNumber - bNumber;
  }

  return a.localeCompare(b, "en", { numeric: true, sensitivity: "base" });
}

function naturalProductSort(a, b) {
  if (a.collection !== b.collection) {
    return a.collection.localeCompare(b.collection, "en", { sensitivity: "base" });
  }

  return a.code.localeCompare(b.code, "en", { numeric: true, sensitivity: "base" });
}

function publicPath(folderName, fileName) {
  return `/products/${encodeURIComponent(folderName).replace(/%2F/g, "/")}/${encodeURIComponent(fileName)}`;
}

function hasValue(value) {
  if (value === null || value === undefined) {
    return false;
  }

  if (typeof value === "string") {
    return value.trim() !== "";
  }

  if (Array.isArray(value)) {
    return value.length > 0;
  }

  if (typeof value === "object") {
    return Object.values(value).some(hasValue);
  }

  return true;
}

function compactObject(object = {}) {
  return Object.fromEntries(
    Object.entries(object).filter(([, value]) => hasValue(value))
  );
}

function cleanOverride(override = {}) {
  return Object.fromEntries(
    Object.entries(override).filter(([key, value]) => {
      if (key === "specs") {
        return hasValue(compactObject(value));
      }

      return hasValue(value);
    })
  );
}

function mergeProduct(baseProduct, override = {}) {
  const cleanedOverride = cleanOverride(override);
  const merged = {
    ...baseProduct,
    ...cleanedOverride,
    specs: {
      ...baseProduct.specs,
      ...compactObject(cleanedOverride.specs || {})
    }
  };

  return merged;
}

const overrides = await readJsonOrCreate(overridesPath, defaultOverrides);
const entries = await readdir(productsDir, { withFileTypes: true });
const products = [];

for (const entry of entries) {
  if (!entry.isDirectory() || entry.name.startsWith(".")) {
    continue;
  }

  const parsed = parseFolderName(entry.name);
  if (!parsed) {
    continue;
  }

  const folderPath = path.join(productsDir, entry.name);
  const files = await readdir(folderPath);
  const galleryFiles = files.filter(isDisplayImage).sort(naturalImageSort);
  const infoFile = files.find(isInfoImage);
  const mainFile = galleryFiles.find((file) => /^1\.(webp|png|jpe?g|avif)$/i.test(file)) || galleryFiles[0];
  const isAfsLeatherCollection = parsed.collection === "AFS";

  const baseProduct = {
    code: parsed.code,
    slug: slugify(parsed.code),
    title: isAfsLeatherCollection
      ? `Leather Handbag ${parsed.code}`
      : `Chinese-Inspired Handbag ${parsed.code}`,
    collection: parsed.collection,
    priceUSD: parsed.priceUSD,
    mainImage: mainFile ? publicPath(entry.name, mainFile) : "",
    images: galleryFiles.map((file) => publicPath(entry.name, file)),
    infoImage: infoFile ? publicPath(entry.name, infoFile) : undefined,
    description: isAfsLeatherCollection
      ? "A leather handbag from the AFS collection with a polished boutique finish, suitable for daily styling, dinners, travel, and gifting."
      : "A Chinese-inspired boutique handbag with refined details, suitable for gifting, weddings, dinners, and elegant everyday styling.",
    availabilityText: "Stock confirmation required",
    category: isAfsLeatherCollection ? "Leather Bags" : "Fabric Bags",
    styleTags: isAfsLeatherCollection ? ["Leather", "AFS Collection"] : ["Fabric"],
    highlights: isAfsLeatherCollection
      ? ["Leather construction", "Part of the AFS collection", "Priced at $99"]
      : [],
    notes: [],
    needsReview: false,
    specs: isAfsLeatherCollection ? { Material: "Leather" } : {}
  };

  products.push(mergeProduct(baseProduct, overrides[parsed.code]));
}

products.sort(naturalProductSort);

await writeFile(generatedPath, `${JSON.stringify(products, null, 2)}\n`);

console.log(`Generated ${products.length} products at ${path.relative(rootDir, generatedPath)}`);
