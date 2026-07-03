import { createFileRoute, Link } from '@tanstack/react-router';

export const Route = createFileRoute('/products')({
  component: ProductsPage,
});

const allPacks = [
  { slug: 'enchanted-grove', name: 'Enchanted Grove', price: '$29.99', tag: 'Evergreen', desc: 'Ancient forest at dusk with fireflies and glowing mushrooms', color: '#2d5a27' },
  { slug: 'moonlit-cottage', name: 'Moonlit Cottage', price: '$29.99', tag: 'Evergreen', desc: 'Cozy interior with candlelight and rain on warm windows', color: '#4a3f6b' },
  { slug: 'celestial-library', name: 'Celestial Library', price: '$34.99', tag: 'Evergreen', desc: 'Dark academia with floating books and star maps', color: '#1a1a3e' },
  { slug: 'cherry-blossom-dreams', name: 'Cherry Blossom Dreams', price: '$29.99', tag: 'Evergreen', desc: 'Japanese garden in spring with soft pastel skies', color: '#e8b4c0' },
  { slug: 'autumn-wanderer', name: 'Autumn Wanderer', price: '$29.99', tag: 'Seasonal', desc: 'Crisp fall forest path with amber tones and falling leaves', color: '#c06030' },
  { slug: 'ocean-cottage', name: 'Ocean Cottage', price: '$29.99', tag: 'Evergreen', desc: 'Seaside cottage with gentle waves and soft blue-greens', color: '#4a7c8c' },
  { slug: 'snowfall-sanctuary', name: 'Snowfall Sanctuary', price: '$34.99', tag: 'Seasonal', desc: 'Winter cabin with snowfall and warm fireplace glow', color: '#2c4c6c' },
  { slug: 'witchs-garden', name: "Witch's Garden", price: '$29.99', tag: 'Trend', desc: 'Potion room with herbs drying and soft cauldron glow', color: '#3a2a4c' },
  { slug: 'stardew-meadow', name: 'Stardew Meadow', price: '$29.99', tag: 'Trend', desc: 'Farm fantasy with sunflowers and garden aesthetic', color: '#7c9c3c' },
  { slug: 'faerie-hollow', name: 'Faerie Hollow', price: '$34.99', tag: 'Evergreen', desc: 'Mushroom circles with gossamer wings and gold dust', color: '#8c6abc' },
];

const filters = ['All', 'Evergreen', 'Seasonal', 'Trend'];

function ProductsPage() {
  const filter = 'All'; // Default for now

  const filtered = filter === 'All' ? allPacks : allPacks.filter(p => p.tag === filter);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="font-['Playfair_Display'] text-4xl font-bold text-[#1a2a6c] mb-2">All Streaming Packs</h1>
      <p className="font-['Inter'] text-[#555577] mb-8">Complete Twitch streaming identities, ready to import.</p>

      {/* Filters */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {filters.map((f) => (
          <button
            key={f}
            className={`px-4 py-2 rounded-lg text-sm font-['Inter'] font-medium transition-colors ${
              f === filter
                ? 'bg-[#7c6af7] text-white'
                : 'bg-white text-[#555577] border border-[#e8b4c0]/30 hover:border-[#7c6af7]/50'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((pack) => (
          <div key={pack.slug} className="group bg-white rounded-xl shadow-sm border border-[#e8b4c0]/20 overflow-hidden hover:shadow-md transition-all cursor-pointer">
            <div
              className="h-48 flex items-center justify-center font-['Playfair_Display'] text-white/40 text-lg"
              style={{ background: `linear-gradient(135deg, ${pack.color}88, ${pack.color}44)` }}
            >
              {pack.name}
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-['Inter'] font-semibold text-[#7c6af7] uppercase tracking-wider">{pack.tag}</span>
                <span className="font-['Inter'] font-bold text-[#1a2a6c]">{pack.price}</span>
              </div>
              <h3 className="font-['Playfair_Display'] text-lg font-semibold text-[#1a2a6c] mb-1">{pack.name}</h3>
              <p className="font-['Inter'] text-sm text-[#555577] mb-4">{pack.desc}</p>
              <button className="w-full py-2 bg-[#7c6af7] text-white rounded-lg font-['Inter'] text-sm font-semibold hover:bg-[#6b5ae0] transition-colors">
                View Pack
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductsPage;
