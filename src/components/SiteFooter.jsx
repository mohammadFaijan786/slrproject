import { Link } from "react-router-dom";
import { ArrowUpRight, SunMedium } from "lucide-react";
export default function SiteFooter() {
  const links = [
    ["About Us","/about-us"],["Products","/products"],["Manufacturing","/manufacturing"],
    ["Why SLR","/why-slr"],["Our Team","/our-team"],["Blog","/blog"],["Our Clients","/our-clients"],["REI Expo 2026","/future-exhibition"],["Regulatory Updates","/regulatory-updates"],["Contact Us","/contact-us"]
  ];
  return <footer className="neo-footer">
    <div className="neo-container">
      <div className="neo-footer__top">
        <div><div className="neo-footer__brand"><SunMedium size={26}/> <b>SLR SOLAR</b></div><h2>Engineered<br/><span>To Last.</span></h2><p>Sustainability · Longevity · Reliability</p></div>
        <div className="neo-footer__links">
          <div><span className="neo-label">EXPLORE</span>{links.map(([label,to])=><Link key={to} to={to}>{label}</Link>)}</div>
          <div><span className="neo-label">CONNECT</span><a href="mailto:info@slrsolar.in">info@slrsolar.in</a><a href="tel:+919216047609">+91 9216047609</a><Link to="/partner-with-us">Partner with us <ArrowUpRight size={14}/></Link><a href="https://instagram.com/slr.solar/" target="_blank" rel="noreferrer">Instagram</a><a href="https://in.linkedin.com/company/slr-solar-pvt-ltd" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://facebook.com/slr.solar.pvt.ltd/" target="_blank" rel="noreferrer">Facebook</a><a href="https://youtube.com/@slr-solar" target="_blank" rel="noreferrer">YouTube</a></div>
        </div>
      </div>
      <div className="neo-footer__address"><span className="neo-label">REGISTERED & CORPORATE OFFICE</span><p>Khasra No. 653/156, 157, 655/156, 790/654, 792/656, 793/656, 794/657, 795/657, 796/658, 797/658, NH-8, Jaipur Highway, Kishangarh, Bargaon, Ajmer, Rajasthan - 305816</p></div>
      <div className="neo-footer__bottom"><span>© SLR Solar Pvt. Ltd. All rights reserved.</span><span>CIN: U27900RJ2025PTC104276</span><Link to="/#home">BACK TO TOP ↑</Link></div>
    </div>
  </footer>;
}
