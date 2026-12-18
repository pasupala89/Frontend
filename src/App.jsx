import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import AboutPage from "./pages/AboutPage.jsx";
import BackupPage from "./pages/BackupPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import NetworkPage from "./pages/NetworkPage.jsx";
import OverviewPage from "./pages/OverviewPage.jsx";
import SecurityPage from "./pages/SecurityPage.jsx";
import ServicesPage from "./pages/ServicesPage.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import SideNavigation from "./components/SideNavigation.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <SideNavigation />
      <main data-testid="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/overview" element={<OverviewPage />} />
          <Route path="/network" element={<NetworkPage />} />
          <Route path="/security" element={<SecurityPage />} />
          <Route path="/backup" element={<BackupPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
