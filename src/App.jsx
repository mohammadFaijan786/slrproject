import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import SiteHeader from "./components/SiteHeader.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import Home from "./pages/Home.jsx";
import articles from "./data/articles.json";
import { HomeExtras, AboutPage, ProductPage, ManufacturingPage, WhyPage, BlogPage, TeamPage, ContactPage, PartnerPage, RegulatoryPage, ClientsPage, BlogArticlePage, TeamProfilePage, FactoryVideoPage, ExhibitionPage, NotFoundPage } from "./pages/SitePages.jsx";

function PagePosition() {
  const location = useLocation();
  useEffect(() => {
    const pageTitles = {
      "/products": "KiranVolt Bifacial N-TOPCon G12R Solar Modules | SLR Solar",
      "/partner-with-us": "Partner With SLR Solar | EPC, OEM and Distribution Enquiries",
      "/regulatory-updates": "Regulatory Updates | SLR Solar",
      "/our-clients": "Our Clients | SLR Solar",
      "/factory-video": "SLR Solar Factory & Manufacturing Process",
      "/future-exhibition": "REI Expo 2026 | SLR Solar"
    };
    const parts = location.pathname.split("/").filter(Boolean);
    const article = parts[0] === "blog" && Object.hasOwn(articles, parts[1]) ? articles[parts[1]] : null;
    const profileTitle = parts[0] === "our-team" && parts.length === 2 ? parts[1].split("-").map(x => x.charAt(0).toUpperCase() + x.slice(1)).join(" ") : null;
    const home = location.pathname === "/";
    const about = /^\/about-us\/?$/i.test(location.pathname);
    document.title = home
      ? "Solar Panel Manufacturer in Rajasthan | ALMM List-I N-TOPCon Modules | SLR Solar"
      : about
      ? "About SLR Solar | Solar Panel Manufacturer in Kishangarh, Rajasthan"
      : article ? article.title + " | SLR Solar" : profileTitle ? profileTitle + " | SLR Solar" : pageTitles[location.pathname] || "SLR Solar — Precision Manufactured Solar Modules";
    document.querySelector('meta[name="description"]')?.setAttribute("content", home
      ? "SLR Solar manufactures ALMM List-I approved, BIS-registered bifacial N-TOPCon G12R solar modules in Kishangarh, Rajasthan, with 1,020 MW annual capacity. Request a quote."
      : about
      ? "SLR Solar Pvt. Ltd. is an ALMM List-I approved solar module manufacturer in Kishangarh, Rajasthan, with 1,020 MW annual capacity. Meet our team and learn our story."
      : "SLR Solar — next-generation solar PV modules, precision manufacturing and lasting performance.");
  }, [location.pathname]);
  useEffect(() => {
    let id = location.hash.slice(1);
    try { id = decodeURIComponent(id); } catch { /* Keep malformed fragments harmless. */ }
    if (id) {
      const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" }));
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
      <Route path="/partner-with-us" element={<PartnerPage/>}/>
      <Route path="/regulatory-updates" element={<RegulatoryPage/>}/>
      <Route path="/our-clients" element={<ClientsPage/>}/>
      <Route path="/blog/:slug" element={<BlogArticlePage/>}/>
      <Route path="/our-team/:slug" element={<TeamProfilePage/>}/>
      <Route path="/factory-video" element={<FactoryVideoPage/>}/>
      <Route path="/future-exhibition" element={<ExhibitionPage/>}/>
      <Route path="*" element={<NotFoundPage/>}/>
    </Routes>
    <SiteFooter />
  </>;
}
