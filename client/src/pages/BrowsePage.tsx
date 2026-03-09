import { useState } from 'react';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';
import { PG, ViewType } from '../types';
import PGCard from '../components/PGCard';

interface BrowsePageProps {
  pgs: PG[];
  loading: boolean;
  setSelectedPg: (pg: PG) => void;
  setView: (v: ViewType) => void;
}

export default function BrowsePage({ pgs, loading, setSelectedPg, setView }: BrowsePageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPgs = pgs.filter(pg =>
    pg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pg.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div
      key="browse"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-12"
    >
      {/* Hero Section */}
      <section className="text-center space-y-6 py-12">
        <h1 className="text-5xl md:text-7xl font-serif font-light tracking-tight">
          Find your perfect <br />
          <span className="italic">home away from home</span>
        </h1>
        <div className="max-w-2xl mx-auto relative">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
          <input
            type="text"
            placeholder="Search by city, area or PG name..."
            className="w-full pl-14 pr-6 py-5 rounded-full border border-zinc-200 bg-white shadow-xl shadow-zinc-200/20 focus:outline-none focus:ring-2 focus:ring-zinc-900/5 transition-all text-lg"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </section>

      {/* PG Grid */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold">Featured Accommodations</h2>
          <div className="flex gap-2">
            {['All', 'Boys', 'Girls', 'Unisex'].map(t => (
              <button key={t} className="px-4 py-1.5 rounded-full border border-zinc-200 text-sm hover:bg-zinc-50 transition-colors">
                {t}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-[400px] bg-zinc-100 rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : filteredPgs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPgs.map((pg) => (
              <PGCard
                key={pg.id}
                pg={pg}
                onClick={() => {
                  setSelectedPg(pg);
                  setView('details');
                }}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-zinc-500">
            <p className="text-xl">No PGs found matching your search.</p>
          </div>
        )}
      </section>
    </motion.div>
  );
}
