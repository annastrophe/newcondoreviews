import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    formerName: z.string().optional(),
    type: z.enum(['Condo', 'EC', 'Mixed-use']),
    district: z.string(), // e.g. "D25"
    area: z.string(), // e.g. "Woodlands"
    region: z.enum(['CCR', 'RCR', 'OCR']),
    address: z.string(),
    developer: z.string(),
    tenure: z.string(),
    units: z.string(),
    nearestMrt: z.string(),
    landPrice: z.string(),
    landRate: z.string(), // psf ppr
    landDate: z.string(), // tender close
    bids: z.string().optional(),
    unitTypes: z.string().optional(),
    expectedTop: z.string().optional(),
    previewDate: z.string(), // human readable, may be "Target …"
    bookingDate: z.string().optional(),
    stage: z.number().min(1).max(4), // furthest stage published
    status: z.enum(['Land sold', 'Details confirmed', 'Preview', 'Launched']),
    sortDate: z.coerce.date(), // expected preview, for ordering
    summary: z.string(),
    // short buyer-facing facts for cards
    mrtWalk: z.string().optional(),   // e.g. "5 min to Woodlands South MRT"
    bedrooms: z.string().optional(),  // e.g. "3–5BR"
    topYear: z.string().optional(),   // e.g. "TOP 2030"
    updated: z.coerce.date(),
    // ── infographic data ──
    bidList: z.array(z.object({ name: z.string(), psf: z.number(), note: z.string().optional() })).optional(),
    bidNote: z.string().optional(),
    comparables: z.array(z.object({ name: z.string(), psf: z.number(), note: z.string().optional(), self: z.boolean().optional() })).optional(),
    estimate: z.object({ low: z.number(), high: z.number(), basis: z.string() }).optional(),
    unitMix: z.array(z.object({ type: z.string(), units: z.number(), size: z.string().optional() })).optional(),
    // ── preview status (drives the prominent preview badge) ──
    preview: z.object({
      status: z.enum(['tbc', 'target', 'confirmed']), // tbc = no date; target = reported/targeted; confirmed = developer-confirmed
      start: z.coerce.date().optional(),
      end: z.coerce.date().optional(),
      booking: z.coerce.date().optional(),
      soldOut: z.boolean().optional(),
      soldOutDate: z.coerce.date().optional(),
      note: z.string().optional(),
    }).optional(),
    // ── price vs nearby launches / resale ──
    priceCompare: z.array(z.object({
      name: z.string(),
      psf: z.number(),
      kind: z.enum(['New launch', 'Resale condo', 'Resale EC']),
      note: z.string().optional(),
    })).optional(),
    priceCompareSource: z.string().optional(),
    // ── affordability calculator inputs ──
    typicalSizes: z.array(z.object({ type: z.string(), sqft: z.number() })).optional(),
    // ── stack guide (fill once the site plan is out) ──
    stacks: z.array(z.object({ stack: z.string(), facing: z.string(), good: z.string(), watch: z.string() })).optional(),
    stacksNote: z.string().optional(),
    // ── review sections: quality, location, exit ──
    quality: z.object({
      summary: z.string(),
      team: z.array(z.object({ role: z.string(), name: z.string(), note: z.string().optional() })),
      track: z.array(z.object({ name: z.string(), note: z.string() })),
    }).optional(),
    location: z.object({
      summary: z.string(),
      schools: z.array(z.object({ name: z.string(), level: z.enum(['Primary', 'Secondary', 'JC', 'International']), dist: z.string() })),
      schoolsNote: z.string().optional(),
      transport: z.array(z.object({ name: z.string(), dist: z.string() })),
      amenities: z.array(z.object({ name: z.string(), note: z.string() })),
      upcoming: z.array(z.object({ name: z.string(), when: z.string(), note: z.string() })),
    }).optional(),
    exit: z.object({
      summary: z.string(),
      pools: z.array(z.object({ who: z.string(), depth: z.enum(['Deep', 'Moderate', 'Thin']), why: z.string() })),
      risks: z.array(z.string()),
      sources: z.array(z.object({ title: z.string(), url: z.string() })).optional(),
    }).optional(),
    // ── floor plans + site plan (official, with permission) ──
    sitePlan: z.object({ src: z.string(), credit: z.string() }).optional(),
    floorPlans: z.array(z.object({ type: z.string(), code: z.string(), sqft: z.number(), src: z.string() })).optional(),
    floorPlanCredit: z.string().optional(),
    // ── official developer images: put files in public/projects/<id>/ ──
    images: z.array(z.object({ src: z.string(), alt: z.string(), credit: z.string() })).optional(),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    project: z.string(), // project id (filename)
    stage: z.number().min(1).max(4),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    faq: z
      .array(z.object({ q: z.string(), a: z.string() }))
      .optional(),
    sources: z
      .array(z.object({ title: z.string(), url: z.string() }))
      .optional(),
  }),
});

export const collections = { projects, articles };

export const STAGES = {
  1: { label: 'Land sale', short: 'Land' },
  2: { label: 'Confirmed details', short: 'Details' },
  3: { label: 'Review & preview', short: 'Review' },
  4: { label: 'Launch-day results', short: 'Results' },
} as const;
