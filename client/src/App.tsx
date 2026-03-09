import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { PG, ViewType } from './types';
import { useAppData } from './hooks/useAppData';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import BrowsePage from './pages/BrowsePage';
import DetailsPage from './pages/DetailsPage';
import ListPage from './pages/ListPage';
import ProfilePage from './pages/ProfilePage';
import { LoginPage, RegisterPage } from './pages/AuthPages';

export default function App() {
  const [view, setView] = useState<ViewType>('browse');
  const [selectedPg, setSelectedPg] = useState<PG | null>(null);

  const {
    pgs, user, setUser, userStay, payments,
    loading, fetchPgs, fetchCurrentUser,
    handleBook, handlePayment, logout,
  } = useAppData();

  const handleLogout = () => {
    logout();
    setView('browse');
  };

  return (
    <div className="min-h-screen">
      <Navbar view={view} setView={setView} user={user} />

      <main className="max-w-7xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          {view === 'browse' && (
            <BrowsePage
              key="browse"
              pgs={pgs}
              loading={loading}
              setSelectedPg={setSelectedPg}
              setView={setView}
            />
          )}

          {view === 'details' && selectedPg && (
            <DetailsPage
              key="details"
              pg={selectedPg}
              onBack={() => setView('browse')}
              onBook={() => handleBook(selectedPg._id)}
            />
          )}

          {view === 'list' && (
            <ListPage
              key="list"
              onComplete={() => { fetchPgs(); setView('browse'); }}
            />
          )}

          {view === 'profile' && (
            <ProfilePage
              key="profile"
              user={user}
              userStay={userStay}
              payments={payments}
              onPayRent={handlePayment}
              onLogout={handleLogout}
            />
          )}

          {view === 'login' && (
            <LoginPage
              key="login"
              onSuccess={(u) => {
                localStorage.setItem('token', u.token);
                setUser(u);
                fetchCurrentUser();
                setView('profile');
              }}
              onSwitch={() => setView('register')}
            />
          )}

          {view === 'register' && (
            <RegisterPage
              key="register"
              onSuccess={(u) => {
                localStorage.setItem('token', u.token);
                setUser(u);
                fetchCurrentUser();
                setView('profile');
              }}
              onSwitch={() => setView('login')}
            />
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}