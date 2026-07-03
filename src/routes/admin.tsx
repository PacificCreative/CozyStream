import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/admin')({
  component: AdminDashboard,
});

const mockPacks = [
  {
    id: 1,
    name: 'Enchanted Grove',
    type: 'Evergreen',
    status: 'pending',
    thumbnail: null,
    hasAssets: true,
  },
  {
    id: 2,
    name: 'Moonlit Cottage',
    type: 'Evergreen',
    status: 'pending',
    thumbnail: null,
    hasAssets: true,
  },
  {
    id: 3,
    name: 'Celestial Library',
    type: 'Evergreen',
    status: 'approved',
    thumbnail: null,
    hasAssets: true,
  },
];

function AdminDashboard() {
  const pendingCount = mockPacks.filter(p => p.status === 'pending').length;
  const approvedCount = mockPacks.filter(p => p.status === 'approved').length;

  return (
    <div className="min-h-screen bg-[#f9f8ff]">
      {/* Admin Header */}
      <div className="bg-[#1a2a6c] text-white">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h1 className="font-['Playfair_Display'] text-3xl font-bold">Admin Dashboard</h1>
          <p className="font-['Inter'] text-sm text-[#f0c060] mt-1">Weekly review panel</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Bar */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Pending Review', value: pendingCount, color: 'text-yellow-600' },
            { label: 'Approved', value: approvedCount, color: 'text-green-600' },
            { label: 'This Week', value: '3 packs', color: 'text-[#7c6af7]' },
            { label: 'Catalog Total', value: '10 packs', color: 'text-[#1a2a6c]' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl p-4 shadow-sm border border-[#e8b4c0]/20">
              <p className="font-['Inter'] text-xs text-[#555577] uppercase tracking-wider">{stat.label}</p>
              <p className={`font-['Playfair_Display'] text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Weekly Products Review */}
        <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#1a2a6c] mb-4">This Week's Packs</h2>
        <div className="space-y-4">
          {mockPacks.map((pack) => (
            <div key={pack.id} className="bg-white rounded-xl shadow-sm border border-[#e8b4c0]/20 p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#7c6af7]/20 to-[#f0c060]/20 rounded-lg flex items-center justify-center text-[#1a2a6c]/30 font-['Inter'] text-xs">
                    Preview
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-['Playfair_Display'] text-lg font-semibold text-[#1a2a6c]">{pack.name}</h3>
                      <span className="text-xs font-['Inter'] font-medium text-[#7c6af7] bg-[#7c6af7]/10 px-2 py-0.5 rounded">{pack.type}</span>
                    </div>
                    <p className={`font-['Inter'] text-sm mt-1 ${
                      pack.status === 'approved' ? 'text-green-600' : 'text-yellow-600'
                    }`}>
                      {pack.status === 'approved' ? '✓ Approved' : '⏳ Pending review'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {pack.status === 'pending' ? (
                    <>
                      <button className="px-4 py-2 bg-green-600 text-white rounded-lg font-['Inter'] text-sm font-medium hover:bg-green-700 transition-colors">
                        Approve
                      </button>
                      <button className="px-4 py-2 border border-red-300 text-red-600 rounded-lg font-['Inter'] text-sm font-medium hover:bg-red-50 transition-colors">
                        Request Tweak
                      </button>
                    </>
                  ) : (
                    <span className="flex items-center gap-1 text-green-600 font-['Inter'] text-sm">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 6L9 17l-5-5"/>
                      </svg>
                      Published
                    </span>
                  )}
                </div>
              </div>

              {/* Assets Preview Row */}
              <div className="mt-4 flex gap-2 overflow-x-auto">
                {['Starting Soon', 'BRB', 'Ending', 'Overlays', 'Emotes', 'Badges'].map((asset) => (
                  <div key={asset} className="flex-shrink-0 w-24 h-16 bg-[#f9f8ff] rounded border border-[#e8b4c0]/20 flex items-center justify-center font-['Inter'] text-[10px] text-[#555577]">
                    {asset}
                  </div>
                ))}
              </div>

              {/* Copy Preview */}
              <div className="mt-3 bg-[#f9f8ff] rounded-lg p-3">
                <p className="font-['Inter'] text-xs text-[#555577] italic">
                  "{pack.name} — Complete Twitch streaming package with animated screens, overlays, emotes, and badges. Perfect for cozy gaming streams."
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Batch Actions */}
        <div className="mt-6 bg-white rounded-xl shadow-sm border border-[#e8b4c0]/20 p-4 flex items-center justify-between">
          <p className="font-['Inter'] text-sm text-[#555577]">
            <strong className="text-[#1a2a6c]">{pendingCount}</strong> packs waiting for review
          </p>
          <div className="flex gap-2">
            <button className="px-6 py-2 bg-[#7c6af7] text-white rounded-lg font-['Inter'] text-sm font-semibold hover:bg-[#6b5ae0] transition-colors">
              Approve All
            </button>
            <button className="px-6 py-2 border border-[#e8b4c0]/30 text-[#555577] rounded-lg font-['Inter'] text-sm hover:bg-[#f9f8ff] transition-colors">
              Publish Approved
            </button>
          </div>
        </div>

        {/* Performance Widget */}
        <div className="mt-8 bg-white rounded-xl shadow-sm border border-[#e8b4c0]/20 p-6">
          <h3 className="font-['Playfair_Display'] text-lg font-semibold text-[#1a2a6c] mb-4">Performance Snapshot</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Revenue (30d)', value: '—', sub: 'No sales yet' },
              { label: 'Store Visits', value: '—', sub: 'Pre-launch' },
              { label: 'Email Subs', value: '—', sub: 'Lead magnet ready' },
              { label: 'Pinterest Views', value: '—', sub: 'Not started' },
            ].map((metric) => (
              <div key={metric.label} className="text-center p-3 bg-[#f9f8ff] rounded-lg">
                <p className="font-['Inter'] text-xs text-[#555577] uppercase tracking-wider">{metric.label}</p>
                <p className="font-['Playfair_Display'] text-2xl font-bold text-[#1a2a6c] mt-1">{metric.value}</p>
                <p className="font-['Inter'] text-xs text-[#555577] mt-1">{metric.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
