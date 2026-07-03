import { createRootRoute, Outlet } from '@tanstack/react-router';
import '../styles/app.css';

export const Route = createRootRoute({
  component: () => (
    <div className="min-h-screen bg-[#fdf8f0] text-[#1a1a2e]">
      {/* Nav */}
      <nav className="border-b border-[#e8b4c0]/30 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <span className="font-['Playfair_Display'] text-2xl font-bold text-[#1a2a6c]">Cozy Stream</span>
            <span className="font-['Inter'] text-sm text-[#7c6af7]">Co.</span>
          </a>
          <div className="flex items-center gap-6 text-sm font-['Inter']">
            <a href="/products" className="text-[#555577] hover:text-[#7c6af7] transition-colors">Packs</a>
            <a href="/blog" className="text-[#555577] hover:text-[#7c6af7] transition-colors">Blog</a>
            <a href="/commissions" className="text-[#555577] hover:text-[#7c6af7] transition-colors">Commissions</a>
            <a href="/cart" className="text-[#555577] hover:text-[#7c6af7] transition-colors">
              <span className="inline-flex items-center gap-1">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
                Cart
              </span>
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#1a2a6c] text-[#fdf8f0] mt-20">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid grid-cols-3 gap-8">
            <div>
              <h3 className="font-['Playfair_Display'] text-lg font-semibold mb-3">Cozy Stream Co.</h3>
              <p className="text-sm text-[#f0c060]">Your stream, beautifully yours.</p>
            </div>
            <div>
              <h4 className="font-['Inter'] text-sm font-semibold mb-3 uppercase tracking-wider text-[#f0c060]">Links</h4>
              <div className="space-y-2 text-sm font-['Inter']">
                <a href="/products" className="block hover:text-[#e8b4c0]">Shop</a>
                <a href="/blog" className="block hover:text-[#e8b4c0]">Blog</a>
                <a href="/commissions" className="block hover:text-[#e8b4c0]">Commissions</a>
              </div>
            </div>
            <div>
              <h4 className="font-['Inter'] text-sm font-semibold mb-3 uppercase tracking-wider text-[#f0c060]">Legal</h4>
              <div className="space-y-2 text-sm font-['Inter']">
                <a href="/terms" className="block hover:text-[#e8b4c0]">Terms</a>
                <a href="/privacy" className="block hover:text-[#e8b4c0]">Privacy</a>
                <a href="/refund" className="block hover:text-[#e8b4c0]">Refunds</a>
              </div>
            </div>
          </div>
          <div className="border-t border-[#555577]/30 mt-8 pt-8 text-center text-sm text-[#555577]">
            &copy; 2026 Cozy Stream Co. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  ),
});
