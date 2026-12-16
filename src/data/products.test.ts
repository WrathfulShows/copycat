import { existsSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { PALETTE_IMAGE, products, shades } from './products';

const publicDir = path.resolve(process.cwd(), 'public');
const assetPath = (url: string) => path.join(publicDir, url.replace(/^\//, ''));

function listFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((entry) => {
    const full = path.join(dir, entry);
    return statSync(full).isDirectory() ? listFiles(full) : [full];
  });
}

/** Every image a product can show: primary (for each shade) and gallery. */
function productImages(): { product: string; image: string; primary: boolean }[] {
  return products.flatMap((product) => {
    const images: { product: string; image: string; primary: boolean }[] = [];
    if (product.department === 'extensions') {
      for (const shadeId of product.availableShades ?? []) {
        const shade = shades.find((s) => s.id === shadeId);
        if (shade) images.push({ product: product.id, image: shade.image, primary: false });
      }
      (product.gallery ?? []).forEach((image) =>
        images.push({ product: product.id, image, primary: false })
      );
    } else {
      expect(product.image, `${product.id} needs a primary image`).toBeTruthy();
      images.push({ product: product.id, image: product.image as string, primary: true });
      (product.gallery ?? []).forEach((image) =>
        images.push({ product: product.id, image, primary: false })
      );
    }
    return images;
  });
}

describe('catalogue integrity', () => {
  it('gives every product a name and a positive EUR price', () => {
    for (const product of products) {
      expect(product.name.trim().length, product.id).toBeGreaterThan(0);
      expect(product.basePrice, product.id).toBeGreaterThan(0);
      expect(product.currency, product.id).toBe('EUR');
      expect(product.imageAlt.trim().length, product.id).toBeGreaterThan(0);
    }
  });

  it('has unique ids and unique names within each category', () => {
    const ids = products.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    const keys = products.map((p) => `${p.categoryId}/${p.name}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('resolves every product and shade image to a real file', () => {
    for (const shade of shades) {
      expect(existsSync(assetPath(shade.image)), shade.image).toBe(true);
    }
    for (const { product, image } of productImages()) {
      expect(existsSync(assetPath(image)), `${product} -> ${image}`).toBe(true);
    }
    expect(existsSync(assetPath(PALETTE_IMAGE)), PALETTE_IMAGE).toBe(true);
  });

  it('uses every product and shade image in public/ (no orphans)', () => {
    const referenced = new Set<string>([
      PALETTE_IMAGE,
      ...shades.map((s) => s.image),
      ...productImages().map((x) => x.image),
    ]);

    const shipped = [
      ...listFiles(path.join(publicDir, 'products')),
      ...listFiles(path.join(publicDir, 'shades')),
    ].map((file) => '/' + path.relative(publicDir, file).split(path.sep).join('/'));

    const orphans = shipped.filter((url) => !referenced.has(url));
    expect(orphans).toEqual([]);
  });

  it('prefixes CopyCat-branded product names when the source image starts with c or cc', () => {
    for (const { product, image, primary } of productImages()) {
      if (!primary) continue;
      const base = path.basename(image).toLowerCase();
      if (base.startsWith('c')) {
        const match = products.find((p) => p.id === product);
        expect(match?.name.startsWith('CopyCat'), `${product}: ${base}`).toBe(true);
      }
    }
  });
});
