import { motion } from 'motion/react';
import { ChevronRight, MapPin, Wifi } from 'lucide-react';
import { PG } from '../types';
import { AMENITIES_OPTIONS } from '../constants';

interface DetailsPageProps {
  pg: PG;
  onBack: () => void;
  onBook: () => void;
}

export default function DetailsPage({ pg, onBack, onBook }: DetailsPageProps) {
  return (
    <motion.div
      key="details"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="max-w-5xl mx-auto space-y-8"
    >
      <button onClick={onBack} className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 transition-colors">
        <ChevronRight size={20} className="rotate-180" /> Back to browse
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="aspect-video rounded-3xl overflow-hidden bg-zinc-100">
            <img
              src={pg.images[0] || `https://picsum.photos/seed/${pg.id}/1200/800`}
              alt={pg.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-zinc-100 rounded-full text-xs font-bold uppercase tracking-wider">{pg.type}</span>
              <span className="text-zinc-400">•</span>
              <div className="flex items-center gap-1 text-zinc-500">
                <MapPin size={16} />
                <span>{pg.location}</span>
              </div>
            </div>
            <h1 className="text-4xl font-serif font-light">{pg.title}</h1>
            <p className="text-zinc-600 leading-relaxed text-lg">{pg.description}</p>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Amenities</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {pg.amenities.map(a => {
                const Icon = AMENITIES_OPTIONS.find(opt => opt.name === a)?.icon || Wifi;
                return (
                  <div key={a} className="flex items-center gap-3 p-4 rounded-2xl border border-zinc-100 bg-white">
                    <Icon className="text-zinc-400" size={20} />
                    <span className="text-sm font-medium">{a}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-8 rounded-3xl sticky top-32 space-y-8">
            <div className="space-y-1">
              <div className="text-3xl font-bold">₹{pg.rent.toLocaleString()}</div>
              <div className="text-sm text-zinc-500">Monthly Rent</div>
            </div>

            <div className="space-y-4 border-t border-zinc-100 pt-6">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Security Deposit</span>
                <span className="font-semibold">₹{pg.security.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Advance Payment</span>
                <span className="font-semibold">₹{pg.advance.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm pt-2 border-t border-zinc-50 font-bold text-lg">
                <span>Total to Pay</span>
                <span>₹{(pg.rent + pg.security + pg.advance).toLocaleString()}</span>
              </div>
            </div>

            <button onClick={onBook} className="w-full btn-primary">Book Now</button>
            <p className="text-center text-xs text-zinc-400">No payment required until visit</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
