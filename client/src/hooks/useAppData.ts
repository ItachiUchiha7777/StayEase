import { useState, useEffect } from 'react';
import { PG, Payment, UserType } from '../types';

const API = 'http://localhost:5000';

export function useAppData() {
  const [pgs, setPgs] = useState<PG[]>([]);
  const [user, setUser] = useState<UserType | null>(null);
  const [userStay, setUserStay] = useState<PG | null>(null);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPgs();
    fetchCurrentUser();
  }, []);

  const fetchCurrentUser = async () => {
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
      const res = await fetch(`${API}/api/auth/me`, {
        credentials: 'include',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const data = await res.json();
      setUser(data);
      fetchUserStay(token);
      fetchPayments(token);
    } catch (err) {
      console.error('Failed to fetch user', err);
    }
  };

  const fetchPgs = async () => {
    try {
      const res = await fetch(`${API}/api/pgs`);
      const data = await res.json();
      setPgs(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to fetch PGs', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserStay = async (token?: string) => {
    const t = token || localStorage.getItem('token');
    if (!t) return;
    try {
      const res = await fetch(`${API}/api/user/current-stay`, {
        credentials: 'include',
        headers: { Authorization: `Bearer ${t}` },
      });
      if (!res.ok) { setUserStay(null); return; }
      const data = await res.json();
      // Only set if it's a real PG object
      setUserStay(data?._id ? data : null);
    } catch (err) {
      console.error('Failed to fetch current stay', err);
    }
  };

  const fetchPayments = async (token?: string) => {
    const t = token || localStorage.getItem('token');
    if (!t) return;
    try {
      const res = await fetch(`${API}/api/user/payments`, {
        credentials: 'include',
        headers: { Authorization: `Bearer ${t}` },
      });
      if (!res.ok) { setPayments([]); return; }
      const data = await res.json();
      setPayments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to fetch payments', err);
    }
  };

  const handleBook = async (pgId: string) => {
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`${API}/api/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        credentials: 'include',
        body: JSON.stringify({ pgId }),
      });
      if (res.ok) alert('Booking request sent successfully!');
    } catch {
      alert('Failed to book. Please try again.');
    }
  };

  const handlePayment = async (pgId: string, amount: number, month: string): Promise<boolean> => {
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`${API}/api/payments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        credentials: 'include',
        body: JSON.stringify({ pgId, amount, month }),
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

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setUserStay(null);
    setPayments([]);
  };

  return {
    pgs, user, setUser, userStay, payments,
    loading, fetchPgs, fetchCurrentUser,
    handleBook, handlePayment, logout,
  };
}