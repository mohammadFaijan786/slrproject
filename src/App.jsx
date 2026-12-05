import { useEffect } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import SiteHeader from "./components/SiteHeader.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import Home from "./pages/Home.jsx";
import { HomeExtras, AboutPage, ProductPage, ManufacturingPage, WhyPage, BlogPage, TeamPage, ContactPage } from "./pages/SitePages.jsx";

function PagePosition() {
  const location = useLocation();
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id) {
      const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }));
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname, location.hash]);
  return null;
}
function HomeRoute() { return <><Home/><HomeExtras/></>; }

export default function App() {
  return <>
    <PagePosition />
    <SiteHeader />
    <Routes>
      <Route path="/" element={<HomeRoute/>}/>
      <Route path="/about-us" element={<AboutPage/>}/>
      <Route path="/products" element={<ProductPage/>}/>
      <Route path="/manufacturing" element={<ManufacturingPage/>}/>
      <Route path="/why-slr" element={<WhyPage/>}/>
      <Route path="/blog" element={<BlogPage/>}/>
      <Route path="/our-team" element={<TeamPage/>}/>
      <Route path="/contact-us" element={<ContactPage/>}/>
      <Route path="*" element={<Navigate to="/" replace/>}/>
    </Routes>
    <SiteFooter />
  </>;
}
