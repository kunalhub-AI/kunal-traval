import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { TravelProvider } from './context/TravelContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { CompareBar } from './components/CompareBar';
import { CinematicLoader3D } from './components/CinematicLoader3D';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HomePage } from './pages/HomePage';
import { DestinationsPage } from './pages/DestinationsPage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { PackagesPage } from './pages/PackagesPage';
import { PlannerPage } from './pages/PlannerPage';
import { ComparePage } from './pages/ComparePage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { ContactPage } from './pages/ContactPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export function App() {
  return (
    <ErrorBoundary>
      <TravelProvider>
        <BrowserRouter>
          <ScrollToTop />
          <CinematicLoader3D />
          <div className="flex min-h-screen flex-col bg-[#090a0d] text-slate-100">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/destinations" element={<DestinationsPage />} />
                <Route path="/destinations/:id" element={<DestinationDetailPage />} />
                <Route path="/packages" element={<PackagesPage />} />
                <Route path="/planner" element={<PlannerPage />} />
                <Route path="/compare" element={<ComparePage />} />
                <Route path="/admin" element={<AdminDashboardPage />} />
                <Route path="/contact" element={<ContactPage />} />
              </Routes>
            </main>
            <Footer />
            <CompareBar />
            <BookingModal />
          </div>
        </BrowserRouter>
      </TravelProvider>
    </ErrorBoundary>
  );
}

export default App;
