import { motion } from 'motion/react';
import { MapPin, Heart, Wifi } from 'lucide-react';
import { PG } from '../types';
import { AMENITIES_OPTIONS } from '../constants';

interface PGCardProps {
  pg: PG;
  onClick: () => void;
}

export default function PGCard({ pg, onClick }: PGCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-zinc-100 hover:shadow-2xl hover:shadow-zinc-200/50 transition-all duration-500"
      onClick={onClick}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={pg.images[0] || `https://picsum.photos/seed/${pg.id}/800/600`}
          alt={pg.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider text-zinc-900">
            {pg.type}
          </span>
        </div>
        <button className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-zinc-400 hover:text-red-500 transition-colors">
          <Heart size={18} />
        </button>
      </div>
      <div className="p-6 space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-semibold text-zinc-900 line-clamp-1">{pg.title}</h3>
            <div className="flex items-center gap-1 text-zinc-500 text-sm mt-1">
              <MapPin size={14} />
              <span>{pg.location}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xl font-bold text-zinc-900">₹{pg.rent.toLocaleString()}</div>
            <div className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest">PER MONTH</div>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          {pg.amenities.slice(0, 3).map(a => {
            const Icon = AMENITIES_OPTIONS.find(opt => opt.name === a)?.icon || Wifi;
            return (
              <div key={a} className="w-8 h-8 rounded-lg bg-zinc-50 flex items-center justify-center text-zinc-500" title={a}>
                <Icon size={16} />
              </div>
            );
          })}
          {pg.amenities.length > 3 && (
            <div className="w-8 h-8 rounded-lg bg-zinc-50 flex items-center justify-center text-zinc-400 text-xs font-medium">
              +{pg.amenities.length - 3}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
