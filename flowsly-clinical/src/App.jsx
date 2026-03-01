import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

// Lazy loading below-the-fold components to reduce initial bundle size and speed up first paint
const Features = lazy(() => import('./components/Features'));
const Philosophy = lazy(() => import('./components/Philosophy'));
const Protocol = lazy(() => import('./components/Protocol'));
const Pricing = lazy(() => import('./components/Pricing'));
const Quote = lazy(() => import('./components/Quote'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const Policy = lazy(() => import('./components/Policy'));

// ScrollToTop strictly for route changes
function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

function Home() {
    return (
        <>
            <Hero />
            <Suspense fallback={<div className="h-screen flex items-center justify-center text-[#00D4FF] font-mono text-[11px] tracking-widest opacity-50"><div className="w-1.5 h-1.5 bg-[#00D4FF] rounded-full animate-pulse mr-2" /> DATA_STREAMS_INITIALIZING...</div>}>
                <Features />
                <Philosophy />
                <Protocol />
                <Pricing />
                <Quote />
                <Contact />
            </Suspense>
        </>
    );
}

function App() {
    return (
        <Router>
            <ScrollToTop />
            <main className="bg-[#040910] min-h-screen text-[#E8E8ED] relative font-sans selection:bg-[#00D4FF]/30 selection:text-white pb-0">
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />

                    {/* Active Policy Routes */}
                    <Route path="/privacy" element={<Suspense fallback={<div className="pt-32 pb-20 min-h-[50vh] text-center text-[#00D4FF] font-mono text-sm opacity-50">FETCHING_POLICY...</div>}><Policy id="V0doWldWTmFNWGxDYzJKUVFXYzlQUT09" fallbackUrl="https://policies.termageddon.com/api/policy/V0doWldWTmFNWGxDYzJKUVFXYzlQUT09" /></Suspense>} />
                    <Route path="/terms" element={<Suspense fallback={<div className="pt-32 pb-20 min-h-[50vh] text-center text-[#00D4FF] font-mono text-sm opacity-50">FETCHING_POLICY...</div>}><Policy id="VFZSS09FZFJSa3REUkRJeVNtYzlQUT09" fallbackUrl="https://policies.termageddon.com/api/policy/VFZSS09FZFJSa3REUkRJeVNtYzlQUT09" /></Suspense>} />
                    <Route path="/eula" element={<Suspense fallback={<div className="pt-32 pb-20 min-h-[50vh] text-center text-[#00D4FF] font-mono text-sm opacity-50">FETCHING_POLICY...</div>}><Policy id="YW1KTWFsQkZUMjFOZEZWU1QyYzlQUT09" fallbackUrl="https://policies.termageddon.com/api/policy/YW1KTWFsQkZUMjFOZEZWU1QyYzlQUT09" /></Suspense>} />
                    <Route path="/disclaimer" element={<Suspense fallback={<div className="pt-32 pb-20 min-h-[50vh] text-center text-[#00D4FF] font-mono text-sm opacity-50">FETCHING_POLICY...</div>}><Policy id="TWpoRGVrdGtVR3BFUWxKdmVFRTlQUT09" fallbackUrl="https://policies.termageddon.com/api/policy/TWpoRGVrdGtVR3BFUWxKdmVFRTlQUT09" /></Suspense>} />

                    {/* Legacy/External Redirects */}
                    <Route path="/resources/privacy" element={<Navigate to="/privacy" replace />} />
                    <Route path="/resources/terms" element={<Navigate to="/terms" replace />} />
                    <Route path="/resources/eula" element={<Navigate to="/eula" replace />} />
                    <Route path="/resources/disclaimer" element={<Navigate to="/disclaimer" replace />} />
                </Routes>
                <Suspense fallback={<div className="h-32 bg-[#020408]" />}>
                    <Footer />
                </Suspense>
            </main>
        </Router>
    );
}
export default App;
