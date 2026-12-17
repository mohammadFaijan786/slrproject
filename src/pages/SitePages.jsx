import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import articles from '../data/articles.json'
import profiles from '../data/profiles.json'
import './LocalContent.css'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Check,
  ShieldCheck,
  Zap,
  SunMedium,
  Layers,
  Shield,
  CircleCheck,
  Factory,
  Gauge,
  MoveUpRight,
  Mail,
  Phone,
  MapPin,
  Sparkles,
  Leaf,
  Link as LinkIcon,
  Download,
  PackageCheck,
  ScanLine
} from 'lucide-react'
import Product3D from '../components/Product3D.jsx'
import ScrollMotion from '../components/ScrollMotion.jsx'

const PDF_URL =
  '/docs/KiranVolt_G12R_Datasheet.pdf' // Official reference-site datasheet
export const blogs = [
  [
    '13 AUG 2026',
    'The Beyond the Datasheet Edition',
    'the-beyond-the-datasheet-edition'
  ],
  ['29 JUL 2026', 'The Built for India Edition', 'the-built-for-india-edition'],
  [
    '16 JUL 2026',
    'The Field Reliability Edition',
    'the-field-reliability-edition'
  ],
  [
    '03 JUL 2026',
    'The Monsoon Performance Edition',
    'the-monsoon-performance-edition'
  ],
  [
    '18 JUN 2026',
    'EPC Clarity, O&M Reality, and Q2 Reflections',
    'epc-clarity-o-m-reality-and-q2-reflections'
  ],
  [
    '04 JUN 2026',
    'Degradation, Yield Math, and Why Inverters Fail First',
    'degradation-yield-math-and-why-inverters-fail-first'
  ],
  [
    '21 MAY 2026',
    'First Production Learnings and Quality Engineering',
    'first-production-learnings-and-quality-engineering'
  ],
  [
    '06 MAY 2026',
    'Solar Manufacturing Insights Without the Jargon',
    'solar-manufacturing-insights-without-the-jargon'
  ],
  [
    '29 MAY 2026',
    'Solar Panel Tilt Angle Guide and Why Real Projects Ignore the Textbook Rule',
    'solar-panel-tilt-angle-guide-and-why-real-projects-ignore-the-textbook-rule'
  ],
  [
    '29 MAY 2026',
    'PERC vs TOPCon - A Technology Comparison for Indian Solar Projects',
    'perc-vs-topcon---a-technology-comparison-for-indian-solar-projects'
  ],
  [
    '05 JAN 2026',
    'The Reliability Gap in Indian Solar Manufacturing',
    'the-reliability-gap-in-indian-solar-manufacturing'
  ]
]
const values = [
  {
    num: '01',
    title: 'Sustainability',
    desc: 'Clean energy with responsible processes that protect tomorrow.',
    icon: Leaf
  },
  {
    num: '02',
    title: 'Longevity',
    desc: 'Modules engineered for decades of performance.',
    icon: ShieldCheck
  },
  {
    num: '03',
    title: 'Reliability',
    desc: 'Predictable output, trusted manufacturing, zero surprises.',
    icon: Gauge
  }
]
const flow = [
  'Incoming Material',
  'Cell Sorting',
  'Stringing',
  'Lamination',
  'EL Testing',
  'Flash Test',
  'Visual QC',
  'Packaging'
]

// Process definitions: shared by the Home and Manufacturing pages.
// The titles above remain identical to the original website.
const processDetails = [
  {
    kicker: 'COMPONENT ASSURANCE',
    summary: 'Quality begins before assembly.',
    detail: 'Incoming components are checked for consistency and readiness before moving to the production line.',
    readout: 'MATERIAL CHECK',
    icon: Factory
  },
  {
    kicker: 'CELL MATCHING',
    summary: 'A precise start for every string.',
    detail: 'Solar cells are sorted by their electrical characteristics to support balanced, consistent module output.',
    readout: 'CELL MATCHING',
    icon: Layers
  },
  {
    kicker: 'ELECTRICAL CONNECTION',
    summary: 'Every connection matters.',
    detail: 'Cells are connected into electrical strings with attention to alignment and contact quality.',
    readout: 'STRING ALIGNMENT',
    icon: Zap
  },
  {
    kicker: 'LAYER PROTECTION',
    summary: 'Protection built into the structure.',
    detail: 'The cell assembly is encapsulated to protect its electrical layers and support long-term durability.',
    readout: 'LAYER INTEGRITY',
    icon: Shield
  },
  {
    kicker: 'INTERNAL INSPECTION',
    summary: 'See what the eye cannot.',
    detail: 'Electroluminescence inspection helps reveal hidden cracks or defects that may affect module quality.',
    readout: 'EL INSPECTION',
    icon: ScanLine
  },
  {
    kicker: 'POWER VALIDATION',
    summary: 'Performance put to the test.',
    detail: 'A controlled flash test measures electrical output under simulated sunlight conditions.',
    readout: 'OUTPUT VALIDATION',
    icon: SunMedium
  },
  {
    kicker: 'FINAL QUALITY REVIEW',
    summary: 'The details define the finish.',
    detail: 'The finished module is inspected for visible issues, alignment and overall finish before packing.',
    readout: 'VISUAL QUALITY',
    icon: CircleCheck
  },
  {
    kicker: 'SAFE DISPATCH',
    summary: 'Ready for the journey ahead.',
    detail: 'Completed modules are packaged to help protect them during handling, storage and transportation.',
    readout: 'DISPATCH READY',
    icon: PackageCheck
  }
]
const keySpecs = [
  ['610 – 635 Wp', 'Max Power'],
  ['Up to 23.51%', 'Efficiency'],
  ['80% ± 5%', 'Bifaciality'],
  ['0.40%', 'Yearly Degradation']
]
const productFeatures = [
  'N-Type TOPCon',
  'Bifacial, Dual Glass',
  '132 half-cut cells',
  'Low LID Degradation',
  'PID Resistance',
  'High Reliability Performance'
]
const coreFeatures = [
  'Higher Power Lower LCOE',
  'Low light & part shading power',
  'Better Temperature Coefficient',
  'Excellent Low-Light Performance',
  'Positive tolerance 0~+5W',
  'Extended Wind & Snow Load'
]
const electricalSpecs = [
  ['Max power (Pmax)', '610 – 635 Wp'],
  ['Max power voltage (Vmp)', '40.36 – 41.35 V'],
  ['Max power current (Imp)', '15.12 – 15.37 A'],
  ['Open circuit voltage (Voc)', '47.06 – 48.01 V'],
  ['Short circuit current (Isc)', '15.83 – 16.08 A'],
  ['Power tolerance (Pmax)', '0 ~ +5 W'],
  ['Module efficiency', '22.58% – 23.51%'],
  ['Operating temperature', '-40°C ~ +85°C'],
  ['Maximum system voltage', '1500 V DC (IEC & UL)'],
  ['Maximum series fuse rating', '30 A'],
  ['Fill factor', '81.92% – 82.32%'],
  ['Cell type', 'N-Type TOPCon, 132 Half-Cut Cells (16 BB, 105 × 182.3 mm)']
]
const productSpecTables = {
  Electrical: electricalSpecs,
  Mechanical: [
    ['Module dimensions', '2382 × 1134 × 30 mm'],
    ['Weight', '33.5 kg'],
    ['Front glass', '2.0 mm heat-strengthened'],
    ['Back glass', '2.0 mm heat-strengthened'],
    ['Frame', 'Anodized aluminium alloy'],
    ['Junction box', '3 split, IP68 rated'],
    ['Mechanical load', '5400 Pa snow / 2400 Pa wind'],
    ['Cable', '4.0 mm² / 400 mm'],
    ['Connector', 'MC4 connector'],
    ['Cell arrangement', '132 half-cut cells'],
    ['Cell type', 'N-TOPCon (16 BB, 105 × 182.3 mm)'],
    ['Module structure', 'Dual glass'],
    ['Packaging', "36 pcs / pallet; 720 per 40-foot HQ container"]
  ],
  Temperature: [
    ['Temperature coefficient of Pmax', '-0.30% / °C'],
    ['Temperature coefficient of Voc', '-0.25% / °C'],
    ['Temperature coefficient of Isc', '0.04 / °C (unit as published)'],
    ['Nominal operating cell temperature', '45 ± 2°C'],
    ['Operating temperature', '-40°C ~ +85°C'],
    ['Maximum system voltage', '1500 V (IEC & UL)'],
    ['Maximum series fuse rating', '30 A'],
    ['Application class', 'Class A'],
    ['Safety class rating', 'Class II'],
    ['Static load', '5400 Pa snow (front) / 2400 Pa wind (rear)']
  ],
  Packing: [
    ['Modules per pallet', '36 pcs'],
    ['Modules per 40ft HC', '720 pcs'],
    ['External dimensions', '2382 × 1134 × 30 mm'],
    ['Weight', '33.5 kg'],
    ['Container loading', '20 pallets'],
    ['Container type', "40-foot HQ"],
    ['Documentation', 'Datasheet and warranty'],
    ['Shipping protection', 'Corner and edge guards'],
    ['Handling', 'Keep dry and upright'],
    ['Storage', 'Ventilated indoor area'],
    ['Barcode label', 'On each module'],
    ['Warranty pack', 'Included']
  ]
}
const teamProfiles = {
  'Subhash Nawal': { slug: 'subhash-nawal' },
  'Chagan Yadav': { slug: 'chagan-yadav', linkedin: 'https://www.linkedin.com/in/love-kush-hotel-7207a43a2/' },
  'Lalit Agarwal': { slug: 'lalit-agarwal', linkedin: 'https://www.linkedin.com/in/lalit-agarwal-36321241a/', bio: 'More than 33 years of experience across textile, plastics, manufacturing and renewable energy. His work at SLR focuses on finance, operations and strategic planning.' },
  'Rajesh Kothari': { slug: 'rajesh-kothari', linkedin: 'https://www.linkedin.com/in/rajesh-kumar-kothari-703042419/', bio: 'Over two decades of experience in textiles, trading, sales and business development. He supports SLR’s strategic direction and business relationships.' },
  'Kamal Yadav': { slug: 'kamal-yadav', linkedin: 'https://www.linkedin.com/in/kamal-yadav-9b3a82420/' },
  'Ankit Agarwal': { slug: 'ankit-agarwal', linkedin: 'https://www.linkedin.com/in/ankit-agarwal-9a29a015/' },
  'CA Ankita Agarwal': { slug: 'ankita-agarwal', linkedin: 'https://www.linkedin.com/in/ankita-agarwal-971a7344/', bio: 'A Chartered Accountant with over 13 years in corporate banking and credit analysis. She leads financial planning, working capital and financial governance at SLR.' }
}
const leadership = [
  ['Subhash Nawal', 'Promoter'],
  ['Chagan Yadav', 'Promotor & Director'],
  ['Lalit Agarwal', 'Promotor & Director'],
  ['Rajesh Kothari', 'Promotor & Director'],
  ['Kamal Yadav', 'Director'],
  ['Ankit Agarwal', 'CEO'],
  ['CA Ankita Agarwal', 'Head of Finance']
]

