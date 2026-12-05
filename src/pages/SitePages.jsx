import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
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
  'https://framerusercontent.com/assets/DK7iUrdZNhIUDcIrg3RGdKICSmY.pdf'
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
const leadership = [
  ['Subhash Nawal', 'Promoter'],
  ['Chagan Yadav', 'Promotor & Director'],
  ['Lalit Agarwal', 'Promotor & Director'],
  ['Rajesh Kothari', 'Promotor & Director'],
  ['Kamal Yadav', 'Director'],
  ['Ankit Agarwal', 'CEO'],
  ['CA Ankita Agarwal', 'Head of Finance']
]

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
function ValueCards () {
  return (
    <div className='neo-values-grid'>
      {values.map(({ num, title, desc, icon: Icon }, i) => (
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
          <div className='neo-value-card__bottom'>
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
function FlowSteps () {
  const [active, setActive] = useState(0)
  const current = processDetails[active]
  const CurrentIcon = current.icon
  const stepNumber = String(active + 1).padStart(2, '0')
  const setRelativeStep = delta => {
    setActive(previous => (previous + delta + flow.length) % flow.length)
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
            <h3>{flow[active]}</h3>
            <strong className='slr-flow-summary'>{current.summary}</strong>
            <p>{current.detail}</p>
          </div>

          <div className='slr-flow-showcase__bottom'>
            <div className='slr-flow-progress' aria-label={`Stage ${active + 1} of ${flow.length}`}>
              <div className='slr-flow-progress__labels'>
                <span>PRODUCTION JOURNEY</span>
                <b>{stepNumber} / 08</b>
              </div>
              <div className='slr-flow-progress__track'>
                <span style={{ width: `${((active + 1) / flow.length) * 100}%` }} />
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
        {flow.map((title, index) => {
          const Icon = processDetails[index].icon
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
              <small>{processDetails[index].kicker}</small>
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
        <a
          className={`neo-insight neo-insight--${(i % 3) + 1} neo-reveal`}
          key={slug}
          href={`https://slrsolar.in/blog/${slug}`}
          target='_blank'
          rel='noreferrer'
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
        </a>
      ))}
    </div>
  )
}
function InviteBlock ({
  title = 'Have a Project in Mind?',
  text = 'Contact our experts for customized solar solutions.',
  button = 'Get in Touch'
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
        <Action to='/contact-us'>{button}</Action>
      </div>
    </section>
  )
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
              <strong>1 GW</strong>
              <span>MODULE CAPACITY</span>
            </div>
            <span className='neo-corner-label'>01 / ABOUT SLR</span>
          </div>
          <div className='neo-about-copy neo-reveal'>
            <Kicker>ABOUT SLR SOLAR</Kicker>
            <h2>
              POWERING
              <br />
              <em>PROGRESS</em>
              <br />
              WITH PURPOSE
            </h2>
            <p>
              SLR Solar is a next-generation solar PV module manufacturer
              committed to building a cleaner, more reliable energy future.
              Rooted in engineering excellence and guided by a long-term vision,
              we bring together advanced technology, rigorous testing, and
              responsible manufacturing to deliver solar modules that perform
              consistently.
            </p>
            <div className='neo-duo-metrics'>
              <div>
                <b>1 GW</b>
                <span>Module Capacity</span>
              </div>
              <div>
                <b>100%</b>
                <span>Automated Production</span>
              </div>
            </div>
            <Action to='/about-us'>About Us</Action>
          </div>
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
            <Kicker light>PRODUCT ECOSYSTEM / 01</Kicker>
            <h2>
              BIFACIAL
              <br />
              <em>N-TOPCon</em>
              <br />
              G12R
            </h2>
            <p>
              Next generation bifacial modules with N-TOPCon technology for
              maximum energy yield, reliability and long-term performance.
            </p>
            <div className='neo-product-micro-stats'>
              <div>
                <b>610–635</b>
                <small>Wp POWER RANGE</small>
              </div>
              <div>
                <b>23.51%</b>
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

      <section className='neo-section neo-manufacturing' id='manufacturing'>
        <div className='neo-container'>
          <SectionTitle
            eyebrow='MANUFACTURING / 02'
            title={
              <>
                Precision at <em>every stage.</em>
              </>
            }
            description='Our fully automated production lines ensure precise process control, minimal human intervention and exceptional product consistency.'
          />
          <div className='neo-manufacturing-feature neo-reveal'>
            <div className='neo-manufacturing-feature__left'>
              <span className='neo-label'>
                PRODUCTION LINE / FULLY AUTOMATED
              </span>
              <h3>Smart Automation for Consistent Excellence</h3>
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
          <FlowSteps />
        </div>
      </section>

      <section className='neo-section neo-why' id='why-slr'>
        <div className='neo-container'>
          <SectionTitle
            eyebrow='WHY SLR EXISTS / 03'
            title={
              <>
                The philosophy behind <em>every module.</em>
              </>
            }
            description='Sustainability. Longevity. Reliability.'
          />
          <ValueCards />
          <div className='neo-section-end neo-reveal'>
            <span>BUILT FOR TOMORROW. ENGINEERED TODAY.</span>
            <Action to='/why-slr'>Why SLR</Action>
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
      <InviteBlock
        title='Built With Precision. Engineered To Perform.'
        text='Experience the power of advanced manufacturing and trusted technology.'
        button='Get a Quote'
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
            POWERING PROGRESS <em>WITH PURPOSE.</em>
          </>
        }
        desc='SLR Solar is a next-generation solar PV module manufacturer committed to building a cleaner, more reliable energy future.'
        aside='ABOUT / SLR'
      />
      <section className='neo-section'>
        <div className='neo-container neo-about-layout neo-about-layout--inner'>
          <div className='neo-about-copy neo-reveal'>
            <Kicker>WHO WE ARE</Kicker>
            <h2>
              Built on <em>engineering excellence.</em>
            </h2>
            <p>
              Rooted in engineering excellence and guided by a long-term vision,
              we bring together advanced technology, rigorous testing, and
              responsible manufacturing to deliver solar modules that perform
              consistently.
            </p>
            <div className='neo-duo-metrics'>
              <div>
                <b>1 GW</b>
                <span>Module Capacity</span>
              </div>
              <div>
                <b>100%</b>
                <span>Automated Production</span>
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
      <section className='neo-section neo-why'>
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
      <section className='neo-section'>
        <div className='neo-container neo-mission-grid'>
          <div className='neo-mission-card neo-reveal'>
            <span className='neo-label'>01 / OUR MISSION</span>
            <h3>OUR MISSION</h3>
            <p>
              To manufacture high-performance solar modules using advanced
              technology, uncompromising quality control, and a customer-first
              approach ensuring every SLR panel delivers consistent value
              throughout its lifetime.
            </p>
          </div>
          <div className='neo-mission-card neo-reveal'>
            <span className='neo-label'>02 / OUR VISION</span>
            <h3>OUR VISION</h3>
            <p>
              To become one of India’s most trusted solar manufacturers known
              for reliability, engineering precision, and a sustainable approach
              that accelerates the transition to renewable energy on a global
              scale.
            </p>
          </div>
        </div>
      </section>
      <section className='neo-section neo-certifications'>
        <div className='neo-container'>
          <SectionTitle
            eyebrow='STANDARDS & COMPLIANCE'
            title={<>CERTIFICATIONS</>}
          />
          <div className='neo-certification-grid'>
            <div className='neo-cert-card neo-reveal'>
              <ShieldCheck size={35} />
              <h3>BIS Approved</h3>
              <span>Upto 650 W</span>
            </div>
            <div className='neo-cert-card neo-reveal'>
              <Shield size={35} />
              <h3>Standards</h3>
              <p>
                IS 14286 (PART 1/SEC 1): 2023
                <br />
                IEC 61215-1-1: 2021
                <br />
                IS/IEC 61730-1: 2023
                <br />
                IS/IEC 61730-2: 2023
              </p>
            </div>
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
                  LEADERSHIP <em>TEAM</em>
                </>
              }
            />
            <Action to='/our-team'>Meet The Team</Action>
          </div>
          <div className='neo-team-mini'>
            {leadership.slice(0, 4).map(([name, role], i) => (
              <div className='neo-team-mini__item neo-reveal' key={name}>
                <b>{String(i + 1).padStart(2, '0')}</b>
                <h3>{name}</h3>
                <span>{role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <InviteBlock />
    </ScrollMotion>
  )
}

export function ProductPage () {
  return (
    <ScrollMotion>
      <section className='neo-product-page-hero'>
        <div className='neo-container neo-product-page-hero__grid'>
          <div className='neo-product-page-hero__copy neo-reveal'>
            <Kicker light>PRODUCTS / SOLAR MODULES</Kicker>
            <h1>
              BIFACIAL
              <br />
              <em>N-TOPCon</em>
              <br />
              G12R
            </h1>
            <p>
              Next generation bifacial modules with N-TOPCon technology for
              maximum energy yield, reliability and long-term performance.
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
          <div className='neo-spec-tabs'>
            <span className='active'>Electrical</span>
            <a href={PDF_URL} target='_blank' rel='noreferrer'>
              Mechanical <ArrowUpRight size={13} />
            </a>
            <a href={PDF_URL} target='_blank' rel='noreferrer'>
              Temperature <ArrowUpRight size={13} />
            </a>
            <a href={PDF_URL} target='_blank' rel='noreferrer'>
              Packing <ArrowUpRight size={13} />
            </a>
          </div>
          <div className='neo-spec-table'>
            {electricalSpecs.map(([label, value]) => (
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
              <strong>1 GW</strong>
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
            <div
              className='neo-automation-art'
              aria-label='Abstract illustration of an automated solar module production line'
            >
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
                <span className='neo-person__avatar' aria-hidden='true'>
                  {name
                    .split(' ')
                    .filter(part => part.toLowerCase() !== 'ca')
                    .map(p => p[0])
                    .slice(0, 2)
                    .join('')}
                </span>
                <span className='neo-label'>
                  {String(i + 1).padStart(2, '0')} / LEADERSHIP
                </span>
                <h3>{name}</h3>
                <p>{role}</p>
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
