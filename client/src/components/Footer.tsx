import { Home } from 'lucide-react';

export default function Footer() {
  return (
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
  );
}
