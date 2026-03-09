import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Home, User, CreditCard, History, Settings, LogOut,
  Bell, MapPin, X, CheckCircle2,
} from 'lucide-react';
import { PG, Payment, UserType } from '../types';

interface ProfilePageProps {
  user: UserType | null;
  userStay: PG | null;
  payments: Payment[];
  onPayRent: (pgId: string, amount: number, month: string) => Promise<boolean>;
  onLogout: () => void;
}

export default function ProfilePage({ user, userStay, payments, onPayRent, onLogout }: ProfilePageProps) {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showIssueModal, setShowIssueModal] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [issueSubmitted, setIssueSubmitted] = useState(false);
  console.log('ProfilePage render', { user, userStay, payments });
  const handlePaymentSubmit = async () => {
    if (!userStay) return;
    setIsPaying(true);
    const success = await onPayRent(userStay._id, userStay.rent, 'March 2026');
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
    <motion.div
      key="profile"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-12"
    >
      {/* Sidebar */}
      <div className="lg:col-span-1 space-y-8">
        <div className="text-center space-y-4">
          <div className="w-32 h-32 rounded-full bg-zinc-100 mx-auto flex items-center justify-center text-zinc-400 border-4 border-white shadow-xl overflow-hidden">
            {user?.avatar
              ? <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              : <User size={64} />
            }
          </div>
          <div>
            <h2 className="text-2xl font-bold">{user?.name ?? 'Guest User'}</h2>
            <p className="text-zinc-500 text-sm">{user?.email ?? ''}</p>
          </div>
        </div>

        <div className="space-y-2">
          {[
            { icon: Home, label: 'My Current Stay', active: true },
            { icon: CreditCard, label: 'Payments & Billing' },
            { icon: History, label: 'Booking History' },
            { icon: Settings, label: 'Settings' },
            { icon: LogOut, label: 'Logout', danger: true, onClick: onLogout },
          ].map((item, i) => (
            <button
              key={i}
              onClick={item.onClick}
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
        {/* Current Stay */}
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
                    src={userStay.images?.[0] || `https://picsum.photos/seed/${userStay._id}/800/600`}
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
                      <div className="text-xl font-bold">₹{userStay?.rent?.toLocaleString() ?? '—'}</div>
                    </div>
                    <div>
                      <div className="text-xs text-zinc-400 uppercase font-bold tracking-widest mb-1">NEXT DUE DATE</div>
                      <div className="text-xl font-bold text-emerald-600">April 1, 2026</div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <button onClick={() => setShowPaymentModal(true)} className="flex-1 btn-primary flex items-center justify-center gap-2">
                      <CreditCard size={18} /> Pay Rent
                    </button>
                    <button onClick={() => setShowIssueModal(true)} className="btn-secondary flex items-center justify-center gap-2">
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

        {/* Payment History */}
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
                  <tr key={p._id ?? p.id} className="text-sm hover:bg-zinc-50/50 transition-colors">
                    <td className="px-8 py-6 font-semibold">{p.month}</td>
                    <td className="px-8 py-6 text-zinc-500">{new Date(p.created_at).toLocaleDateString()}</td>
                    <td className="px-8 py-6 font-bold">₹{p.amount.toLocaleString()}</td>
                    <td className="px-8 py-6">
                      <span className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-bold uppercase">{p.status}</span>
                    </td>
                    <td className="px-8 py-6">
                      <button
                        onClick={() => { setSelectedPayment(p); setShowInvoiceModal(true); }}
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
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => !isPaying && setShowPaymentModal(false)}
              className="absolute inset-0 bg-zinc-900/40 backdrop-blur-sm"
            />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden"
            >
              <div className="p-8 space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold">Pay Rent</h3>
                  {!isPaying && <button onClick={() => setShowPaymentModal(false)} className="text-zinc-400 hover:text-zinc-900"><X size={24} /></button>}
                </div>
                {paymentSuccess ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 size={48} />
                    </div>
                    <h4 className="text-xl font-bold">Payment Successful</h4>
                    <p className="text-zinc-500">Your rent for March 2026 has been paid.</p>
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
                        <span className="font-bold">₹{userStay?.rent?.toLocaleString() ?? '—'}</span>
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
                    <button onClick={handlePaymentSubmit} disabled={isPaying} className="w-full btn-primary h-14 flex items-center justify-center gap-2">
                      {isPaying ? <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : <>Confirm Payment • ₹{userStay?.rent?.toLocaleString() ?? '—'}</>}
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
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowIssueModal(false)} className="absolute inset-0 bg-zinc-900/40 backdrop-blur-sm"
            />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden"
            >
              <div className="p-8 space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold">Raise an Issue</h3>
                  <button onClick={() => setShowIssueModal(false)} className="text-zinc-400 hover:text-zinc-900"><X size={24} /></button>
                </div>
                {issueSubmitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 size={48} />
                    </div>
                    <h4 className="text-xl font-bold">Issue Submitted</h4>
                    <p className="text-zinc-500">Our team will contact you shortly.</p>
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
                      <textarea required rows={4} placeholder="Describe your issue in detail..."
                        className="w-full p-4 rounded-2xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900/5"
                      />
                    </div>
                    <button type="submit" className="w-full btn-primary h-14">Submit Issue</button>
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
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowInvoiceModal(false)} className="absolute inset-0 bg-zinc-900/40 backdrop-blur-sm"
            />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[40px] shadow-2xl overflow-hidden"
            >
              <div className="p-10 space-y-10">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-zinc-900 rounded flex items-center justify-center text-white"><Home size={12} /></div>
                      <span className="font-bold">StayEase</span>
                    </div>
                    <h3 className="text-3xl font-serif">Invoice</h3>
                  </div>
                  <button onClick={() => setShowInvoiceModal(false)} className="text-zinc-400 hover:text-zinc-900"><X size={24} /></button>
                </div>
                <div className="grid grid-cols-2 gap-8 text-sm">
                  <div className="space-y-1">
                    <div className="text-zinc-400 uppercase font-bold tracking-widest text-[10px]">INVOICE TO</div>
                    <div className="font-bold">{user?.name ?? 'Guest User'}</div>
                    <div className="text-zinc-500">{user?.email ?? ''}</div>
                  </div>
                  <div className="space-y-1 text-right">
                    <div className="text-zinc-400 uppercase font-bold tracking-widest text-[10px]">PAYMENT DATE</div>
                    <div className="font-bold">{new Date(selectedPayment.created_at).toLocaleDateString()}</div>
                    <div className="text-zinc-500">ID: #INV-{selectedPayment._id ?? selectedPayment.id}</div>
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
    </motion.div>
  );
}