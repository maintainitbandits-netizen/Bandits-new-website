import React, { useEffect, lazy, Suspense } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import StickyCallButton from './components/StickyCallButton';
// PERF (speed round 4): ExitIntent renders null until triggered (exit intent
// on desktop, 45s timer on mobile), so it is code-split out of the main
// bundle — its chunk loads after first paint and the modal still appears
// on schedule (the timer starts when the chunk mounts, ~instantly after
// the main bundle). Prerendered HTML is unaffected: it renders null.
const ExitIntent = lazy(() => import('./components/ExitIntent'));
// CHAT WIDGET: same treatment as ExitIntent — the bubble + panel live in
// their own chunk, loaded after first paint, so they cannot hurt LCP.
// The widget renders only its bubble until opened; the panel mounts on
// open. It never claims a human is online, and it keeps working in
// guided mode when the AI backend (/api/chat) is unavailable.
const ChatWidget = lazy(() => import('./components/ChatWidget'));
import PromoBanner from './components/PromoBanner';
import Home from './pages/Home';
// PERF (speed round): every route except Home is code-split with React.lazy,
// so the homepage's first load only downloads Home + shared chrome instead of
// all 18 pages and their data files (serviceCity.js, blog.js, gallery.js).
// Home stays in the main bundle — it is the LCP page and must paint without
// waiting on a chunk fetch. The prerender script loads chunks from the local
// build server in jsdom, so prerendered routes still render with H1 (verified
// by the 282/282 build check).
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const ServiceCityDetail = lazy(() => import('./pages/ServiceCityDetail'));
const ServiceAreas = lazy(() => import('./pages/ServiceAreas'));
const ServiceAreaDetail = lazy(() => import('./pages/ServiceAreaDetail'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Pricing = lazy(() => import('./pages/Pricing'));
const FAQ = lazy(() => import('./pages/FAQ'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Reviews = lazy(() => import('./pages/Reviews'));
const Bundles = lazy(() => import('./pages/Bundles'));
const BundleDetail = lazy(() => import('./pages/BundleDetail'));
const MakeReadyHub = lazy(() => import('./pages/MakeReadyHub'));
import { Toaster } from './components/ui/toaster';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  return null;
}

function App() {
  return (
    <HelmetProvider>
      <div className="App">
        <BrowserRouter>
          <ScrollToTop />
          <PromoBanner />
          <Navbar />
          <Suspense fallback={null}>
          <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/make-ready-turnovers" element={<MakeReadyHub />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/services/:slug/:city" element={<ServiceCityDetail />} />
            <Route path="/service-areas" element={<ServiceAreas />} />
            <Route path="/service-areas/:slug" element={<ServiceAreaDetail />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/bundles" element={<Bundles />} />
            <Route path="/bundles/:slug" element={<BundleDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </main>
          {/*
            PERF (speed round 6): the Footer lives INSIDE this Suspense
            boundary on purpose. Every route except Home is code-split, so
            on first load the route chunk arrives after the main bundle; with
            the Footer outside the boundary it rendered immediately at the
            top of an empty page, then teleported ~a full page down when the
            route content arrived — 0.90 of the 0.924 desktop CLS on
            /services/exterior-painting (PageSpeed, Nov 29). Inside the
            boundary the Footer appears in the same commit as the route
            content, so it never occupies a wrong position. Home is in the
            main bundle, so its first paint is unchanged.
          */}
          <Footer />
          </Suspense>
          <StickyCallButton />
          <Suspense fallback={null}>
            <ExitIntent />
            <ChatWidget />
          </Suspense>
          <Toaster />
        </BrowserRouter>
        <Analytics />
      </div>
    </HelmetProvider>
  );
}

export default App;
