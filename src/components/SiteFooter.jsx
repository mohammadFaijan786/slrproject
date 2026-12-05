import { Link } from "react-router-dom";
import { ArrowUpRight, SunMedium } from "lucide-react";
export default function SiteFooter() {
  const links = [
    ["About Us","/about-us"],["Products","/products"],["Manufacturing","/manufacturing"],
    ["Why SLR","/why-slr"],["Our Team","/our-team"],["Blog","/blog"],["Contact Us","/contact-us"]
  ];
  return <footer className="neo-footer">
    <div className="neo-container">
      <div className="neo-footer__top">
        <div><div className="neo-footer__brand"><SunMedium size={26}/> <b>SLR SOLAR</b></div><h2>ENGINEERED<br/><span>TO LAST.</span></h2><p>Sustainability · Longevity · Reliability</p></div>
        <div className="neo-footer__links">
          <div><span className="neo-label">EXPLORE</span>{links.map(([label,to])=><Link key={to} to={to}>{label}</Link>)}</div>
          <div><span className="neo-label">CONNECT</span><a href="mailto:info@slrsolar.in">info@slrsolar.in</a><a href="tel:+919216047609">+91 9216047609</a><Link to="/contact-us">Partner with us <ArrowUpRight size={14}/></Link></div>
        </div>
      </div>
      <div className="neo-footer__address"><span className="neo-label">REGISTERED & CORPORATE OFFICE</span><p>Khasra No. 653/156, 157, 655/156, 790/654, 792/656, 793/656, 794/657, 795/657, 796/658, 797/658, NH-8, Jaipur Highway, Kishangarh, Bargaon, Ajmer, Rajasthan - 305816</p></div>
      <div className="neo-footer__bottom"><span>© SLR Solar Pvt. Ltd. All rights reserved.</span><span>CIN: U27900RJ2025PTC104276</span><Link to="/#home">BACK TO TOP ↑</Link></div>
    </div>
  </footer>;
}
