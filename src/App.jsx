import { useLayoutEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./Layout/Header";
import Footer from "./Layout/Footer";
import HomePage from "./pages/HomePage";
import AboutUsPage from "./pages/AboutUsPage";
import ContactUsPage from "./pages/ContactUsPage";
import ServicePage from "./pages/ServicePage";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const prevPathnameRef = useRef(pathname);

  useLayoutEffect(() => {
    const pathChanged = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    // Always reset scroll before GSAP ScrollTriggers mount on a new route so
    // pinned sections (e.g. CTASection) never initialize pinned at stale offsets.
    if (pathChanged || !hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
      <Routes>
        <Route path="/about" element={<AboutUsPage />} />
      </Routes>
      <Routes>
        <Route path="/contact" element={<ContactUsPage />} />
      </Routes>
      <Routes>
        <Route path="/services" element={<ServicePage />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;