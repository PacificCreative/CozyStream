import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/cart')({
  component: CartPage,
});

function CartPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="font-['Playfair_Display'] text-4xl font-bold text-[#1a2a6c] mb-8">Your Cart</h1>
      <div className="bg-white rounded-xl shadow-sm border border-[#e8b4c0]/20 p-8 text-center">
        <svg className="mx-auto mb-4 text-[#e8b4c0]" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
        <p className="font-['Inter'] text-[#555577] mb-4">Your cart is empty.</p>
        <a href="/products" className="inline-flex items-center px-6 py-3 bg-[#7c6af7] text-white rounded-lg font-['Inter'] font-semibold hover:bg-[#6b5ae0] transition-colors">
          Browse Packs
        </a>
      </div>
    </div>
  );
}

export default CartPage;