function ContentTabs ({ labels, selected, onSelect, name }) {
  return (
    <div className='neo-spec-tabs' role='tablist' aria-label={name}>
      {labels.map((label, i) => (
        <a key={label} href={'#' + label.toLowerCase().replaceAll(' ', '-')}
          role='tab' aria-selected={selected === label} tabIndex={selected === label ? 0 : -1}
          className={selected === label ? 'active' : undefined}
          onClick={e => { e.preventDefault(); onSelect(label) }}
          onKeyDown={e => {
            let target
            if (e.key === 'ArrowRight') target = (i + 1) % labels.length
            else if (e.key === 'ArrowLeft') target = (i - 1 + labels.length) % labels.length
            else if (e.key === 'Home') target = 0
            else if (e.key === 'End') target = labels.length - 1
            else if (e.key === ' ') { e.preventDefault(); onSelect(label); return }
            else return
            e.preventDefault()
            onSelect(labels[target])
            e.currentTarget.parentElement.children[target].focus()
          }}>{label}{selected !== label && <ArrowUpRight size={13} />}</a>
      ))}
    </div>
  )
}
function ComplianceSection () {
  return (
    <section className='neo-section neo-certifications' id='certifications'>
      <div className='neo-container'>
        <SectionTitle eyebrow='STANDARDS & COMPLIANCE' title={<>Certifications <em>and Approvals</em></>} />
        <div className='neo-certification-grid'>
          <div className='neo-cert-card neo-reveal'>
            <ShieldCheck size={35} />
            <h3>MNRE ALMM List-I</h3><span>1,020 MW annual listed capacity</span>
            <h3>BIS registration</h3><span>Approved up to 650 W</span>
          </div>
          <div className='neo-cert-card neo-reveal'>
            <Shield size={35} /><h3>Product and safety standards</h3>
            <p>IS 14286 (Part 1/Sec 1): 2023<br />IEC 61215-1-1: 2021<br />IS/IEC 61730-1: 2023<br />IS/IEC 61730-2: 2023</p>
            <h3>Management systems</h3><p>ISO 9001:2015 · ISO 14001:2015 · ISO 45001:2018</p>
          </div>
        </div>
      </div>
    </section>
  )
}
function Kicker ({ children, light = false }) {
  return (
    <span className={`neo-kicker ${light ? 'neo-kicker--light' : ''}`}>
      <span className='neo-kicker__dot' />
      {children}
    </span>
  )
}
function SectionTitle ({ eyebrow, title, description, light = false }) {
  return (
    <div
      className={`neo-section-heading neo-reveal ${light ? 'is-light' : ''}`}
    >
      <Kicker light={light}>{eyebrow}</Kicker>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}
function Action ({
  children,
  to = '/contact-us',
  outline = false,
  external = false
}) {
  const className = `neo-button ${outline ? 'neo-button--outline' : ''}`
  return external ? (
    <a
      className={className}
      href={to}
      target='_blank'
      rel='noopener noreferrer'
    >
      {children}
      <ArrowUpRight size={18} />
    </a>
  ) : (
    <Link className={className} to={to}>
      {children}
      <ArrowUpRight size={18} />
    </Link>
  )
}
function PageBanner ({ eyebrow, title, desc, aside }) {
  return (
    <section className='neo-page-banner'>
      <div className='neo-page-banner__grain' aria-hidden='true' />
      <div className='neo-page-banner__scan' aria-hidden='true' />
      <div className='neo-container neo-page-banner__inner'>
        <div className='neo-page-banner__copy neo-reveal'>
          <Kicker light>{eyebrow}</Kicker>
          <h1>{title}</h1>
          <p>{desc}</p>
          <span className='neo-page-banner__rule' aria-hidden='true'>
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className='neo-page-banner__aside' aria-hidden='true'>
          <div className='neo-banner-blueprint'>
            <span className='neo-banner-blueprint__ring neo-banner-blueprint__ring--one' />
            <span className='neo-banner-blueprint__ring neo-banner-blueprint__ring--two' />
            <div className='neo-banner-blueprint__panel'>
              <div className='neo-banner-blueprint__cells'>
                {Array.from({ length: 60 }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
            </div>
            <span className='neo-banner-blueprint__signal neo-banner-blueprint__signal--one' />
            <span className='neo-banner-blueprint__signal neo-banner-blueprint__signal--two' />
            <span className='neo-banner-blueprint__label'>
              {aside || 'ENGINEERED TO LAST'}
            </span>
            <span className='neo-banner-blueprint__caption'>
              SLR / MODULE SYSTEMS / 01
            </span>
          </div>
        </div>
      </div>
      <span className='neo-page-banner__bottom' aria-hidden='true' />
    </section>
  )
}
function ValueCards ({ items = values } = {}) {
  return (
    <div className='neo-values-grid'>
      {items.map(({ num, title, desc, icon: Icon }, i) => (
        <article
          key={num}
          className={`neo-value-card neo-value-card--${i + 1} neo-reveal`}
        >
          <div className='neo-value-card__backdrop' aria-hidden='true'>
            <span />
            <span />
            <span />
          </div>
          <div className='neo-value-card__top'>
            <span>{num} / 03</span>
            <Icon size={28} strokeWidth={1.5} />
          </div>
          <div className='neo-value-card__visual' aria-hidden='true'>
            <div className='neo-value-card__core'>
              <Icon size={54} strokeWidth={1} />
            </div>
            <span className='neo-value-card__path' />
            <span className='neo-value-card__satellite' />
          </div>
          <div className='neo-value-card__bottom' style={items === values ? undefined : { paddingBottom: 45 }}>
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
          <span className='neo-value-card__arrow'>
            <MoveUpRight size={22} />
          </span>
        </article>
      ))}
    </div>
  )
}
function FlowSteps ({ steps = flow, details = processDetails } = {}) {
  const [active, setActive] = useState(0)
  const current = details[active]
  const CurrentIcon = current.icon
  const stepNumber = String(active + 1).padStart(2, '0')
  const setRelativeStep = delta => {
    setActive(previous => (previous + delta + steps.length) % steps.length)
  }

  return (
    <div className='slr-flow neo-reveal' aria-label='Manufacturing process explorer'>
      {/* Rich feature display: changes with the selected manufacturing stage */}
      <div className='slr-flow-showcase'>
        <div className='slr-flow-copy' aria-live='polite' aria-atomic='true'>
          <div className='slr-flow-eyebrow'>
            <span className='slr-flow-live-dot' aria-hidden='true' />
            PRECISION PROCESS / {stepNumber} OF 08
          </div>

          <div className='slr-flow-copy__body' key={active}>
            <span className='slr-flow-watermark' aria-hidden='true'>{stepNumber}</span>
            <div className='slr-flow-tag'>
              <CurrentIcon size={16} strokeWidth={2} />
              {current.kicker}
            </div>
            <h3>{steps[active]}</h3>
            <strong className='slr-flow-summary'>{current.summary}</strong>
            <p>{current.detail}</p>
          </div>

          <div className='slr-flow-showcase__bottom'>
            <div className='slr-flow-progress' aria-label={`Stage ${active + 1} of ${steps.length}`}>
              <div className='slr-flow-progress__labels'>
                <span>PRODUCTION JOURNEY</span>
                <b>{stepNumber} / 08</b>
              </div>
              <div className='slr-flow-progress__track'>
                <span style={{ width: `${((active + 1) / steps.length) * 100}%` }} />
              </div>
            </div>

            <div className='slr-flow-controls'>
              <button
                type='button'
                className='slr-flow-control'
                onClick={() => setRelativeStep(-1)}
                aria-label='Previous manufacturing stage'
              >
                <ArrowRight size={19} style={{ transform: 'rotate(180deg)' }} />
              </button>
              <button
                type='button'
                className='slr-flow-control slr-flow-control--next'
                onClick={() => setRelativeStep(1)}
                aria-label='Next manufacturing stage'
              >
                <ArrowRight size={19} />
              </button>
            </div>
          </div>
        </div>

        {/* Stylized 3D solar-module technical illustration, not a product datasheet */}
        <div className='slr-flow-art' aria-hidden='true'>
          <div className='slr-flow-art__grid' />
          <div className='slr-flow-art__halo' />
          <span className='slr-flow-art__ring slr-flow-art__ring--outer' />
          <span className='slr-flow-art__ring slr-flow-art__ring--inner' />
          <span className='slr-flow-art__cross slr-flow-art__cross--top'>+</span>
          <span className='slr-flow-art__cross slr-flow-art__cross--bottom'>+</span>

          <div className='slr-flow-art__scene' key={`scene-${active}`}>
            <div className='slr-flow-art__panel-shadow' />
            <div className='slr-flow-art__module'>
              {Array.from({ length: 48 }, (_, index) => (
                <i key={index} style={{ '--cell-index': index }} />
              ))}
              <div className='slr-flow-art__scan' />
            </div>
          </div>

          <div className='slr-flow-art__data slr-flow-art__data--top'>
            <span>SLR / MODULE SYSTEM</span>
            <strong>{current.readout}</strong>
          </div>
          <div className='slr-flow-art__data slr-flow-art__data--bottom'>
            <span>QUALITY CONTROL</span>
            <b>STAGE {stepNumber}</b>
            <span className='slr-flow-art__bars'><i /><i /><i /><i /><i /></span>
          </div>
        </div>
      </div>

      {/* The 8 original step names, now represented by individual interactive cards */}
      <div className='slr-flow-path-header'>
        <div>
          <span className='slr-flow-path-header__eyebrow'>EXPLORE THE WORKFLOW</span>
          <h4>Eight stages. One standard of precision.</h4>
        </div>
        <span className='slr-flow-path-header__caption'>SELECT ANY STAGE <ArrowDownRight size={16} /></span>
      </div>

      <div className='slr-flow-path'>
        {steps.map((title, index) => {
          const Icon = details[index].icon
          const selected = active === index
          return (
            <button
              key={title}
              type='button'
              onClick={() => setActive(index)}
              aria-pressed={selected}
              className={`slr-flow-step ${selected ? 'is-active' : ''}`}
            >
              <span className='slr-flow-step__top'>
                <span className='slr-flow-step__number'>{String(index + 1).padStart(2, '0')}</span>
                <ArrowUpRight className='slr-flow-step__arrow' size={18} />
              </span>
              <span className='slr-flow-step__icon'><Icon size={25} strokeWidth={1.65} /></span>
              <strong className='slr-flow-step__title'>{title}</strong>
              <small>{details[index].kicker}</small>
              <span className='slr-flow-step__track' />
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Insights ({ limit = 3 }) {
  return (
    <div className='neo-insights-grid'>
      {blogs.slice(0, limit).map(([date, title, slug], i) => (
        <Link
          className={`neo-insight neo-insight--${(i % 3) + 1} neo-reveal`}
          key={slug}
          to={`/blog/${slug}`}
        >
          <div className='neo-insight__art'>
            <span className='neo-insight__number'>0{(i % 9) + 1}</span>
            <span className='neo-insight__art-kicker'>
              THE SOLAR JOURNAL / SLR
            </span>
            <span className='neo-insight__art-ring' />
            <div className='neo-insight__module' aria-hidden='true'>
              <div>
                {Array.from({ length: 48 }, (_, c) => (
                  <i key={c} />
                ))}
              </div>
            </div>
            <span className='neo-insight__art-grid' />
          </div>
          <div className='neo-insight__body'>
            <span className='neo-label'>{date} / INDUSTRY INSIGHTS</span>
            <h3>{title}</h3>
            <span className='neo-insight__link'>
              Read Article <ArrowUpRight size={17} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  )
}
function InviteBlock ({
  title = 'Have a Project in Mind?',
  text = 'Contact our experts for customized solar solutions.',
  button = 'Get in Touch',
  secondaryButton
}) {
  return (
    <section className='neo-invite'>
      <div className='neo-invite__grain' aria-hidden='true' />
      <div className='neo-invite__visual' aria-hidden='true'>
        <div className='neo-invite__halo' />
        <div className='neo-invite__solar'>
          <div>
            {Array.from({ length: 48 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
        </div>
        <span className='neo-invite__orbit neo-invite__orbit--one' />
        <span className='neo-invite__orbit neo-invite__orbit--two' />
      </div>
      <div className='neo-container neo-invite__inside neo-reveal'>
        <div>
          <Kicker light>LET'S BUILD TOGETHER</Kicker>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        {secondaryButton ? (
          <div className='neo-button-group'>
            <Action to='/contact-us'>{button}</Action>
            <Action to='/partner-with-us' outline>{secondaryButton}</Action>
          </div>
        ) : <Action to='/contact-us'>{button}</Action>}
      </div>
    </section>
  )
}

const homeValues = values.map((item, i) => ({
  ...item,
  desc: [
    'We look at solar from a long-term perspective. Material choices, module life, manufacturing discipline and operational performance all shape the environmental value created over decades of use.',
    'Solar infrastructure is expected to operate for years, so we focus on technologies and construction methods designed around sustained module performance.',
    'Consistency matters at every stage, from material inspection to final testing. Defined processes help support repeatable product quality.'
  ][i]
}))
const homeProcess = [
  ['Incoming material inspection', 'MATERIAL CHECK', 'Key materials are checked against specifications', Factory],
  ['Cell stringing', 'CELL INTERCONNECTION', 'Solar cells are electrically interconnected to form strings', Zap],
  ['Layup', 'MODULE ASSEMBLY', 'Strings and materials are assembled into the module configuration', Layers],
  ['Lamination', 'LAYER PROTECTION', 'The module is laminated under controlled process conditions', Shield],
  ['Framing', 'STRUCTURAL FRAME', 'The laminated module is fitted with its structural frame', Layers],
  ['Junction box installation', 'ELECTRICAL CONNECTION', 'The electrical connection system is installed and secured', Zap],
  ['Electrical and EL testing', 'ELECTRICAL & EL INSPECTION', 'Modules undergo electrical and electroluminescence inspection', ScanLine],
  ['Final QC and packaging', 'FINAL QUALITY REVIEW', 'Modules are inspected, verified and prepared for dispatch', PackageCheck]
]
const homeWhy = [
  ['Indian Manufacturing', 'Operations based in Kishangarh, Rajasthan.'],
  ['N-TOPCon Technology', 'Our current module portfolio is based on N-type TOPCon technology.'],
  ['Bifacial Dual-Glass Construction', 'Designed around modern high-power module architecture.'],
  ['Process-Led Quality', 'Defined quality checks across the different stages of module production.'],
  ['100% EL Inspection', 'Electroluminescence inspection is part of our stated QC process.'],
  ['Long-Term Performance', 'The current specification includes a 30-year performance warranty, subject to terms.']
]
const homeQuality = [
  ['Incoming quality control', 'Materials are evaluated against requirements'],
  ['In-process quality testing', 'Production stages are monitored to identify deviations'],
  ['Electroluminescence inspection', 'Finds cell-level defects not visible to the eye'],
  ['Electrical performance testing', 'Modules are evaluated against defined electrical parameters'],
  ['Visual inspection', 'Modules are checked for visual manufacturing defects'],
  ['Final quality control', 'Modules are reviewed against acceptance criteria before packing']
]
const homeFaqs = [
  ['Is SLR Solar ALMM approved?', "Yes. SLR Solar's TOPCon G12R 132 half-cut cell bifacial modules are approved under MNRE ALMM List-I, with an annual capacity of 1,020 MW."],
  ['Where are SLR solar panels manufactured?', 'At our facility in Kishangarh, Rajasthan, where commercial production started in May 2026.'],
  ['What is the difference between N-TOPCon and PERC panels?', 'N-TOPCon technology typically offers higher efficiency potential, lower light-induced degradation and a less negative temperature coefficient than conventional p-type PERC technology. Actual performance depends on the specific module and its operating conditions.'],
  ['Are bifacial solar panels worth it?', 'They generate power from both sides, and the rear-side gain depends on ground reflectance, tilt, row spacing, height and environment. They suit ground-mount, elevated and commercial installations best.'],
  ['What is the warranty on SLR modules?', 'The current specification includes a 30-year performance warranty and a 12-year product warranty, subject to terms.'],
  ['Is BIS certification mandatory for solar panels in India?', <>Yes. Under MNRE’s Solar Systems, Devices and Components Goods Order, 2025, covered solar PV modules for the Indian market must comply with applicable Indian Standards and bear the BIS Standard Mark under a BIS licence. Export-only products are exempt. <a href='https://www.bis.gov.in/wp-content/uploads/2025/01/MNRE-QCO-Solar-PV-Products-Standards-EssentialRequirements.pdf' target='_blank' rel='noreferrer'>Read the official order.</a></>],
  ['Can I buy directly from the manufacturer or become a dealer or EPC partner?', <>Contact our team with your required quantities, project location and application. We can discuss availability, minimum order requirements and partnership terms. Email <a href='mailto:info@slrsolar.in'>info@slrsolar.in</a> or call <a href='tel:+919216047609'>+91-9216047609</a>. <Link to='/partner-with-us'>Partner With Us</Link>.</>]
]
function HomeContentCards ({ items }) {
  return <div className='neo-core-grid'>
    {items.map(([title, desc], i) => (
      <article className='neo-core-card neo-reveal' key={title}>
        <span>{String(i + 1).padStart(2, '0')}</span>
        <h3>{title}</h3>
        <p>{desc}</p>
        <ShieldCheck size={22} />
      </article>
    ))}
  </div>
}
/** Home.jsx is rendered independently; this continuation does not edit that file. */
export function HomeExtras () {
  return (
    <ScrollMotion className='neo-home-extras'>
      <div className='neo-ticker' aria-label='SLR Solar manufacturing values'>
        <div className='neo-ticker__track'>
          {Array.from({ length: 2 }, (_, i) => (
            <span key={i}>
              SUSTAINABILITY <b>✳</b> LONGEVITY <b>✳</b> RELIABILITY <b>✳</b>{' '}
              NEXT-GEN SOLAR TECHNOLOGY <b>✳</b>
            </span>
          ))}
        </div>
      </div>

      <section className='neo-section neo-about-teaser' id='about'>
        <div className='neo-container neo-about-layout'>
          <div className='neo-about-visual neo-reveal'>
            <img
              src='/images/solar-property.webp'
              alt='Modern property with solar panels'
              loading='lazy'
            />
            <div className='neo-about-visual__reticle' aria-hidden='true'>
              <i />
              <i />
              <i />
              <i />
            </div>
            <span className='neo-about-visual__side-note'>
              PRECISION / INNOVATION / PROGRESS
            </span>
            <div className='neo-about-visual__stamp'>
              <strong>1,020 MW</strong>
              <span>MODULE CAPACITY</span>
            </div>
            <span className='neo-corner-label'>01 / ABOUT SLR</span>
          </div>
          <div className='neo-about-copy neo-reveal'>
            <Kicker>ABOUT SLR SOLAR</Kicker>
            <h2>Building Solar with a <em>Long-Term Perspective</em></h2>
            <p>SLR Solar Pvt. Ltd. was established in 2025 with a focused approach to solar manufacturing: build reliable modules, maintain disciplined processes and create products designed for long-term energy generation. Commercial production of bifacial N-TOPCon G12R modules began in May 2026 at our Kishangarh facility.</p>
            <div className='neo-duo-metrics'>
              <div>
                <b>1,020 MW</b>
                <span>Module Capacity</span>
              </div>
              <div>
                <b>2026</b>
                <span>Commercial Production</span>
              </div>
            </div>
            <Action to='/about-us'>About Us</Action>
          </div>
        </div>
      </section>

      <section className='neo-section'>
        <div className='neo-container neo-mission-grid'>
          <article className='neo-mission-card neo-reveal'>
            <span className='neo-label'>01 / ABOUT SLR SOLAR</span>
            <h3>Our Mission</h3>
            <p>We manufacture solar PV modules through disciplined processes, continuous quality control and technology-led product development. We aim to:</p>
            {[
              'Build products around long-term performance and reliability',
              'Maintain consistency across manufacturing and quality processes',
              'Continuously improve manufacturing capability and technology',
              "Support India's growing solar-energy ecosystem",
              'Build relationships based on transparency, technical understanding and dependable service'
            ].map(t => <p key={t}>• {t}</p>)}
          </article>
          <article className='neo-mission-card neo-reveal'>
            <span className='neo-label'>02 / ABOUT SLR SOLAR</span>
            <h3>Our Vision</h3>
            <p>To contribute to India's transition towards dependable solar energy through responsible manufacturing, evolving technology and products designed for long-term performance.</p>
          </article>
        </div>
      </section>

      <section className='neo-section neo-home-product' id='products'>
        <div className='neo-container neo-product-split'>
          <div className='neo-home-product__visual neo-reveal'>
            <Product3D />
            <span className='neo-product-vertical'>SLR / G12R / N-TYPE</span>
            <span className='neo-product-explore-tag' aria-hidden='true'>
              3D / INTERACTIVE MODULE
            </span>
          </div>
          <div className='neo-home-product__copy neo-reveal'>
            <Kicker light>TECHNOLOGY INSIDE EVERY SLR MODULE</Kicker>
            <h2>
              BIFACIAL
              <br />
              <em>N-TOPCon</em>
              <br />
              G12R Solar Module
            </h2>
            {[
              ['N-Type TOPCon', 'Cell architecture designed for high efficiency and long-term power performance.'],
              ['G12R cell format', 'Rectangular format that enables higher module power in an optimised layout.'],
              ['132 half-cut cells', 'Reduce current per section and help manage resistance losses.'],
              ['16 multi-busbar', 'Adds electrical collection paths across the cell.'],
              ['Dual-glass construction', 'Glass-to-glass protective enclosure around the cells and electrical components.']
            ].map(([label, desc]) => <p key={label}><strong>{label}:</strong> {desc}</p>)}
            <h3>How Bifacial Technology Works</h3>
            <p>The module receives sunlight on both the front and rear surfaces. The extra rear-side output depends on ground reflectance, tilt angle, row spacing, module elevation and the surrounding environment.</p>
            <div className='neo-product-micro-stats'>
              <div>
                <b>610–635</b>
                <small>Wp POWER RANGE</small>
              </div>
              <div>
                <b>23.5%</b>
                <small>UP TO EFFICIENCY</small>
              </div>
            </div>
            <div className='neo-button-group'>
              <Action to='/products'>View All Series</Action>
              <Action outline external to={PDF_URL}>
                Download Datasheet
              </Action>
            </div>
          </div>
        </div>
      </section>

      <section className='neo-section neo-certifications' id='certifications'>
        <div className='neo-container'>
          <SectionTitle eyebrow='CERTIFICATIONS AND APPROVALS' title={<>ALMM List-I, BIS, <em>IEC and ISO</em></>} />
          <div className='neo-certification-grid'>
            <div className='neo-cert-card neo-reveal'>
              <ShieldCheck size={35} />
              <h3>ALMM List-I (MNRE)</h3>
              <span>Approved with an annual capacity of 1,020 MW</span>
              <h3>BIS registration</h3>
              <span>Approved up to 650 W</span>
            </div>
            <div className='neo-cert-card neo-reveal'>
              <Shield size={35} />
              <h3>Product and safety standards</h3>
              <p>IS 14286 (Part 1/Sec 1): 2023, IEC 61215-1-1: 2021, IS/IEC 61730-1: 2023, IS/IEC 61730-2: 2023</p>
              <h3>Management systems</h3>
              <p>ISO 9001:2015 (Quality), ISO 14001:2015 (Environmental), ISO 45001:2018 (Occupational Health and Safety)</p>
            </div>
          </div>
          <div className='neo-section-end neo-reveal'>
            <Action to='/about-us'>View Certificates</Action>
          </div>
        </div>
      </section>

      <section className='neo-section neo-manufacturing' id='manufacturing'>
        <div className='neo-container'>
          <SectionTitle
            eyebrow='MANUFACTURING / 02'
            title={
              <>
                Manufacturing at <em>Kishangarh, Rajasthan</em>
              </>
            }
            description='Our facility combines automated production, inspection systems, testing equipment and quality controls for the bifacial N-TOPCon G12R platform. Annual capacity: 1,020 MW.'
          />
          <div className='neo-manufacturing-feature neo-reveal'>
            <div className='neo-manufacturing-feature__left'>
              <span className='neo-label'>
                PRODUCTION LINE / FULLY AUTOMATED
              </span>
              <h3>Automated Production and Quality Controls</h3>
              <ul>
                {[
                  'Automated production',
                  'Inspection systems',
                  'Testing equipment',
                  'Quality controls'
                ].map(t => (
                  <li key={t}>
                    <Check size={17} />
                    {t}
                  </li>
                ))}
              </ul>
              <Action to='/manufacturing'>Explore Manufacturing</Action>
            </div>
            <div className='neo-automation-art' aria-hidden='true'>
              <div className='neo-automation-art__grid' />
              <div className='neo-automation-art__laser' />
              <div className='neo-automation-art__readout'>
                <span>SLR / AUTOMATION</span>
                <b>PROCESS MONITORING</b>
                <i />
              </div>
              <div className='neo-automation-art__line' />
              <div className='neo-automation-art__panel'>
                <div className='neo-automation-art__cells'>
                  {Array.from({ length: 36 }, (_, i) => (
                    <i key={i} />
                  ))}
                </div>
              </div>
              <div className='neo-automation-art__robot'>
                <span />
                <span />
                <span />
              </div>
              <span className='neo-automation-art__label'>
                PRECISION · AUTOMATION · TRACEABILITY
              </span>
            </div>
          </div>
          <SectionTitle eyebrow='PRODUCTION JOURNEY' title={<>Our 8-Step <em>Manufacturing Process</em></>} />
          <FlowSteps steps={homeProcess.map(step => step[0])} details={homeProcess.map(([title, kicker, detail, icon]) => ({ kicker, summary: title, detail, readout: kicker, icon }))} />
        </div>
      </section>

      <section className='neo-section' id='quality'>
        <div className='neo-container'>
          <SectionTitle eyebrow='QUALITY AND TESTING' title={<>Quality Is a Process, <em>Not a Final Checkpoint</em></>} description='Inspection and process controls are applied across manufacturing stages, not only at the end.' />
          <HomeContentCards items={homeQuality} />
        </div>
      </section>

      <section className='neo-section' id='benefits'>
        <div className='neo-container'>
          <SectionTitle eyebrow='WHY SLR' title={<>Why Choose <em>SLR Solar</em></>} />
          <HomeContentCards items={homeWhy} />
        </div>
      </section>

      <section className='neo-section neo-why' id='why-slr'>
        <div className='neo-container'>
          <SectionTitle
            eyebrow='WHY SLR EXISTS / 03'
            title={
              <>
                Our <em>Core Values</em>
              </>
            }
            description='Sustainability. Longevity. Reliability.'
          />
          <ValueCards items={homeValues} />
          <div className='neo-section-end neo-reveal'>
            <span>BUILT FOR TOMORROW. ENGINEERED TODAY.</span>
            <Action to='/why-slr'>Why SLR</Action>
          </div>
        </div>
      </section>

      <section className='neo-section' id='applications'>
        <div className='neo-container'>
          <SectionTitle eyebrow='APPLICATIONS' title={<>Solar Modules for <em>Every Application</em></>} />
          <HomeContentCards items={[
            ['Residential and Rooftop Solar', 'Solar modules for residential rooftop systems, balancing design, efficiency and potential long-term savings, subject to site conditions.'],
            ['Commercial and Industrial Solar', 'High-power modules for commercial and industrial solar installations, with project performance, reliability and return on investment in mind.'],
            ['Utility-Scale Solar Projects', 'Bifacial modules for large-scale ground-mounted solar projects.']
          ]} />
        </div>
      </section>
      <section className='neo-section' id='partners'>
        <div className='neo-container'>
          <SectionTitle eyebrow='PARTNERSHIPS' title={<>For EPCs, Developers, <em>Dealers and Businesses</em></>} />
          <div className='neo-mission-grid'>
            <div className='neo-mission-card neo-reveal'>
              <span className='neo-label'>01 / EPC PARTNERS</span><h3>EPCs and Developers</h3>
              <p>Discuss module specifications, availability and project requirements with our team. We support delivery planning, technical documentation and module selection.</p>
              <Action to='/partner-with-us'>Explore EPC Solutions</Action>
            </div>
            <div className='neo-mission-card neo-reveal'>
              <span className='neo-label'>02 / BUSINESS PARTNERS</span><h3>Dealers and Businesses</h3>
              <p>Explore solar module requirements and partnership opportunities for your business, including energy security and responsible manufacturing aligned with sustainability objectives.</p>
              <Action to='/regulatory-updates'>View Sustainability Insights</Action>
            </div>
          </div>
        </div>
      </section>

      <section className='neo-section neo-home-blog' id='insights'>
        <div className='neo-container'>
          <div className='neo-heading-row'>
            <SectionTitle
              eyebrow='FROM OUR JOURNAL / 04'
              title={
                <>
                  Insights for a <em>sustainable future.</em>
                </>
              }
            />
            <Action to='/blog' outline>
              Explore All Articles
            </Action>
          </div>
          <Insights />
        </div>
      </section>
      <section className='neo-section' id='faq'>
        <div className='neo-container'>
          <SectionTitle eyebrow='SOLAR MODULE FAQ' title={<>Frequently Asked <em>Questions</em></>} />
          <div className='neo-spec-table neo-reveal'>
            {homeFaqs.map(([question, answer]) => (
              <details className='neo-core-card' key={question} style={{ minHeight: 'auto' }}>
                <summary style={{ cursor: 'pointer' }}><strong>{question}</strong></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <InviteBlock
        title='Get a Quote for Solar Modules'
        text={<>
          <strong>SLR SOLAR PVT. LTD.</strong><br />
          Call <a href='tel:+919216047609'>+91-9216047609</a> | Email <a href='mailto:info@slrsolar.in'>info@slrsolar.in</a><br />
          Registered and Corporate Office: NH-8, Jaipur Highway, Bargaon, Kishangarh, Ajmer, Rajasthan - 305816<br />
          CIN Number: U27900RJ2025PTC104276
        </>}
        button='Request Quote'
      />
    </ScrollMotion>
  )
}

export function AboutPage () {
  return (
    <ScrollMotion>
      <PageBanner
        eyebrow='ABOUT US / SLR SOLAR'
        title={
          <>
            About SLR Solar: <em>Solar Module Manufacturer in Kishangarh, Rajasthan</em>
          </>
        }
        desc='SLR Solar Pvt. Ltd. is an Indian solar PV module manufacturer based in Kishangarh, Rajasthan. Established in 2025, we focus on building reliable modules, maintaining disciplined processes and creating products designed for long-term energy generation.'
        aside='ABOUT / SLR'
      />
      <section className='neo-section'>
        <div className='neo-container neo-about-layout neo-about-layout--inner'>
          <div className='neo-about-copy neo-reveal'>
            <Kicker>WHO WE ARE</Kicker>
            <h2>
              Building Solar with a <em>Long-Term Perspective</em>
            </h2>
            <p>
              Our approach is simple: consistency at every stage of manufacturing. From incoming material inspection to in-process checks and final module testing, we put emphasis on repeatable quality across the complete production cycle.
            </p>
            <p>
              Commercial production began in May 2026 with the bifacial N-TOPCon G12R module platform at our Kishangarh facility. In August 2026, our TOPCon G12R 132 half-cut cell bifacial modules were approved under MNRE ALMM List-I with an annual capacity of 1,020 MW.
            </p>
            <div className='neo-duo-metrics'>
              <div>
                <b>1,020 MW</b>
                <span>Module Capacity</span>
              </div>
              <div>
                <b>2025</b>
                <span>Established</span>
              </div>
            </div>
          </div>
          <div className='neo-about-visual neo-reveal'>
            <img
              src='/images/solar-property.webp'
              alt='Solar rooftop property'
              loading='lazy'
            />
          </div>
        </div>
      </section>
      <section className='neo-section' id='company-at-a-glance'>
        <div className='neo-container'>
          <SectionTitle eyebrow='COMPANY PROFILE' title={<>Company <em>at a Glance</em></>} />
          <div className='neo-spec-table neo-reveal' role='table' aria-label='Company at a Glance'>
            <div role='row'><strong role='columnheader'>Detail</strong><strong role='columnheader'>Information</strong></div>
            {[
              ['Company name', 'SLR Solar Pvt. Ltd.'],
              ['CIN', 'U27900RJ2025PTC104276'],
              ['Registered and corporate office', 'NH-8, Jaipur Highway, Bargaon, Kishangarh, Ajmer, Rajasthan - 305816'],
              ['Established', '2025'],
              ['Commercial production', 'May 2026'],
              ['Product', 'KiranVolt: Bifacial N-TOPCon G12R solar PV modules'],
              ['Annual capacity', '1,020 MW'],
              ['ALMM', 'MNRE ALMM List-I approved'],
              ['BIS', 'Registered, approved up to 650 W'],
              ['ISO', '9001:2015, 14001:2015, 45001:2018'],
              ['Email', <a href='mailto:info@slrsolar.in'>info@slrsolar.in</a>],
              ['Phone', <a href='tel:+919216047609'>+91-9216047609</a>]
            ].map(([label, value]) => (
              <div role='row' key={label}><strong role='rowheader'>{label}</strong><span role='cell'>{value}</span></div>
            ))}
          </div>
        </div>
      </section>
      <section className='neo-section neo-why'>
        <div className='neo-container'>
          <SectionTitle
            eyebrow='WHY SLR EXISTS'
            title={
              <>
                Our <em>Core Values</em>
              </>
            }
          />
          <ValueCards items={homeValues.map((item, index) => index === 1 ? {
            ...item,
            desc: 'Solar infrastructure is expected to operate for years. We focus on technologies and construction methods designed around sustained module performance.'
          } : item)} />
        </div>
      </section>
      <section className='neo-section'>
        <div className='neo-container neo-mission-grid'>
          <div className='neo-mission-card neo-reveal'>
            <span className='neo-label'>01 / OUR MISSION</span>
            <h3>Our Mission</h3>
            <p>
              We manufacture solar PV modules through disciplined processes, continuous quality control and technology-led product development. Our focus is to:
            </p>
            {[
              'Build products around long-term performance and reliability',
              'Maintain consistency across manufacturing and quality processes',
              'Continuously improve manufacturing capability and technology',
              "Support India's growing solar-energy ecosystem",
              'Build relationships based on transparency, technical understanding and dependable service'
            ].map(t => <p key={t}>• {t}</p>)}
          </div>
          <div className='neo-mission-card neo-reveal'>
            <span className='neo-label'>02 / OUR VISION</span>
            <h3>Our Vision</h3>
            <p>
              To contribute to India's transition towards dependable solar energy through responsible manufacturing, evolving technology and products designed for long-term performance.
            </p>
          </div>
        </div>
      </section>
      <section className='neo-section neo-certifications' id='certifications'>
        <div className='neo-container'>
          <SectionTitle
            eyebrow='STANDARDS & COMPLIANCE'
            title={<>Certifications <em>and Quality</em></>}
            description='Our modules are backed by ALMM List-I, BIS registration, IEC and IS product and safety standards, and ISO management systems. Every module goes through electroluminescence inspection and electrical testing as part of our quality process.'
          />
          <div className='neo-certification-grid'>
            <div className='neo-cert-card neo-reveal'>
              <ShieldCheck size={35} />
              <h3>ALMM List-I (MNRE)</h3>
              <span>Approved with an annual capacity of 1,020 MW</span>
              <h3>BIS registration</h3>
              <span>Approved up to 650 W</span>
            </div>
            <div className='neo-cert-card neo-reveal'>
              <Shield size={35} />
              <h3>Product and safety standards</h3>
              <p>
                IS 14286 (PART 1/SEC 1): 2023
                <br />
                IEC 61215-1-1: 2021
                <br />
                IS/IEC 61730-1: 2023
                <br />
                IS/IEC 61730-2: 2023
              </p>
              <h3>Management systems</h3>
              <p>ISO 9001:2015, ISO 14001:2015, ISO 45001:2018</p>
            </div>
          </div>
          <div className='neo-button-group neo-reveal'>
            <Action to='/about-us#certifications'>View Certifications</Action>
            <Action to='/#quality' outline>View Quality and Testing</Action>
          </div>
        </div>
      </section>
      <section className='neo-section neo-team-preview'>
        <div className='neo-container'>
          <div className='neo-heading-row'>
            <SectionTitle
              eyebrow='THE PEOPLE BEHIND SLR'
              title={
                <>
                  Our Leadership <em>Team</em>
                </>
              }
              description='SLR Solar is led by a team of promoters, directors and management committed to building a dependable solar manufacturing company in Rajasthan.'
            />
            <Action to='/our-team'>Meet The Team</Action>
          </div>
          <div className='neo-team-mini'>
            {[
              ['Ankit Agarwal', 'Chief Executive Officer (CEO)'],
              ['Kamal Yadav', 'Director'],
              ['Chagan Yadav', 'Promoter and Director'],
              ['Lalit Agarwal', 'Promoter and Director'],
              ['Rajesh Kothari', 'Promoter and Director'],
              ['Subhash Nawal', 'Promoter'],
              ['CA Ankita Agarwal', 'Head of Finance']
            ].map(([name, role], i) => (
              <div className='neo-team-mini__item neo-reveal' key={name}>
                <b>{String(i + 1).padStart(2, '0')}</b>
                <h3><Link to={'/our-team/' + teamProfiles[name].slug}>{name}</Link></h3>
                <span>{role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className='neo-section' id='our-journey'>
        <div className='neo-container'>
          <SectionTitle eyebrow='MILESTONES' title={<>Our <em>Journey</em></>} />
          <div className='neo-spec-table neo-reveal' role='table' aria-label='Our Journey'>
            <div role='row'><strong role='columnheader'>Year</strong><strong role='columnheader'>Milestone</strong></div>
            {[
              ['2025', 'SLR Solar Pvt. Ltd. founded with a focus on solar PV module manufacturing'],
              ['2025-26', 'Infrastructure, production systems and manufacturing capability developed at Kishangarh, Rajasthan'],
              ['May 2026', 'Commercial production of bifacial N-TOPCon G12R modules begins'],
              ['August 2026', 'Approved under MNRE ALMM List-I with 1,020 MW annual capacity'],
              ['Looking ahead', "Continued development of manufacturing capability, technology and product solutions for India's evolving solar market"]
            ].map(([year, milestone]) => (
              <div role='row' key={year}><strong role='rowheader'>{year}</strong><span role='cell'>{milestone}</span></div>
            ))}
          </div>
        </div>
      </section>
      <section className='neo-section' id='what-we-manufacture'>
        <div className='neo-container'>
          <SectionTitle eyebrow='OUR PRODUCT' title={<>What We <em>Manufacture</em></>}
            description={<>Our current portfolio is the <strong>Bifacial N-TOPCon G12R</strong> module: 132 half-cut cells, 16 multi-busbar, dual-glass construction, 610-635 Wp, up to 23.5% efficiency.</>} />
          <div className='neo-reveal'><Action to='/products'>View Product</Action></div>
        </div>
      </section>
      <InviteBlock
        title='Work With SLR Solar'
        text={<>
          Whether you are an EPC, developer, dealer or business looking for a dependable module supplier, we would be glad to talk.<br /><br />
          📞 <a href='tel:+919216047609'>+91-9216047609</a><br />
          ✉️ <a href='mailto:info@slrsolar.in'>info@slrsolar.in</a><br />
          📍 SLR Solar Pvt. Ltd., NH-8, Jaipur Highway, Bargaon, Kishangarh, Ajmer, Rajasthan - 305816
        </>}
        button='Request Quote'
        secondaryButton='Partner With Us'
      />
    </ScrollMotion>
  )
}

// Responsive original SLR factory photography. Captions describe visible details.
function FactoryPhoto ({ name, caption, className = '' }) {
  const base = '/images/factory/' + name
  return (
    <figure className={'slr-factory-photo ' + className}>
      <img src={base + '.webp'}
        srcSet={base + '-800.webp 800w, ' + base + '.webp 1600w'}
        sizes='(max-width: 650px) 90vw, (max-width: 1000px) 45vw, 35vw'
        width={1600} height={1066} loading='lazy' decoding='async' alt={caption} />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

function FactoryPhotoGrid ({ photos }) {
  return <div className='slr-factory-photo-grid'>
    {photos.map(([name, caption]) => <FactoryPhoto key={name} name={name} caption={caption} />)}
  </div>
}

export function ProductPage () {
  const [specTab, setSpecTab] = useState('Electrical')
  return (
    <ScrollMotion>
      <section className='neo-product-page-hero'>
        <div className='neo-container neo-product-page-hero__grid'>
          <div className='neo-product-page-hero__copy neo-reveal'>
            <Kicker light>PRODUCTS / KIRANVOLT</Kicker>
            <h1>
              BIFACIAL
              <br />
              <em>N-TOPCon</em>
              <br />
              G12R
            </h1>
            <p>
              KiranVolt bifacial N-TOPCon G12R modules are engineered for long-term performance, reliability and efficient energy generation. DCR and non-DCR module options are listed in the official datasheet.
            </p>
            <div className='neo-product-power'>
              610 - 635 <span>Wp</span>
            </div>
            <div className='neo-button-group'>
              <Action external to={PDF_URL}>
                Download Datasheet
              </Action>
              <Action to='#product-specifications' outline>
                View Specifications
              </Action>
            </div>
          </div>
          <Product3D className='neo-product-hero-model' />
        </div>
      </section>
      <section className='neo-section neo-product-numbers'>
        <div className='neo-container'>
          <SectionTitle
            eyebrow='KEY EVALUATION'
            title={
              <>
                POWER, <em>ENGINEERED.</em>
              </>
            }
          />
          <div className='neo-product-metric-grid'>
            {keySpecs.map(([value, label]) => (
              <div key={label} className='neo-product-metric neo-reveal'>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className='neo-section neo-why'>
        <div className='neo-container'>
          <SectionTitle
            eyebrow='PRODUCT ECOSYSTEM'
            title={
              <>
                TECHNOLOGY <em>FEATURES</em>
              </>
            }
          />
          <FactoryPhotoGrid photos={[
            ['module-front', 'Finished solar module — front view'],
            ['module-angle', 'Solar module — angled view'],
            ['module-cell-detail', 'Cell surface and interconnection detail']
          ]} />
          <div className='neo-features-list'>
            {productFeatures.map((text, i) => (
              <div key={text} className='neo-feature-row neo-reveal'>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <h3>{text}</h3>
                <Check size={22} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className='neo-section'>
        <div className='neo-container'>
          <SectionTitle
            eyebrow='CORE FEATURES / 6 ON 6'
            title={
              <>
                BUILT TO <em>PERFORM.</em>
              </>
            }
          />
          <div className='neo-core-grid'>
            {coreFeatures.map((t, i) => (
              <div className='neo-core-card neo-reveal' key={t}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <h3>{t}</h3>
                <ArrowUpRight size={22} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        className='neo-section neo-specifications'
        id='product-specifications'
      >
        <div className='neo-container'>
          <div className='neo-heading-row'>
            <SectionTitle
              eyebrow='TECHNICAL DATA'
              title={
                <>
                  SPECIFICATION <em>TABLE</em>
                </>
              }
            />
            <Action external to={PDF_URL} outline>
              Download Datasheet
            </Action>
          </div>
          <ContentTabs name='Product specifications' labels={Object.keys(productSpecTables)} selected={specTab} onSelect={setSpecTab} />
          <div className='neo-spec-table' role='tabpanel' aria-label={specTab + ' specifications'}>
            {productSpecTables[specTab].map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className='neo-section neo-warranty'>
        <div className='neo-container'>
          <SectionTitle eyebrow='LONG TERM ASSURANCE' title={<>WARRANTY</>} />
          <div className='neo-warranty-grid'>
            {[
              ['12 Year', 'Product Warranty'],
              ['30 Year', 'Performance Warranty'],
              ['<1.0%', 'Degradation in First Year'],
              ['<0.40% / Year', 'Degradation in Years 2–30']
            ].map(([v, t]) => (
              <article className='neo-warranty-card neo-reveal' key={t}>
                <ShieldCheck size={28} />
                <strong>{v}</strong>
                <span>{t}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ComplianceSection />
      <InviteBlock />
    </ScrollMotion>
  )
}

export function ManufacturingPage () {
  return (
    <ScrollMotion>
      <PageBanner
        eyebrow='MANUFACTURING & TECHNOLOGY'
        title={
          <>
            Advanced Manufacturing.
            <br />
            <em>Superior Technology.</em>
          </>
        }
        desc='At SLR Solar, we combine cutting-edge technology with world-class manufacturing to deliver high-performance solar modules that stand the test of time.'
        aside='PRECISION / PROCESS'
      />
      <section className='neo-section neo-manufacturing'>
        <div className='neo-container'>
          <SectionTitle
            eyebrow='KEY NUMBERS'
            title={
              <>
                MANUFACTURED WITH <em>PRECISION.</em>
              </>
            }
          />
          <div className='neo-product-metric-grid'>
            <div className='neo-product-metric neo-reveal'>
              <strong>1,020 MW</strong>
              <span>Module Capacity</span>
            </div>
            <div className='neo-product-metric neo-reveal'>
              <strong>100%</strong>
              <span>Automated</span>
            </div>
            <div className='neo-product-metric neo-reveal'>
              <strong>N-type</strong>
              <span>TOPCon Cell</span>
            </div>
          </div>
          <div className='neo-manufacturing-feature neo-reveal'>
            <div className='neo-manufacturing-feature__left'>
              <Kicker>PRODUCTION LINE / FULLY AUTOMATED</Kicker>
              <h3>Smart Automation for Consistent Excellence</h3>
              <p>
                Our fully automated production lines ensure precise process
                control, minimal human intervention and exceptional product
                consistency.
              </p>
              <ul>
                {[
                  'High precision robotic handling',
                  'Real-time monitoring & AI inspection',
                  'MES-integrated smart workflow',
                  'Industry leading throughput & yield'
                ].map(t => (
                  <li key={t}>
                    <Check size={17} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <FactoryPhoto name='factory-floor' caption='SLR Solar automated production floor' className='slr-factory-photo--feature' />
          </div>
        </div>
      </section>
      <section className='neo-section'>
        <div className='neo-container'>
          <SectionTitle
            eyebrow='PRODUCT ECOSYSTEM'
            title={
              <>
                QUALITY CONTROL <em>FLOW</em>
              </>
            }
            description='Our Bifacial N-TOPCon G12R is built to perform across rooftop, commercial, and utility-scale installations.'
          />
          <FlowSteps />
          <FactoryPhotoGrid photos={[
            ['factory-operator', 'Operator at the production control station'],
            ['module-layup', 'Module assembly on the production line'],
            ['module-conveyor', 'Solar module on an automated conveyor']
          ]} />
        </div>
      </section>
      <section className='neo-section neo-why'>
        <div className='neo-container'>
          <SectionTitle
            eyebrow='PRODUCT ECOSYSTEM'
            title={
              <>
                TESTING <em>INFRASTRUCTURE</em>
              </>
            }
          />
          <FactoryPhotoGrid photos={[
            ['module-monitoring', 'Digital module inspection station'],
            ['module-inspection', 'Visual inspection on the production line'],
            ['module-sorting', 'Finished modules at the sorting station']
          ]} />
          <div className='neo-test-grid'>
            {[
              ['EL Tester', 'ELECTROLUMINESCENCE'],
              ['Flash Tester', 'POWER TESTING'],
              ['Hi-pot Tester', 'INSULATION TESTING']
            ].map(([name, label], i) => (
              <div className='neo-test-card neo-reveal' key={name}>
                <span>{`0${i + 1}`}</span>
                <ShieldCheck size={50} strokeWidth={1.2} />
                <h3>{name}</h3>
                <small>{label}</small>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className='neo-section'>
        <div className='neo-container'>
          <SectionTitle
            eyebrow='PRODUCT ECOSYSTEM'
            title={
              <>
                DESIGNED FOR <em>INDIAN CONDITIONS</em>
              </>
            }
            description='Our Bifacial N-TOPCon G12R is built to perform across rooftop, commercial, and utility-scale installations.'
          />
          <div className='neo-core-grid'>
            {[
              'Heat & Humidity Resistance',
              'Dust & Sand Resistance',
              'Humidity & PID Resistance',
              'Corrosion Resistance',
              'High Wind Load Endurance',
              'Salinity Resistance'
            ].map((t, i) => (
              <div className='neo-core-card neo-reveal' key={t}>
                <span>0{i + 1}</span>
                <h3>{t}</h3>
                <ShieldCheck size={22} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <ComplianceSection />
      <InviteBlock
        title='Built With Precision. Engineered To Perform.'
        text='Experience the power of advanced manufacturing and trusted technology.'
        button='Get a Quote'
      />
    </ScrollMotion>
  )
}

export function WhyPage () {
  return (
    <ScrollMotion>
      <PageBanner
        eyebrow='THE SLR PHILOSOPHY'
        title={
          <>
            SUSTAINABILITY.
            <br />
            LONGEVITY.
            <br />
            <em>RELIABILITY.</em>
          </>
        }
        desc='The philosophy behind every module — clean energy, long-term performance and trusted manufacturing.'
        aside='WHY / SLR'
      />
      <section className='neo-section'>
        <div className='neo-container'>
          <SectionTitle
            eyebrow='WHY SLR EXISTS'
            title={
              <>
                THE PHILOSOPHY BEHIND <em>EVERY MODULE</em>
              </>
            }
          />
          <ValueCards />
        </div>
      </section>
      <section className='neo-section neo-why'>
        <div className='neo-container neo-mission-grid'>
          <div className='neo-mission-card neo-reveal'>
            <Kicker>OUR MISSION</Kicker>
            <h3>Performance that creates value.</h3>
            <p>
              To manufacture high-performance solar modules using advanced
              technology, uncompromising quality control, and a customer-first
              approach ensuring every SLR panel delivers consistent value
              throughout its lifetime.
            </p>
          </div>
          <div className='neo-mission-card neo-reveal'>
            <Kicker>OUR VISION</Kicker>
            <h3>Progress built to last.</h3>
            <p>
              To become one of India’s most trusted solar manufacturers known
              for reliability, engineering precision, and a sustainable approach
              that accelerates the transition to renewable energy on a global
              scale.
            </p>
          </div>
        </div>
      </section>
      <InviteBlock />
    </ScrollMotion>
  )
}

export function TeamPage () {
  return (
    <ScrollMotion>
      <PageBanner
        eyebrow='THE PEOPLE BEHIND SLR'
        title={
          <>
            LEADERSHIP <em>TEAM.</em>
          </>
        }
        desc='The experts behind your solutions.'
        aside='PEOPLE / PURPOSE'
      />
      <section className='neo-section'>
        <div className='neo-container'>
          <SectionTitle
            eyebrow='THE PEOPLE BEHIND SLR'
            title={
              <>
                THE EXPERTS BEHIND <em>YOUR SOLUTIONS.</em>
              </>
            }
          />
          <div className='neo-leadership-grid'>
            {leadership.map(([name, role], i) => (
              <div className='neo-person neo-reveal' key={name}>
                <span className='neo-person__arc' aria-hidden='true' />
                <span className='neo-person__avatar' style={{overflow:'hidden'}}>
                  <img src={'/images/team/' + teamProfiles[name].slug + '.png'}
                    alt={name} loading='lazy' style={{width:'100%', height:'100%', borderRadius:'50%', objectFit:'cover', objectPosition:'center 25%'}} />
                </span>
                <span className='neo-label'>
                  {String(i + 1).padStart(2, '0')} / LEADERSHIP
                </span>
                <h3>{name}</h3>
                <p>{role}</p>
                <p style={{marginTop: 12}}>{teamProfiles[name].bio || profiles[teamProfiles[name].slug].intro.split(/(?<=[.!?])\s+/).slice(0, 1).join(' ')}</p>
                <p style={{marginTop: 16}}>
                  <Link to={'/our-team/' + teamProfiles[name].slug}>Read full profile ↗</Link>
                  {teamProfiles[name].linkedin && <> · <a href={teamProfiles[name].linkedin} target='_blank' rel='noreferrer'>LinkedIn ↗</a></>}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <InviteBlock />
    </ScrollMotion>
  )
}

export function BlogPage () {
  return (
    <ScrollMotion>
      <PageBanner
        eyebrow='BLOG / INDUSTRY INTELLIGENCE'
        title={
          <>
            Insights for a <em>sustainable future.</em>
          </>
        }
        desc='Explore tips, trends, and innovations in solar technology to inspire your journey toward a greener world.'
        aside='FIELD / INSIGHTS'
      />
      <section className='neo-section'>
        <div className='neo-container'>
          <SectionTitle
            eyebrow='THE JOURNAL'
            title={
              <>
                LATEST <em>INSIGHTS</em>
              </>
            }
          />
          <Insights limit={blogs.length} />
        </div>
      </section>
      <InviteBlock />
    </ScrollMotion>
  )
}

export function ContactPage () {
  const [form, setForm] = useState({
    first: '',
    last: '',
    email: '',
    phone: '',
    message: ''
  })
  const body = useMemo(
    () =>
      `First Name: ${form.first}\nLast Name: ${form.last}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nMessage:\n${form.message}`,
    [form]
  )
  const onSubmit = event => {
    event.preventDefault()
    const url = `mailto:info@slrsolar.in?subject=${encodeURIComponent(
      `SLR Solar enquiry from ${form.first}`
    )}&body=${encodeURIComponent(body)}`
    window.location.href = url
  }
  return (
    <ScrollMotion>
      <PageBanner
        eyebrow="CONTACT US / LET'S CONNECT"
        title={
          <>
            Connect with us to drive <em>green success.</em>
          </>
        }
        desc="Our team is here to support your sustainable goals. Whether you have questions, need assistance, or want to collaborate, we're ready to help you take the next step toward a greener future."
        aside='CONNECT / SLR'
      />
      <section className='neo-section neo-contact'>
        <div className='neo-container neo-contact-grid'>
          <div className='neo-contact-details neo-reveal'>
            <div className='neo-contact-orbit' aria-hidden='true'>
              <i />
              <i />
              <i />
            </div>
            <SectionTitle
              eyebrow='GET IN TOUCH'
              title={
                <>
                  LET'S BUILD <em>TOGETHER.</em>
                </>
              }
            />
            <a href='mailto:info@slrsolar.in'>
              <Mail size={22} />
              <span>
                <small>Email us</small>
                <strong>info@slrsolar.in</strong>
              </span>
              <ArrowUpRight size={18} />
            </a>
            <a href='tel:+919216047609'>
              <Phone size={22} />
              <span>
                <small>Call Support</small>
                <strong>+91 9216047609</strong>
              </span>
              <ArrowUpRight size={18} />
            </a>
            <div className='neo-address'>
              <MapPin size={22} />
              <span>
                <small>Registered & Corporate Office</small>
                <strong>
                  Khasra No. 653/156, 157, 655/156, 790/654, 792/656, 793/656,
                  794/657, 795/657, 796/658, 797/658, NH-8, Jaipur Highway,
                  Kishangarh, Bargaon, Ajmer, Rajasthan - 305816
                </strong>
              </span>
            </div>
          </div>
          <form className='neo-contact-form neo-reveal' onSubmit={onSubmit}>
            <span className='neo-label'>PARTNER WITH US</span>
            <h2>Send us a message</h2>
            <div className='neo-form-grid'>
              <label>
                First Name*
                <input
                  required
                  autoComplete='given-name'
                  placeholder='First Name'
                  value={form.first}
                  onChange={e => setForm({ ...form, first: e.target.value })}
                />
              </label>
              <label>
                Last Name
                <input
                  autoComplete='family-name'
                  placeholder='Last Name'
                  value={form.last}
                  onChange={e => setForm({ ...form, last: e.target.value })}
                />
              </label>
              <label>
                Your Email*
                <input
                  type='email'
                  required
                  autoComplete='email'
                  placeholder='yourname@gmail.com'
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                />
              </label>
              <label>
                Your Phone
                <input
                  type='tel'
                  autoComplete='tel'
                  placeholder='+91 xxxxx xxxxx'
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                />
              </label>
            </div>
            <label>
              Message*
              <textarea
                rows='6'
                required
                placeholder='Tell us about your project'
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
              />
            </label>
            <button type='submit' className='neo-button'>
              Submit <ArrowUpRight size={18} />
            </button>
            <p className='neo-form-note'>
              Opens your email app with the completed message. To submit
              directly from the website, connect your own form backend.
            </p>
          </form>
        </div>
      </section>
    </ScrollMotion>
  )
}

const partnerBenefits = [
  ['Quality Product', 'Automated manufacturing of bifacial N-TOPCon G12R solar modules, with 100% electroluminescence inspection as part of quality control.'],
  ['Reliable Supply', 'Our Kishangarh manufacturing facility has 1,020 MW annual capacity. Discuss your project volumes and delivery schedule with our team.'],
  ['Technical Support', 'Get assistance with module selection, system requirements and after-sales product support.'],
  ['Margin Clarity', 'Discuss pricing, commercial terms and supply requirements before placing an order.']
]

export function PartnerPage () {
  const submit = event => {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const body = [...fields.entries()].map(([name, value]) => name + ': ' + value).join('\n')
    window.location.href = 'mailto:info@slrsolar.in?subject=' + encodeURIComponent('SLR Solar partner enquiry') + '&body=' + encodeURIComponent(body)
  }
  return (
    <ScrollMotion>
      <PageBanner eyebrow='PARTNER WITH US' title={<>Grow your solar business <em>with SLR.</em></>} desc='For EPCs, OEMs, distributors and channel partners seeking a reliable Indian solar module manufacturer.' aside='PARTNERSHIPS / SLR'/>
      <section className='neo-section'>
        <div className='neo-container'>
          <SectionTitle eyebrow='PARTNER BENEFITS' title={<>Why partner <em>with us?</em></>}/>
          <HomeContentCards items={partnerBenefits}/>
        </div>
      </section>
      <section className='neo-section neo-contact' id='partner-enquiry'>
        <div className='neo-container neo-contact-grid'>
          <div className='neo-contact-details neo-reveal'>
            <SectionTitle eyebrow='WORK WITH SLR' title={<>Register your <em>interest.</em></>} description='Tell us about your company, project needs and expected volume. Our team can discuss availability, commercial terms and minimum order requirements with you.'/>
            <a href='mailto:info@slrsolar.in'><Mail size={22}/><span><small>Email us</small><strong>info@slrsolar.in</strong></span><ArrowUpRight size={18}/></a>
            <a href='tel:+919216047609'><Phone size={22}/><span><small>Call us</small><strong>+91 9216047609</strong></span><ArrowUpRight size={18}/></a>
            <div className='neo-address'><MapPin size={22}/><span><small>Registered & Corporate Office</small><strong>NH-8, Jaipur Highway, Bargaon, Kishangarh, Ajmer, Rajasthan - 305816</strong></span></div>
          </div>
          <form className='neo-contact-form neo-reveal' onSubmit={submit}>
            <span className='neo-label'>PARTNER ENQUIRY</span>
            <h2>Register Interest</h2>
            <div className='neo-form-grid'>
              <label>Company Name*<input name='Company name' required autoComplete='organization' placeholder='Company name'/></label>
              <label>Contact Person*<input name='Contact person' autoComplete='name' required placeholder='Full name'/></label>
              <label>Email*<input name='Email' type='email' required autoComplete='email' placeholder='Email address'/></label>
              <label>Phone*<input name='Phone' type='tel' required autoComplete='tel' placeholder='Phone number'/></label>
              <label>State*<input name='State' required autoComplete='address-level1' placeholder='State'/></label>
              <label>City*<input name='City' required autoComplete='address-level2' placeholder='City'/></label>
              <label>Partner Type*<input name='Partner type' list='slr-partner-types' required placeholder='Select or enter partner type'/><datalist id='slr-partner-types'>{['EPC','OEM','Distributor','Channel Partner'].map(type => <option key={type} value={type}/>)}</datalist></label>
              <label>Expected Monthly Volume (kW)<input name='Monthly volume (kW)' type='number' min='0' placeholder='Monthly volume'/></label>
              <label>Years in Solar<input name='Years in solar' type='number' min='0' placeholder='Years of experience'/></label>
            </div>
            <label>Additional Notes<textarea rows='5' name='Additional notes' placeholder='Tell us about your requirements'/></label>
            <button className='neo-button' type='submit'>Register Interest <ArrowUpRight size={18}/></button>
            <p className='neo-form-note'>Opens your email app with the completed enquiry. Direct submission requires a form backend.</p>
          </form>
        </div>
      </section>
    </ScrollMotion>
  )
}

const regulatoryTabs = ['Overview', 'CSR', 'Annual Return', 'Notices & Filings']
const corporateDetails = [
  ['Company name', 'SLR Solar Pvt. Ltd.'],
  ['CIN', 'U27900RJ2025PTC104276'],
  ['Registered and corporate office', 'NH-8, Jaipur Highway, Bargaon, Kishangarh, Ajmer, Rajasthan - 305816'],
  ['Telephone', '+91-9216047609'],
  ['Email', 'info@slrsolar.in'],
]
export function RegulatoryPage () {
  const [tab, setTab] = useState('Overview')
  return (
    <ScrollMotion>
      <PageBanner eyebrow='CORPORATE GOVERNANCE' title={<>Regulatory <em>Updates.</em></>} desc='Corporate information, statutory disclosures and governance documents for SLR Solar Pvt. Ltd.' aside='TRANSPARENCY / SLR'/>
      <section className='neo-section neo-specifications'>
        <div className='neo-container'>
          <SectionTitle eyebrow='STATUTORY DISCLOSURES' title={<>Company <em>Information.</em></>} description='Corporate particulars published in connection with Section 12 of the Companies Act, 2013 and Rule 26 of the Companies (Incorporation) Rules, 2014.'/>
          <ContentTabs name='Regulatory disclosures' labels={regulatoryTabs} selected={tab} onSelect={setTab}/>
          <div role='tabpanel' aria-label={tab}>
            {tab === 'Overview' && <div className='neo-spec-table'>
              {corporateDetails.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
              <div><span>Grievance contact</span><strong><a href='mailto:info@slrsolar.in'>info@slrsolar.in</a> · <a href='tel:+919216047609'>+91-9216047609</a></strong></div>
            </div>}
            {tab === 'CSR' && <>
              <SectionTitle eyebrow='CORPORATE SOCIAL RESPONSIBILITY' title={<>CSR <em>focus areas.</em></>} description='The company’s published CSR information identifies the following areas of focus.'/>
              <HomeContentCards items={[
                ['Education and Skills', 'Education, vocational training and skills development.'],
                ['Health and Sanitation', 'Healthcare, sanitation and community well-being.'],
                ['Rural Development', 'Support for community and rural development.'],
                ['Environmental Sustainability', 'Sustainability initiatives and renewable energy access.'],
                ['Governance and Monitoring', 'Oversight and monitoring of CSR activities.']
              ]}/>
              <p>No confirmed CSR committee names, project list or policy PDF have been published here. For further information, contact SLR Solar.</p>
              <Action to='/contact-us' outline>Contact SLR Solar</Action>
            </>}
            {tab === 'Annual Return' && <div className='neo-spec-table'><div><span>Financial Year 2025–26 · Annual Return</span><strong><a href='/docs/SLR_Annual_Return_FY_2025-26.pdf' target='_blank' rel='noreferrer'>View document ↗</a></strong></div></div>}
            {tab === 'Notices & Filings' && <div className='neo-spec-table'><div><span>24 September 2026 · Notice of 1st Annual General Meeting</span><strong><a href='/docs/SLR_AGM_Notice_2026.pdf' target='_blank' rel='noreferrer'>View notice ↗</a></strong></div></div>}
          </div>
        </div>
      </section>
    </ScrollMotion>
  )
}

export function ClientsPage () {
  return <ScrollMotion>
    <PageBanner eyebrow='OUR CLIENTS' title={<>They trust <em>us.</em></>} desc='Work with SLR Solar for your solar module supply requirements.' aside='CLIENTS / SLR'/>
    <InviteBlock title='Work with SLR Solar' text='Connect with our team to discuss your projects and supply requirements.' button='Request Quote' secondaryButton='Partner With Us'/>
  </ScrollMotion>
}

export function BlogArticlePage () {
  const { slug } = useParams()
  const article = Object.hasOwn(articles, slug) ? articles[slug] : null
  if (!article) return <NotFoundPage />
  return <ScrollMotion key={slug}>
    <PageBanner eyebrow='THE SOLAR JOURNAL / SLR' title={article.title} desc={article.date} aside='FIELD / INSIGHTS'/>
    <section className='neo-section'>
      <div className='neo-container neo-local-reading'>
        <Action to='/blog' outline>All Articles</Action>
        <p className='neo-local-article'>Published on {article.date}. For current module specifications, see the <Link to='/products'>Product page</Link> and <a href={PDF_URL}>official datasheet</a>.</p>
        {article.image && <img className='neo-local-article-image' src={article.image} alt={article.title}/>}
        {/* Static content migrated from the company website, with only safe text and formatting tags. */}
        <article className='neo-local-article' dangerouslySetInnerHTML={{__html: article.html}}/>
        <Action to='/blog' outline>Back to Blog</Action>
      </div>
    </section>
    <InviteBlock />
  </ScrollMotion>
}

export function TeamProfilePage () {
  const { slug } = useParams()
  const member = leadership.find(([name]) => teamProfiles[name].slug === slug)
  const profile = Object.hasOwn(profiles, slug) ? profiles[slug] : null
  if (!member || !profile) return <NotFoundPage/>
  const [name, role] = member
  return <ScrollMotion key={slug}>
    <PageBanner eyebrow='THE PEOPLE BEHIND SLR' title={name} desc={role} aside='PEOPLE / PURPOSE'/>
    <section className='neo-section'>
      <div className='neo-container neo-local-reading'>
        <Action to='/our-team' outline>All Leadership</Action>
        <div className='neo-local-profile'>
          <img src={'/images/team/'+slug+'.png'} alt={name}/>
          <div className='neo-local-article'>
            <h2>{name}</h2><p><strong>{role}</strong></p><p>{profile.intro}</p>
            {teamProfiles[name].linkedin && <Action external to={teamProfiles[name].linkedin} outline>LinkedIn</Action>}
          </div>
        </div>
        <article className='neo-local-article'>
          <h2>Career Journey</h2>
          <ul>{profile.career.map((line,i)=><li key={i}>{line}</li>)}</ul>
          <h2>Experience and Expertise</h2>
          <ul>{profile.expertise.map((line,i)=><li key={i}>{line}</li>)}</ul>
          <h2>Role at SLR Solar</h2>
          {profile.role.map((line,i)=><p key={i}>{line}</p>)}
        </article>
      </div>
    </section>
    <InviteBlock />
  </ScrollMotion>
}

export function FactoryVideoPage () {
  return <ScrollMotion>
    <PageBanner eyebrow='MANUFACTURING / SLR SOLAR' title={<>Inside the <em>SLR factory.</em></>} desc='SLR Factory & Manufacturing Process' aside='KISHANGARH / INDIA'/>
    <section className='neo-section'><div className='neo-container neo-local-reading'>
      <video className='neo-local-video' controls playsInline preload='metadata' src='/videos/SLR_Factory.mp4'>Your browser does not support video playback.</video>
      <Action to='/manufacturing' outline>Explore Manufacturing</Action>
    </div></section>
    <InviteBlock />
  </ScrollMotion>
}

export function ExhibitionPage () {
  return <ScrollMotion>
    <PageBanner eyebrow='EVENT ARCHIVE / REI EXPO 2026' title={<>REI Expo <em>2026.</em></>} desc='22–24 October 2026 · India Expo Mart, Greater Noida · Hall 9, Booth B-63' aside='EVENTS / SLR'/>
    <section className='neo-section'><div className='neo-container neo-local-reading'>
      <article className='neo-local-article'>
        <h2>SLR Solar at REI Expo 2026</h2>
        <p>SLR Solar announced plans to showcase its KiranVolt Bifacial N-TOPCon G12R platform and manufacturing capabilities at REI Expo 2026. The exhibition dates have passed.</p>
        <h2>What visitors could discuss</h2>
        <ul>{['Module requirements','EPC partnerships','OEM','Distribution','Project and institutional requirements'].map(t=><li key={t}>{t}</li>)}</ul>
        <h2>Bring your site</h2><p>Project drawings, yield estimates, sample BOQ formats and technical discussions were part of the booth programme.</p>
        <h2>KiranVolt</h2><p>132 half-cut cells, dual-glass construction, 610–635 Wp, up to 23.5% efficiency. View our current product specification.</p>
      </article>
      <div className='neo-button-group'><Action to='/products'>View Product</Action><Action to='/partner-with-us' outline>Partner With Us</Action></div>
    </div></section>
    <InviteBlock />
  </ScrollMotion>
}

export function NotFoundPage () {
  return <ScrollMotion>
    <PageBanner eyebrow='SLR SOLAR / 404' title={<>Page not <em>found.</em></>} desc='The page you are looking for is unavailable.'/>
    <section className='neo-section'><div className='neo-container neo-button-group'><Action to='/'>Return Home</Action><Action to='/contact-us' outline>Contact Us</Action></div></section>
  </ScrollMotion>
}
