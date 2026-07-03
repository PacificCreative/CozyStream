import { createFileRoute, Link } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
  component: HomePage,
});

// Product data (from /home/team/shared/content/products/)
const launchPacks = [
  { slug: 'enchanted-grove', name: 'Enchanted Grove', price: '$29.99', tag: 'Evergreen', desc: 'Ancient forest at dusk with fireflies and glowing mushrooms' },
  { slug: 'moonlit-cottage', name: 'Moonlit Cottage', price: '$29.99', tag: 'Evergreen', desc: 'Cozy interior with candlelight and rain on warm windows' },
  { slug: 'celestial-library', name: 'Celestial Library', price: '$34.99', tag: 'Evergreen', desc: 'Dark academia with floating books and star maps' },
  { slug: 'cherry-blossom-dreams', name: 'Cherry Blossom Dreams', price: '$29.99', tag: 'Evergreen', desc: 'Japanese garden in spring with soft pastel skies' },
  { slug: 'autumn-wanderer', name: 'Autumn Wanderer', price: '$29.99', tag: 'Seasonal', desc: 'Crisp fall forest path with amber tones and falling leaves' },
  { slug: 'ocean-cottage', name: 'Ocean Cottage', price: '$29.99', tag: 'Evergreen', desc: 'Seaside cottage with gentle waves and soft blue-greens' },
  { slug: 'snowfall-sanctuary', name: 'Snowfall Sanctuary', price: '$34.99', tag: 'Seasonal', desc: 'Winter cabin with snowfall and warm fireplace glow' },
  { slug: 'witchs-garden', name: "Witch's Garden", price: '$29.99', tag: 'Trend', desc: 'Potion room with herbs drying and soft cauldron glow' },
  { slug: 'stardew-meadow', name: 'Stardew Meadow', price: '$29.99', tag: 'Trend', desc: 'Farm fantasy with sunflowers and garden aesthetic' },
  { slug: 'faerie-hollow', name: 'Faerie Hollow', price: '$34.99', tag: 'Evergreen', desc: 'Mushroom circles with gossamer wings and gold dust' },
];

function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#fdf8f0] via-[#f9f8ff] to-[#fdf8f0] py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl font-bold text-[#1a2a6c] mb-6">
            Your Stream,<br />
            <span className="text-[#7c6af7]">Beautifully Yours</span>
          </h1>
          <p className="font-['Inter'] text-lg text-[#555577] max-w-2xl mx-auto mb-8">
            Fantasy-infused streaming packages for cozy gamers. Animated overlays, premium emotes,
            and everything you need to go live — with zero setup fuss.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/products" className="inline-flex items-center px-8 py-3 bg-[#7c6af7] text-white rounded-lg font-['Inter'] font-semibold hover:bg-[#6b5ae0] transition-colors">
              Browse Packs
            </Link>
            <a href="#lead-magnet" className="inline-flex items-center px-8 py-3 border-2 border-[#7c6af7] text-[#7c6af7] rounded-lg font-['Inter'] font-semibold hover:bg-[#7c6af7]/5 transition-colors">
              Free Starter Kit
            </a>
          </div>
        </div>
      </section>

      {/* Lead Magnet */}
      <section id="lead-magnet" className="py-16 bg-[#f0c060]/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 border border-[#f0c060]/30">
            <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#1a2a6c] mb-4">
              Get Your Free Starter Kit
            </h2>
            <p className="font-['Inter'] text-[#555577] mb-6 max-w-lg mx-auto">
              Free webcam frame, channel panels, and setup guide — everything you need to start streaming beautifully.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="your@email.com" className="flex-1 px-4 py-3 border border-[#e8b4c0] rounded-lg font-['Inter'] text-sm focus:outline-none focus:ring-2 focus:ring-[#7c6af7]" />
              <button type="submit" className="px-6 py-3 bg-[#7c6af7] text-white rounded-lg font-['Inter'] font-semibold hover:bg-[#6b5ae0] transition-colors whitespace-nowrap">
                Get Free Kit
              </button>
            </form>
            <p className="text-xs text-[#555577] mt-3 font-['Inter']">No spam. Unsubscribe anytime.</p>
          </div>
        </div>
      </section>

      {/* Featured Packs */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#1a2a6c] mb-2">Featured Packs</h2>
          <p className="font-['Inter'] text-[#555577] mb-8">Complete streaming identities, ready to import.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {launchPacks.slice(0, 6).map((pack) => (
              <Link
                key={pack.slug}
                to="/products"
                className="group bg-white rounded-xl shadow-sm border border-[#e8b4c0]/20 overflow-hidden hover:shadow-md transition-all"
              >
                <div className="h-48 bg-gradient-to-br from-[#7c6af7]/20 to-[#f0c060]/20 flex items-center justify-center font-['Playfair_Display'] text-[#1a2a6c]/30 text-lg">
                  {pack.name}
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-['Inter'] font-semibold text-[#7c6af7] uppercase tracking-wider">{pack.tag}</span>
                    <span className="font-['Inter'] font-bold text-[#1a2a6c]">{pack.price}</span>
                  </div>
                  <h3 className="font-['Playfair_Display'] text-lg font-semibold text-[#1a2a6c] mb-1">{pack.name}</h3>
                  <p className="font-['Inter'] text-sm text-[#555577]">{pack.desc}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/products" className="inline-flex items-center px-6 py-3 bg-[#1a2a6c] text-white rounded-lg font-['Inter'] font-semibold hover:bg-[#151f52] transition-colors">
              View All Packs
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-[#f9f8ff]">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#1a2a6c] text-center mb-12">What You Get</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Complete Identity', desc: 'Animated screens, overlays, emotes, badges, panels — everything in one cohesive pack.' },
              { title: 'Zero Setup Fuss', desc: 'Pre-built OBS scene collections. Import one file and your stream is ready to go live.' },
              { title: '100% Original Art', desc: 'Every asset is uniquely generated. No stock assets, no templates — just enchanting original design.' },
            ].map((feat) => (
              <div key={feat.title} className="bg-white rounded-xl p-6 shadow-sm border border-[#e8b4c0]/20">
                <h3 className="font-['Playfair_Display'] text-lg font-semibold text-[#1a2a6c] mb-2">{feat.title}</h3>
                <p className="font-['Inter'] text-sm text-[#555577]">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
