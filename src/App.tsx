/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Transaction from './pages/Transaction';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import Admin from './pages/Admin';
import ProductDetail from './pages/ProductDetail';
import { StoreProvider, useStore } from './context/StoreContext';
import LoadingScreen from './components/LoadingScreen';

import PageTransition from './components/PageTransition';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col bg-black">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
}

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user } = useStore();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}

function AppContent() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <LoadingScreen />;

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
        <Route path="/register" element={<PageTransition><Register /></PageTransition>} />
        
        {/* Protected Routes */}
        <Route path="/" element={<RequireAuth><Layout><Home /></Layout></RequireAuth>} />
        <Route path="/produk" element={<RequireAuth><Layout><Products /></Layout></RequireAuth>} />
        <Route path="/produk/:id" element={<RequireAuth><Layout><ProductDetail /></Layout></RequireAuth>} />
        <Route path="/checkout" element={<RequireAuth><Layout><Checkout /></Layout></RequireAuth>} />
        <Route path="/transaksi" element={<RequireAuth><Layout><Transaction /></Layout></RequireAuth>} />
        <Route path="/admin" element={<RequireAuth><Layout><Admin /></Layout></RequireAuth>} />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}

