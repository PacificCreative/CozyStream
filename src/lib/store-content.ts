import { existsSync } from 'node:fs'
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'

const PRODUCTS_DIR = path.resolve(process.cwd(), '../content/products')
const LEAD_MAGNET_COPY_PATH = path.resolve(process.cwd(), '../content/lead-magnet/copy.md')
const PRODUCT_PREVIEW_DIR = path.resolve(process.cwd(), 'public/assets/products')

const PRODUCT_PRICES: Record<string, number> = {
  'autumn-wanderer': 2999,
  'celestial-library': 3299,
  'cherry-blossom-dreams': 3199,
  'enchanted-grove': 2999,
  'faerie-hollow': 2799,
  'moonlit-cottage': 2999,
  'ocean-cottage': 2799,
  'snowfall-sanctuary': 3099,
  'stardew-meadow': 2499,
  'witchs-garden': 3399,
}

const PRODUCT_ACCENTS: Record<string, string> = {
  'autumn-wanderer': '#E9C46A',
  'celestial-library': '#6D5B98',
  'cherry-blossom-dreams': '#F2D1C9',
  'enchanted-grove': '#8DA399',
  'faerie-hollow': '#89B6A5',
  'moonlit-cottage': '#556987',
  'ocean-cottage': '#7FAACF',
  'snowfall-sanctuary': '#B8C5D6',
  'stardew-meadow': '#8AAE92',
  'witchs-garden': '#7E6A9E',
}

export type StoreProduct = {
  id: string
  slug: string
  name: string
  seoTitle: string
  metaDescription: string
  tags: string[]
  altText: string[]
  descriptionMarkdown: string
  shortDescription: string
  priceCents: number
  currency: 'USD'
  previewImageUrl: string
  accentColor: string
}

export type LeadMagnetCopy = {
  headline: string
  subHeadline: string
  body: string[]
  cta: string
}

function getMatch(source: string, pattern: RegExp): string {
  return source.match(pattern)?.[1]?.trim() ?? ''
}

function parseAltText(source: string): string[] {
  const block = source.match(/\*\*Alt Text\*\*:\s*([\s\S]*?)\n\n##\sProduct Description/)
  if (!block) {
    return []
  }

  return block[1]
    .split('\n')
    .map((line) => line.replace(/^[-*]\s*/, '').trim())
    .filter(Boolean)
}

function parseDescription(source: string): string {
  const marker = '## Product Description'
  const start = source.indexOf(marker)

  if (start === -1) {
    return ''
  }

  return source.slice(start + marker.length).trim()
}

function parseParagraphs(source: string): string[] {
  return source
    .split('\n\n')
    .map((chunk) => chunk.replace(/\*\*/g, '').trim())
    .filter(Boolean)
}

function getPreviewImageUrl(slug: string): string {
  const pngPath = path.resolve(PRODUCT_PREVIEW_DIR, `${slug}.png`)
  if (existsSync(pngPath)) {
    return `/assets/products/${slug}.png`
  }

  return `/assets/products/${slug}.svg`
}

function parseProduct(source: string, slug: string): StoreProduct {
  const name = getMatch(source, /^#\sProduct Listing:\s(.+)$/m)
  const seoTitle = getMatch(source, /\*\*SEO Product Title\*\*:\s(.+)/)
  const metaDescription = getMatch(source, /\*\*Meta Description\*\*:\s(.+)/)
  const tags = getMatch(source, /\*\*Tags\*\*:\s(.+)/)
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean)
  const descriptionMarkdown = parseDescription(source)

  return {
    id: slug,
    slug,
    name,
    seoTitle,
    metaDescription,
    tags,
    altText: parseAltText(source),
    descriptionMarkdown,
    shortDescription: metaDescription,
    priceCents: PRODUCT_PRICES[slug] ?? 2999,
    currency: 'USD',
    previewImageUrl: getPreviewImageUrl(slug),
    accentColor: PRODUCT_ACCENTS[slug] ?? '#8DA399',
  }
}

export async function getStoreProducts(): Promise<StoreProduct[]> {
  const entries = await readdir(PRODUCTS_DIR)
  const markdownFiles = entries.filter((entry) => entry.endsWith('.md')).sort()

  const products = await Promise.all(
    markdownFiles.map(async (fileName) => {
      const slug = fileName.replace(/\.md$/, '')
      const source = await readFile(path.resolve(PRODUCTS_DIR, fileName), 'utf8')
      return parseProduct(source, slug)
    }),
  )

  return products.sort((a, b) => a.name.localeCompare(b.name))
}

export async function getStoreProductBySlug(slug: string): Promise<StoreProduct | null> {
  const sourcePath = path.resolve(PRODUCTS_DIR, `${slug}.md`)

  if (!existsSync(sourcePath)) {
    return null
  }

  const source = await readFile(sourcePath, 'utf8')
  return parseProduct(source, slug)
}

export async function getLeadMagnetCopy(): Promise<LeadMagnetCopy> {
  const source = await readFile(LEAD_MAGNET_COPY_PATH, 'utf8')

  const headline = getMatch(source, /\*\*Headline\*\*:\s(.+)/)
  const subHeadline = getMatch(source, /\*\*Sub-headline\*\*:\s(.+)/)
  const cta = getMatch(source, /\*\*Call to Action \(CTA\)\*\*:\s(.+)/)
  const bodySection = source.match(/\*\*Body Copy\*\*:\s*([\s\S]*?)\n\n\*\*What's Inside\*\*/)?.[1] ?? ''

  return {
    headline,
    subHeadline,
    body: parseParagraphs(bodySection),
    cta,
  }
}
