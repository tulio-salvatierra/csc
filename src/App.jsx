import Lenis from "lenis";
import React, { useEffect } from "react";
import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import IndexPage from "./pages/IndexPage";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import PolicyPage from "./pages/PolicyPage";
import About from "./pages/AboutPage";
import ArticlePage from "./pages/ArticlePage";
import NotFound from "./pages/notFound";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import { pushPageView } from "./utils/gtm";
import { captureAttribution } from "./utils/attribution";

function App() {
  const location = useLocation();

  // Push page_view to GTM dataLayer on SPA route change
  useEffect(() => {
    pushPageView(location.pathname, document.title);
  }, [location.pathname]);

  // Remember where the visitor came from (UTM / referrer) for the lead form
  useEffect(() => {
    captureAttribution();
  }, []);

  useEffect(() => {
    const lenis = new Lenis();
    // Make Lenis accessible globally for ScrollToTop component
    window.lenis = lenis;
    
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      // Cleanup
      if (window.lenis) {
        window.lenis.destroy();
        delete window.lenis;
      }
    };
  }, []);
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<IndexPage />} errorElement={NotFound} />
        <Route path="/services" element={<ServicesPage />} errorElement={NotFound}/>
        <Route path="/services/:serviceSlug" element={<ServiceDetailPage />} errorElement={NotFound}/>
        <Route path="/policies" element={<PolicyPage />} errorElement={NotFound}/>
        <Route path="/about" element={<About />} errorElement={NotFound}/>
        <Route path="/blog/:articleSlug" element={<ArticlePage />} errorElement={NotFound}/>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
