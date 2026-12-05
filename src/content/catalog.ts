/**
 * PREVIEW CATALOGUE.
 * Every product, price and measurement here is placeholder content used to
 * design the storefront before a backend and the print partner's real data
 * exist. Nothing here is a claim about a real garment. Replace this module
 * with the backend adapter at launch; the shape below is what the UI reads.
 */

export type ProductType = 'tee' | 'hoodie' | 'shorts';
export type Tone = 'black' | 'chalk' | 'steel';

export interface Colour {
  id: string;
  name: string;
  tone: Tone;
  swatch: string;
}

export interface Measurement {
  /** Flat garment measurements in cm. */
  chest?: number;
  length?: number;
  sleeve?: number;
  shoulder?: number;
  waist?: number;
  inseam?: number;
  hip?: number;
}

export interface Product {
  slug: string;
  name: string;
  type: ProductType;
  /** Plain fit word shown on cards and above the size picker. */
  fit: 'Regular fit' | 'Oversized fit' | 'Relaxed fit';
  fitNote: string;
  price: number;
  summary: string;
  colours: Colour[];
  sizes: string[];
  /** Preview figures, flat garment cm per size. */
  measurements: Record<string, Measurement>;
  /** Which fields to show for this product type. */
  measureKeys: (keyof Measurement)[];
  /** Only claims that are true of every garment. No fabric figures until supplied. */
  details: string[];
}

const COLOURS: Record<string, Colour> = {
  black: { id: 'black', name: 'Rubber black', tone: 'black', swatch: '#141416' },
  chalk: { id: 'chalk', name: 'Chalk', tone: 'chalk', swatch: '#E9E9E5' },
  steel: { id: 'steel', name: 'Steel grey', tone: 'steel', swatch: '#6B6F77' },
};

const TEE_SIZES = ['XS', 'S', 'M', 'L', 'XL', '2XL'];

function tee(base: number, oversized = false): Record<string, Measurement> {
  const out: Record<string, Measurement> = {};
  TEE_SIZES.forEach((s, i) => {
    out[s] = {
      chest: base + i * 4 + (oversized ? 8 : 0),
      length: 66 + i * 2,
      shoulder: 42 + i * 1.5 + (oversized ? 5 : 0),
      sleeve: 20 + i * 0.7,
    };
  });
  return out;
}

function hoodie(base: number): Record<string, Measurement> {
  const out: Record<string, Measurement> = {};
  TEE_SIZES.forEach((s, i) => {
    out[s] = {
      chest: base + i * 4,
      length: 66 + i * 2,
      shoulder: 46 + i * 1.5,
      sleeve: 60 + i * 1.2,
    };
  });
  return out;
}

function shorts(): Record<string, Measurement> {
  const out: Record<string, Measurement> = {};
  TEE_SIZES.forEach((s, i) => {
    out[s] = { waist: 32 + i * 2.5, hip: 48 + i * 2.5, inseam: 12 + i * 0.5, length: 42 + i * 1 };
  });
  return out;
}

export const products: Product[] = [
  {
    slug: 'corvo-training-tee',
    name: 'Corvo Training Tee',
    type: 'tee',
    fit: 'Regular fit',
    fitNote: 'Cut close through the chest and shoulders with room to move.',
    price: 69,
    summary: 'The everyday gym tee with the raven on the chest.',
    colours: [COLOURS.black, COLOURS.chalk],
    sizes: TEE_SIZES,
    measurements: tee(50),
    measureKeys: ['chest', 'length', 'shoulder', 'sleeve'],
    details: ['Raven mark printed on the chest', 'Printed to order, designed in New Zealand', 'Machine wash cold, inside out'],
  },
  {
    slug: 'corvo-oversized-tee',
    name: 'Corvo Oversized Tee',
    type: 'tee',
    fit: 'Oversized fit',
    fitNote: 'Boxier body and dropped shoulder. Size down for a regular fit.',
    price: 75,
    summary: 'A roomier tee with a dropped shoulder.',
    colours: [COLOURS.steel, COLOURS.black],
    sizes: TEE_SIZES,
    measurements: tee(50, true),
    measureKeys: ['chest', 'length', 'shoulder', 'sleeve'],
    details: ['Raven mark printed on the chest', 'Printed to order, designed in New Zealand', 'Machine wash cold, inside out'],
  },
  {
    slug: 'corvo-pullover-hoodie',
    name: 'Corvo Pullover Hoodie',
    type: 'hoodie',
    fit: 'Relaxed fit',
    fitNote: 'Relaxed through the body so it layers over a tee.',
    price: 139,
    summary: 'A pullover hoodie for the warm-up and the walk home.',
    colours: [COLOURS.steel, COLOURS.black],
    sizes: TEE_SIZES,
    measurements: hoodie(58),
    measureKeys: ['chest', 'length', 'shoulder', 'sleeve'],
    details: ['Raven mark printed on the chest', 'Printed to order, designed in New Zealand', 'Machine wash cold, inside out'],
  },
  {
    slug: 'corvo-training-shorts',
    name: 'Corvo Training Shorts',
    type: 'shorts',
    fit: 'Regular fit',
    fitNote: 'Sits at the natural waist with an elastic waistband.',
    price: 79,
    summary: 'Training shorts with the raven on the leg.',
    colours: [COLOURS.black, COLOURS.chalk],
    sizes: TEE_SIZES,
    measurements: shorts(),
    measureKeys: ['waist', 'hip', 'inseam', 'length'],
    details: ['Raven mark printed on the leg', 'Printed to order, designed in New Zealand', 'Machine wash cold, inside out'],
  },
];

export const typeLabels: Record<ProductType, string> = {
  tee: 'Tees',
  hoodie: 'Hoodies',
  shorts: 'Shorts',
};

export const measureLabels: Record<keyof Measurement, string> = {
  chest: 'Chest',
  length: 'Length',
  shoulder: 'Shoulder',
  sleeve: 'Sleeve',
  waist: 'Waist',
  inseam: 'Inseam',
  hip: 'Hip',
};

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug) ?? null;
}

export function getByType(type?: string | null) {
  if (!type) return products;
  return products.filter((p) => p.type === type);
}

export function startingPrice(type: ProductType) {
  const prices = products.filter((p) => p.type === type).map((p) => p.price);
  return Math.min(...prices);
}
