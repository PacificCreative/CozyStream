// Stripe payment links for Cozy Stream Co. products
// Each product has a direct Stripe checkout link

export const STRIPE_LINKS: Record<string, string> = {
  'complete-pack': 'https://buy.stripe.com/28E14n4gibpi1Vw4Cg4Ja00',
  'premium-pack': null, // Not created yet — generate with create_payment_link
  'emote-set': null,    // Not created yet
};

export const PRODUCT_PRICES: Record<string, { price: string; cents: number }> = {
  'enchanted-grove': { price: '$29.99', cents: 2999 },
  'moonlit-cottage': { price: '$29.99', cents: 2999 },
  'celestial-library': { price: '$34.99', cents: 3499 },
  'cherry-blossom-dreams': { price: '$29.99', cents: 2999 },
  'autumn-wanderer': { price: '$29.99', cents: 2999 },
  'ocean-cottage': { price: '$29.99', cents: 2999 },
  'snowfall-sanctuary': { price: '$34.99', cents: 3499 },
  'witchs-garden': { price: '$29.99', cents: 2999 },
  'stardew-meadow': { price: '$29.99', cents: 2999 },
  'faerie-hollow': { price: '$34.99', cents: 3499 },
};

export const LAUNCH_PACKS = [
  { slug: 'enchanted-grove', name: 'Enchanted Grove', tag: 'Evergreen', desc: 'Ancient forest at dusk with fireflies and glowing mushrooms' },
  { slug: 'moonlit-cottage', name: 'Moonlit Cottage', tag: 'Evergreen', desc: 'Cozy interior with candlelight and rain on warm windows' },
  { slug: 'celestial-library', name: 'Celestial Library', tag: 'Evergreen', desc: 'Dark academia with floating books and star maps' },
  { slug: 'cherry-blossom-dreams', name: 'Cherry Blossom Dreams', tag: 'Evergreen', desc: 'Japanese garden in spring with soft pastel skies' },
  { slug: 'autumn-wanderer', name: 'Autumn Wanderer', tag: 'Seasonal', desc: 'Crisp fall forest path with amber tones and falling leaves' },
  { slug: 'ocean-cottage', name: 'Ocean Cottage', tag: 'Evergreen', desc: 'Seaside cottage with gentle waves and soft blue-greens' },
  { slug: 'snowfall-sanctuary', name: 'Snowfall Sanctuary', tag: 'Seasonal', desc: 'Winter cabin with snowfall and warm fireplace glow' },
  { slug: 'witchs-garden', name: "Witch's Garden", tag: 'Trend', desc: 'Potion room with herbs drying and soft cauldron glow' },
  { slug: 'stardew-meadow', name: 'Stardew Meadow', tag: 'Trend', desc: 'Farm fantasy with sunflowers and garden aesthetic' },
  { slug: 'faerie-hollow', name: 'Faerie Hollow', tag: 'Evergreen', desc: 'Mushroom circles with gossamer wings and gold dust' },
];
