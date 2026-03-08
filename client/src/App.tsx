import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  MapPin, 
  Home, 
  Plus, 
  User, 
  Wifi, 
  Coffee, 
  Wind, 
  ShieldCheck, 
  ChevronRight,
  X,
  Camera,
  Heart,
  CreditCard,
  History,
  CheckCircle2,
  Calendar,
  LogOut,
  Settings,
  Bell
} from 'lucide-react';
import { PG, Payment } from './types';

const AMENITIES_OPTIONS = [
  { name: 'WiFi', icon: Wifi },
  { name: 'Food', icon: Coffee },
  { name: 'AC', icon: Wind },
  { name: 'Security', icon: ShieldCheck },
];

export default function App() {
  const [view, setView] = useState<'browse' | 'list' | 'details' | 'profile'>('browse');
  const [pgs, setPgs] = useState<PG[]>([]);
  const [selectedPg, setSelectedPg] = useState<PG | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [userStay, setUserStay] = useState<PG | null>(null);
  const [payments, setPayments] = useState<Payment[]>([]);

  useEffect(() => {
    fetchPgs();
    fetchUserStay();
    fetchPayments();
  }, []);

  const fetchPgs = async () => {
    try {
      const res = await fetch('/api/pgs');
      const data = await res.json();
      setPgs(data);
    } catch (err) {
      console.error('Failed to fetch PGs', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserStay = async () => {
    try {
      const res = await fetch('/api/user/current-stay');
      const data = await res.json();
      setUserStay(data);
    } catch (err) {
      console.error('Failed to fetch current stay', err);
    }
  };

  const fetchPayments = async () => {
    try {
      const res = await fetch('/api/user/payments');
      const data = await res.json();
      setPayments(data);
    } catch (err) {
      console.error('Failed to fetch payments', err);
    }
  };

  const handleBook = async (pgId: number) => {
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pg_id: pgId,
          user_name: 'Guest User',
          user_email: 'guest@example.com'
        })
      });
      if (res.ok) {
        alert('Booking request sent successfully!');
      }
    } catch (err) {
      alert('Failed to book. Please try again.');
    }
  };

  const handlePayment = async (pgId: number, amount: number, month: string) => {
    try {
      const res = await fetch('/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pg_id: pgId, amount, month })
      });
      if (res.ok) {
        fetchPayments();
        return true;
      }
    } catch (err) {
      console.error('Payment failed', err);
    }
    return false;
  };

  const filteredPgs = pgs.filter(pg => 
    pg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pg.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-zinc-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('browse')}>
          <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center text-white">
            <Home size={20} />
          </div>
          <span className="text-xl font-bold tracking-tight">StayEase</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-500">
          <button onClick={() => setView('browse')} className={view === 'browse' ? 'text-zinc-900' : 'hover:text-zinc-900 transition-colors'}>Find PG</button>
          <button onClick={() => setView('list')} className={view === 'list' ? 'text-zinc-900' : 'hover:text-zinc-900 transition-colors'}>List Property</button>
          <button onClick={() => setView('profile')} className={view === 'profile' ? 'text-zinc-900' : 'hover:text-zinc-900 transition-colors'}>My Stay</button>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setView('list')}
            className="hidden sm:flex items-center gap-2 btn-secondary py-2 px-4 text-sm"
          >
            <Plus size={16} /> List PG
          </button>
          
          <div className="relative group">
            <button className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-500 hover:bg-zinc-200 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-3xl shadow-2xl border border-zinc-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 p-4 space-y-4">
              <div className="flex justify-between items-center px-2">
                <span className="font-bold">Notifications</span>
                <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest">Mark all as read</span>
              </div>
              <div className="space-y-2">
                {[
                  { title: 'Rent Reminder', desc: 'Your rent for April is due in 5 days.', time: '2h ago', icon: CreditCard, color: 'bg-emerald-50 text-emerald-600' },
                  { title: 'Issue Update', desc: 'Maintenance team scheduled for tomorrow.', time: '5h ago', icon: Bell, color: 'bg-blue-50 text-blue-600' },
                  { title: 'New PG Listed', desc: 'A new PG just opened in your area.', time: '1d ago', icon: Home, color: 'bg-purple-50 text-purple-600' }
                ].map((n, i) => (
                  <div key={i} className="flex gap-3 p-3 rounded-2xl hover:bg-zinc-50 transition-colors cursor-pointer">
                    <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center ${n.color}`}>
                      <n.icon size={18} />
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-bold">{n.title}</div>
                      <div className="text-xs text-zinc-500 line-clamp-2">{n.desc}</div>
                      <div className="text-[10px] text-zinc-400">{n.time}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full py-2 text-xs font-bold text-zinc-400 hover:text-zinc-900 transition-colors">View All Notifications</button>
            </div>
          </div>

          <div 
            onClick={() => setView('profile')}
            className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-all ${view === 'profile' ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200'}`}
          >
            <User size={20} />
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          {view === 'browse' && (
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
          )}

          {view === 'list' && (
            <motion.div
              key="list"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-3xl mx-auto"
            >
              <ListingForm onComplete={() => {
                fetchPgs();
                setView('browse');
              }} />
            </motion.div>
          )}

          {view === 'details' && selectedPg && (
            <motion.div
              key="details"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-5xl mx-auto"
            >
              <PGDetails pg={selectedPg} onBack={() => setView('browse')} onBook={() => handleBook(selectedPg.id)} />
            </motion.div>
          )}

          {view === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-6xl mx-auto"
            >
              <ProfilePage 
                userStay={userStay} 
                payments={payments} 
                onPayRent={handlePayment}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-zinc-100 mt-20 py-12 px-6 bg-zinc-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center text-white">
                <Home size={16} />
              </div>
              <span className="text-lg font-bold">StayEase</span>
            </div>
            <p className="text-sm text-zinc-500">Premium PG accommodations for modern living. Find your next home with ease.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li>About Us</li>
              <li>Careers</li>
              <li>Press</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li>Help Center</li>
              <li>Safety</li>
              <li>Cancellation</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
              <li>Cookie Policy</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ProfilePage({ userStay, payments, onPayRent }: { 
  userStay: PG | null, 
  payments: Payment[],
  onPayRent: (pgId: number, amount: number, month: string) => Promise<boolean>
}) {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [issueSubmitted, setIssueSubmitted] = useState(false);

  const handlePaymentSubmit = async () => {
    if (!userStay) return;
    setIsPaying(true);
    const success = await onPayRent(userStay.id, userStay.rent, 'March 2026');
    setIsPaying(false);
    if (success) {
      setPaymentSuccess(true);
      setTimeout(() => {
        setPaymentSuccess(false);
        setShowPaymentModal(false);
      }, 2000);
    }
  };

  const handleIssueSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIssueSubmitted(true);
    setTimeout(() => {
      setIssueSubmitted(false);
      setShowIssueModal(false);
    }, 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
      {/* Sidebar */}
      <div className="lg:col-span-1 space-y-8">
        <div className="text-center space-y-4">
          <div className="w-32 h-32 rounded-full bg-zinc-100 mx-auto flex items-center justify-center text-zinc-400 border-4 border-white shadow-xl">
            <User size={64} />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Guest User</h2>
            <p className="text-zinc-500 text-sm">guest@example.com</p>
          </div>
        </div>

        <div className="space-y-2">
          {[
            { icon: Home, label: 'My Current Stay', active: true },
            { icon: CreditCard, label: 'Payments & Billing' },
            { icon: History, label: 'Booking History' },
            { icon: Settings, label: 'Settings' },
            { icon: LogOut, label: 'Logout', danger: true }
          ].map((item, i) => (
            <button 
              key={i}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
                item.active 
                  ? 'bg-zinc-900 text-white shadow-lg shadow-zinc-900/20' 
                  : item.danger 
                    ? 'text-red-500 hover:bg-red-50' 
                    : 'text-zinc-500 hover:bg-zinc-50'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:col-span-3 space-y-12">
        {/* Current Stay Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-semibold">My Current Stay</h3>
            <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider">Active</span>
          </div>

          {userStay ? (
            <div className="bg-white rounded-3xl border border-zinc-100 overflow-hidden shadow-sm hover:shadow-md transition-all">
              <div className="grid grid-cols-1 md:grid-cols-3">
                <div className="aspect-square md:aspect-auto h-full overflow-hidden">
                  <img 
                    src={userStay.images[0] || `https://picsum.photos/seed/${userStay.id}/800/600`} 
                    alt={userStay.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="md:col-span-2 p-8 space-y-6">
                  <div className="space-y-2">
                    <h4 className="text-2xl font-bold">{userStay.title}</h4>
                    <div className="flex items-center gap-2 text-zinc-500">
                      <MapPin size={16} />
                      <span>{userStay.location}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-8 py-6 border-y border-zinc-50">
                    <div>
                      <div className="text-xs text-zinc-400 uppercase font-bold tracking-widest mb-1">MONTHLY RENT</div>
                      <div className="text-xl font-bold">₹{userStay.rent.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-xs text-zinc-400 uppercase font-bold tracking-widest mb-1">NEXT DUE DATE</div>
                      <div className="text-xl font-bold text-emerald-600">April 1, 2026</div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button 
                      onClick={() => setShowPaymentModal(true)}
                      className="flex-1 btn-primary flex items-center justify-center gap-2"
                    >
                      <CreditCard size={18} /> Pay Rent
                    </button>
                    <button 
                      onClick={() => setShowIssueModal(true)}
                      className="btn-secondary flex items-center justify-center gap-2"
                    >
                      <Bell size={18} /> Raise Issue
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center border-2 border-dashed border-zinc-100 rounded-3xl space-y-4">
              <div className="w-16 h-16 bg-zinc-50 rounded-full flex items-center justify-center mx-auto text-zinc-300">
                <Home size={32} />
              </div>
              <p className="text-zinc-500">You don't have any active stay yet.</p>
              <button className="btn-secondary text-sm">Browse PGs</button>
            </div>
          )}
        </section>

        {/* Payment History Section */}
        <section className="space-y-6">
          <h3 className="text-2xl font-semibold">Payment History</h3>
          <div className="bg-white rounded-3xl border border-zinc-100 overflow-hidden shadow-sm">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-zinc-50 text-xs font-bold uppercase tracking-widest text-zinc-400 border-b border-zinc-100">
                  <th className="px-8 py-4">Month</th>
                  <th className="px-8 py-4">Date</th>
                  <th className="px-8 py-4">Amount</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4">Invoice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {payments.length > 0 ? payments.map((p) => (
                  <tr key={p.id} className="text-sm hover:bg-zinc-50/50 transition-colors">
                    <td className="px-8 py-6 font-semibold">{p.month}</td>
                    <td className="px-8 py-6 text-zinc-500">{new Date(p.created_at).toLocaleDateString()}</td>
                    <td className="px-8 py-6 font-bold">₹{p.amount.toLocaleString()}</td>
                    <td className="px-8 py-6">
                      <span className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-bold uppercase">
                        {p.status}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <button 
                        onClick={() => {
                          setSelectedPayment(p);
                          setShowInvoiceModal(true);
                        }}
                        className="text-zinc-400 hover:text-zinc-900 transition-colors"
                      >
                        <History size={18} />
                      </button>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={5} className="px-8 py-12 text-center text-zinc-400 italic">No payment records found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPaymentModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isPaying && setShowPaymentModal(false)}
              className="absolute inset-0 bg-zinc-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden"
            >
              <div className="p-8 space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold">Pay Rent</h3>
                  {!isPaying && (
                    <button onClick={() => setShowPaymentModal(false)} className="text-zinc-400 hover:text-zinc-900">
                      <X size={24} />
                    </button>
                  )}
                </div>

                {paymentSuccess ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 size={48} />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xl font-bold">Payment Successful</h4>
                      <p className="text-zinc-500">Your rent for March 2026 has been paid.</p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="p-6 bg-zinc-50 rounded-3xl space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-zinc-500">Rent for</span>
                        <span className="font-bold">March 2026</span>
                      </div>
                      <div className="flex justify-between items-center text-xl">
                        <span className="text-zinc-500">Amount</span>
                        <span className="font-bold">₹{userStay?.rent.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="text-xs text-zinc-400 uppercase font-bold tracking-widest">PAYMENT METHOD</div>
                      <div className="p-4 rounded-2xl border-2 border-zinc-900 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-6 bg-zinc-100 rounded flex items-center justify-center text-[8px] font-bold">VISA</div>
                          <span className="font-medium">•••• 4242</span>
                        </div>
                        <div className="w-5 h-5 rounded-full bg-zinc-900 flex items-center justify-center text-white">
                          <CheckCircle2 size={12} />
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={handlePaymentSubmit}
                      disabled={isPaying}
                      className="w-full btn-primary h-14 flex items-center justify-center gap-2"
                    >
                      {isPaying ? (
                        <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>Confirm Payment • ₹{userStay?.rent.toLocaleString()}</>
                      )}
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Issue Modal */}
      <AnimatePresence>
        {showIssueModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowIssueModal(false)}
              className="absolute inset-0 bg-zinc-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden"
            >
              <div className="p-8 space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold">Raise an Issue</h3>
                  <button onClick={() => setShowIssueModal(false)} className="text-zinc-400 hover:text-zinc-900">
                    <X size={24} />
                  </button>
                </div>

                {issueSubmitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 size={48} />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xl font-bold">Issue Submitted</h4>
                      <p className="text-zinc-500">Our team will contact you shortly.</p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleIssueSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Issue Type</label>
                      <select className="w-full p-4 rounded-2xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900/5">
                        <option>Maintenance</option>
                        <option>WiFi / Internet</option>
                        <option>Food Quality</option>
                        <option>Security</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Description</label>
                      <textarea 
                        required
                        rows={4}
                        placeholder="Describe your issue in detail..."
                        className="w-full p-4 rounded-2xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900/5"
                      />
                    </div>
                    <button type="submit" className="w-full btn-primary h-14">
                      Submit Issue
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Invoice Modal */}
      <AnimatePresence>
        {showInvoiceModal && selectedPayment && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowInvoiceModal(false)}
              className="absolute inset-0 bg-zinc-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[40px] shadow-2xl overflow-hidden"
            >
              <div className="p-10 space-y-10">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-zinc-900 rounded flex items-center justify-center text-white">
                        <Home size={12} />
                      </div>
                      <span className="font-bold">StayEase</span>
                    </div>
                    <h3 className="text-3xl font-serif">Invoice</h3>
                  </div>
                  <button onClick={() => setShowInvoiceModal(false)} className="text-zinc-400 hover:text-zinc-900">
                    <X size={24} />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-8 text-sm">
                  <div className="space-y-1">
                    <div className="text-zinc-400 uppercase font-bold tracking-widest text-[10px]">INVOICE TO</div>
                    <div className="font-bold">Guest User</div>
                    <div className="text-zinc-500">guest@example.com</div>
                  </div>
                  <div className="space-y-1 text-right">
                    <div className="text-zinc-400 uppercase font-bold tracking-widest text-[10px]">PAYMENT DATE</div>
                    <div className="font-bold">{new Date(selectedPayment.created_at).toLocaleDateString()}</div>
                    <div className="text-zinc-500">ID: #INV-{selectedPayment.id}</div>
                  </div>
                </div>

                <div className="border-y border-zinc-100 py-6 space-y-4">
                  <div className="flex justify-between font-medium">
                    <span>Rent for {selectedPayment.month}</span>
                    <span>₹{selectedPayment.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-zinc-500 text-sm">
                    <span>Service Tax (0%)</span>
                    <span>₹0</span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="space-y-1">
                    <div className="text-emerald-600 font-bold text-xs uppercase tracking-widest flex items-center gap-1">
                      <CheckCircle2 size={12} /> Paid
                    </div>
                    <div className="text-zinc-400 text-xs">via Visa •••• 4242</div>
                  </div>
                  <div className="text-3xl font-bold">₹{selectedPayment.amount.toLocaleString()}</div>
                </div>

                <button className="w-full btn-secondary flex items-center justify-center gap-2">
                  <History size={18} /> Download PDF
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PGCard({ pg, onClick }: { pg: PG, onClick: () => void, key?: React.Key }) {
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

function PGDetails({ pg, onBack, onBook }: { pg: PG, onBack: () => void, onBook: () => void }) {
  return (
    <div className="space-y-8">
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

            <button onClick={onBook} className="w-full btn-primary">
              Book Now
            </button>
            <p className="text-center text-xs text-zinc-400">No payment required until visit</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ListingForm({ onComplete }: { onComplete: () => void }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    rent: '',
    advance: '',
    security: '',
    location: '',
    type: 'Boys',
    amenities: [] as string[],
    images: [] as string[]
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/pgs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          rent: Number(formData.rent),
          advance: Number(formData.advance),
          security: Number(formData.security)
        })
      });
      if (res.ok) {
        onComplete();
      }
    } catch (err) {
      alert('Failed to list PG');
    }
  };

  const toggleAmenity = (name: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(name) 
        ? prev.amenities.filter(a => a !== name)
        : [...prev.amenities, name]
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-12 pb-20">
      <div className="space-y-2">
        <h1 className="text-4xl font-serif font-light">List your PG</h1>
        <p className="text-zinc-500">Share the details of your accommodation with potential residents.</p>
      </div>

      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Property Title</label>
            <input 
              required
              type="text" 
              placeholder="e.g. Modern Luxury PG for Boys"
              className="w-full p-4 rounded-2xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900/5"
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Location</label>
            <input 
              required
              type="text" 
              placeholder="e.g. Indiranagar, Bangalore"
              className="w-full p-4 rounded-2xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900/5"
              value={formData.location}
              onChange={e => setFormData({...formData, location: e.target.value})}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Description</label>
          <textarea 
            required
            rows={4}
            placeholder="Describe the PG, rules, and nearby attractions..."
            className="w-full p-4 rounded-2xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900/5"
            value={formData.description}
            onChange={e => setFormData({...formData, description: e.target.value})}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Monthly Rent (₹)</label>
            <input 
              required
              type="number" 
              placeholder="8000"
              className="w-full p-4 rounded-2xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900/5"
              value={formData.rent}
              onChange={e => setFormData({...formData, rent: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Security Deposit (₹)</label>
            <input 
              required
              type="number" 
              placeholder="15000"
              className="w-full p-4 rounded-2xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900/5"
              value={formData.security}
              onChange={e => setFormData({...formData, security: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Advance (₹)</label>
            <input 
              required
              type="number" 
              placeholder="5000"
              className="w-full p-4 rounded-2xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900/5"
              value={formData.advance}
              onChange={e => setFormData({...formData, advance: e.target.value})}
            />
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-sm font-semibold uppercase tracking-wider text-zinc-400">PG Type</label>
          <div className="flex gap-4">
            {['Boys', 'Girls', 'Unisex'].map(t => (
              <button
                key={t}
                type="button"
                onClick={() => setFormData({...formData, type: t as any})}
                className={`flex-1 py-4 rounded-2xl border transition-all ${
                  formData.type === t 
                    ? 'border-zinc-900 bg-zinc-900 text-white' 
                    : 'border-zinc-200 bg-white text-zinc-500 hover:border-zinc-300'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Amenities</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {AMENITIES_OPTIONS.map(opt => (
              <button
                key={opt.name}
                type="button"
                onClick={() => toggleAmenity(opt.name)}
                className={`flex items-center gap-3 p-4 rounded-2xl border transition-all ${
                  formData.amenities.includes(opt.name)
                    ? 'border-zinc-900 bg-zinc-50'
                    : 'border-zinc-100 bg-white text-zinc-400'
                }`}
              >
                <opt.icon size={20} />
                <span className="text-sm font-medium">{opt.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-sm font-semibold uppercase tracking-wider text-zinc-400">Photos</label>
          <div className="border-2 border-dashed border-zinc-200 rounded-3xl p-12 text-center space-y-4 hover:border-zinc-300 transition-colors cursor-pointer">
            <div className="w-16 h-16 bg-zinc-50 rounded-full flex items-center justify-center mx-auto text-zinc-400">
              <Camera size={32} />
            </div>
            <div className="space-y-1">
              <p className="font-medium">Click to upload photos</p>
              <p className="text-sm text-zinc-400">Support JPG, PNG up to 10MB</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-4 pt-8 border-t border-zinc-100">
        <button type="submit" className="flex-1 btn-primary">
          List Property
        </button>
        <button type="button" onClick={onComplete} className="btn-secondary">
          Cancel
        </button>
      </div>
    </form>
    
  );
}
