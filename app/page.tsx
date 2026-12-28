import {
  ArrowIcon,
  CheckIcon,
  GlobeIcon,
  JaggedMapLogo,
  LinkedInIcon,
  MailIcon,
  PinIcon,
} from "@/components/icons";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <span className="kicker">
                <span className="dot" />
                AI Engineering Leader · UAE
              </span>
              <h1>
                Engineering leader for AI that ships in <span className="serif">production</span>.
              </h1>
              <p className="lede">
                Head of Engineering leading a 50+ person global organization building an AI-first modular ERP platform and
                AI-native enterprise SaaS products for multiple enterprise clients. <strong>20+ years</strong> scaling
                engineering organizations, owning budgets and P&amp;L, and taking GenAI, RAG and agentic AI from prototype
                to production.
              </p>
              <div className="hero-cta">
                <a className="btn primary" href={site.linkedin} target="_blank" rel="noopener noreferrer">
                  <LinkedInIcon />
                  Connect on LinkedIn
                </a>
                <a className="btn ghost" href={`mailto:${site.email}`}>
                  <MailIcon />
                  Email Vevek
                </a>
              </div>
              <div className="hero-meta">
                <span>
                  <PinIcon />
                  Based in UAE
                </span>
                <span>
                  <GlobeIcon />
                  Global, distributed teams
                </span>
              </div>
            </div>
            <div className="portrait">
              <div className="frame">
                <picture>
                  <source srcSet="/images/vevek-portrait-4x5.webp" type="image/webp" />
                  <img src="/images/vevek-portrait-4x5.jpg" alt="Vevek Pandian, AI engineering leader" width={1003} height={1254} />
                </picture>
              </div>
              <div className="cap">
                <div>
                  <div className="n">Vevek Pandian</div>
                  <div className="r">Head of Engineering · UAE</div>
                </div>
                <span className="tag">Author, Jagged Map</span>
              </div>
            </div>
          </div>
        </section>

        <div className="stats">
          <div className="wrap stats-grid">
            <div className="stat">
              <div className="num">20+</div>
              <div className="lbl">Years in engineering</div>
              <div className="src">Scaling global teams and enterprise products</div>
            </div>
            <div className="stat">
              <div className="num">60+</div>
              <div className="lbl">Engineers scaled</div>
              <div className="src">Distributed organization across Europe and India</div>
            </div>
            <div className="stat">
              <div className="num">$5M+</div>
              <div className="lbl">Budgets with full P&amp;L</div>
              <div className="src">Multi-year engineering and AI investment</div>
            </div>
            <div className="stat">
              <div className="num">100+</div>
              <div className="lbl">Countries at enterprise scale</div>
              <div className="src">Global mobility platform fulfillment</div>
            </div>
          </div>
        </div>

        <section className="s" id="leadership">
          <div className="wrap">
            <div className="shead">
              <div>
                <span className="kicker">Leadership</span>
                <h2>Where I lead</h2>
              </div>
              <p>
                Set the AI and technology direction, build the organization that can deliver it, and keep architecture
                tied to business outcomes.
              </p>
            </div>
            <div className="pillars">
              <div className="card pillar">
                <span className="idx">01</span>
                <div className="icon-box blue">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
                    <circle cx="12" cy="12" r="3.5" />
                  </svg>
                </div>
                <h3>AI engineering strategy and production</h3>
                <p>
                  Taking GenAI, LLM, RAG and agentic capabilities from prototype to production, with evaluation,
                  guardrails and cost control built in.
                </p>
                <ul>
                  <li>
                    <CheckIcon />
                    GenAI assistants inside core ERP workflows
                  </li>
                  <li>
                    <CheckIcon />
                    RAG and agentic Q&amp;A over operational data
                  </li>
                  <li>
                    <CheckIcon />
                    Predictive ML and AI-native engineering
                  </li>
                </ul>
              </div>
              <div className="card pillar">
                <span className="idx">02</span>
                <div className="icon-box">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="8" r="3.2" />
                    <path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
                    <circle cx="17" cy="9" r="2.5" />
                    <path d="M16 14.2c2.4.2 4 1.9 4.5 4.8" />
                  </svg>
                </div>
                <h3>Organization scaling and P&amp;L</h3>
                <p>
                  Building distributed organizations with manager layers, structured hiring, OKRs and career paths, and
                  owning the budget behind them.
                </p>
                <ul>
                  <li>
                    <CheckIcon />
                    50 to 60+ person distributed organizations
                  </li>
                  <li>
                    <CheckIcon />
                    $5M+ in budgets, full P&amp;L and build-vs-buy
                  </li>
                  <li>
                    <CheckIcon />
                    Multi-year roadmaps with CEOs and the C-suite
                  </li>
                </ul>
              </div>
              <div className="card pillar">
                <span className="idx">03</span>
                <div className="icon-box">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3z" />
                    <path d="M4 7.5 12 12l8-4.5M12 12v9" />
                  </svg>
                </div>
                <h3>AI governance, delivery and reliability</h3>
                <p>
                  Setting the standards that let AI teams ship with confidence: evaluation, guardrails, human review and
                  reliable delivery tied to business outcomes.
                </p>
                <ul>
                  <li>
                    <CheckIcon />
                    Governance aligned with Responsible AI, the EU AI Act and NIST AI RMF
                  </li>
                  <li>
                    <CheckIcon />
                    Delivery discipline, reliability and developer experience
                  </li>
                  <li>
                    <CheckIcon />
                    A 20% reduction in vehicle upselling through ML
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="s stone" id="ai">
          <div className="wrap">
            <div className="shead">
              <div>
                <span className="kicker">Selected work</span>
                <h2>AI in production, with outcomes</h2>
              </div>
              <p>Where AI has earned its place in real products: enterprise ERP, enterprise SaaS and global mobility.</p>
            </div>
            <div className="hl">
              <div className="hl-main">
                <div className="top">
                  <span className="pill blue">GenAI · RAG · Agentic AI</span>
                  <span className="org">Enterprise AI and ERP · 2024 to present</span>
                </div>
                <h3>AI-first ERP and enterprise SaaS, from prototype to production</h3>
                <p>
                  Set the AI engineering strategy across an AI-first modular ERP platform and AI-native enterprise SaaS
                  products serving multiple enterprise clients, and embedded GenAI automation, AI assistants and
                  data-driven insights into core ERP workflows. Shipped LLM features that generate training lessons and
                  quizzes, turn training material into audio briefings, and draft audit remarks.
                </p>
                <div className="chips">
                  <span className="chip">Generative AI</span>
                  <span className="chip">LLMs</span>
                  <span className="chip">RAG</span>
                  <span className="chip">Agentic workflows</span>
                  <span className="chip">Predictive ML</span>
                  <span className="chip">AI governance</span>
                </div>
                <div className="hl-metrics">
                  <div>
                    <div className="m">50+</div>
                    <div className="l">Person globally distributed organization</div>
                  </div>
                  <div>
                    <div className="m">$1M</div>
                    <div className="l">Annual engineering budget with full P&amp;L ownership</div>
                  </div>
                  <div>
                    <div className="m">GenAI</div>
                    <div className="l">Assistants, RAG and agentic workflows in production</div>
                  </div>
                </div>
              </div>
              <div className="hl-side">
                <div className="hl-card">
                  <div className="top">
                    <span className="pill">Machine learning</span>
                    <span className="org">Global mobility · 2019 to 2024</span>
                  </div>
                  <h3>ML demand-supply matching for rental vehicles</h3>
                  <p>
                    Spearheaded ML features that match rental vehicles to demand using historical reservation data and
                    precomputed vehicle scoring.
                  </p>
                  <div className="big-out">
                    <div className="m">20%</div>
                    <div className="l">Reduction in vehicle upselling, with improved vehicle utilization</div>
                  </div>
                </div>
                <div className="hl-card">
                  <div className="top">
                    <span className="pill">Responsible AI</span>
                    <span className="org">Enterprise AI and ERP</span>
                  </div>
                  <h3>AI governance that lets teams ship with confidence</h3>
                  <p>
                    Established governance covering LLM evaluation, guardrails, human-in-the-loop review, data privacy and
                    token cost management, aligned with Responsible AI principles, the EU AI Act and the NIST AI Risk
                    Management Framework.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="s" id="career">
          <div className="wrap">
            <div className="shead">
              <div>
                <span className="kicker">Career</span>
                <h2>A track record of building and scaling</h2>
              </div>
              <p>From engineer to engineering executive across the UAE, Saudi Arabia, India and the United States.</p>
            </div>
            <div className="career">
              <div className="role">
                <div className="when">
                  Apr 2024 to present
                  <span className="loc">UAE</span>
                </div>
                <div>
                  <h3>Head of Engineering</h3>
                  <div className="co">Enterprise AI and Modular ERP</div>
                  <p>
                    Leads engineering and AI for an AI-first modular ERP platform and AI-native enterprise SaaS products
                    serving multiple enterprise clients, delivered by a 50+ person globally distributed organization.
                  </p>
                </div>
                <div className="outs">
                  <span className="chip">50+ person organization</span>
                  <span className="chip">GenAI, RAG and agentic AI</span>
                  <span className="chip">$1M annual budget</span>
                </div>
              </div>
              <div className="role">
                <div className="when">
                  Nov 2019 to Mar 2024
                  <span className="loc">India and Europe</span>
                </div>
                <div>
                  <h3>Senior Engineering Manager</h3>
                  <div className="co">Global Mobility Platform</div>
                  <p>
                    Led the fulfillment engineering organization, from reservation through vehicle handover, for a global
                    mobility platform operating in 100+ countries.
                  </p>
                </div>
                <div className="outs">
                  <span className="chip">60+ engineers</span>
                  <span className="chip">$4M annual budget</span>
                  <span className="chip">30% higher engagement</span>
                </div>
              </div>
              <div className="role">
                <div className="when">
                  Aug 2016 to Oct 2019
                  <span className="loc">Saudi Arabia</span>
                </div>
                <div>
                  <h3>Head of Engineering</h3>
                  <div className="co">Multi-Domain SaaS and Payments</div>
                  <p>
                    Built the engineering function from the ground up and led development, QA and release for SaaS, web
                    and mobile products in fintech, e-commerce, healthcare, ERP and IoT.
                  </p>
                </div>
                <div className="outs">
                  <span className="chip">Built from zero</span>
                </div>
              </div>
              <div className="role earlier">
                <div className="when">
                  2005 to 2016
                  <span className="loc">United States and India</span>
                </div>
                <div>
                  <h3>Earlier Engineering Leadership</h3>
                  <div className="co">Financial Data, Identity and Enterprise Systems</div>
                  <p>
                    Grew from senior software engineer to team lead, technical architect and technical manager, building
                    the architecture and delivery foundations behind later executive roles.
                  </p>
                </div>
                <div className="outs">
                  <span className="chip">Technical Manager</span>
                  <span className="chip">Technical Architect</span>
                  <span className="chip">Team Lead</span>
                  <span className="chip">Senior Software Engineer</span>
                </div>
              </div>
            </div>
            <p className="career-note">
              Full employer chronology available on{" "}
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              .
            </p>
          </div>
        </section>

        <section className="s stone" id="writing">
          <div className="wrap tl">
            <div>
              <span className="kicker">Thought leadership</span>
              <h2 style={{ marginTop: 16 }}>Author of Jagged Map</h2>
              <p>
                My independent AI thought-leadership series and publication at JaggedMap.com. Practical analysis on where
                AI excels, where it fails, and how leaders and engineering teams build for both.
              </p>
              <div className="cta">
                <a className="btn dark" href={site.jaggedmap} target="_blank" rel="noopener noreferrer">
                  Visit JaggedMap.com <ArrowIcon />
                </a>
              </div>
            </div>
            <div className="tl-panel">
              <div className="tl-head">
                <div className="jm-brand">
                  <JaggedMapLogo />
                  <span className="n">Jagged Map</span>
                </div>
                <span className="jm-brand t">Where AI is brilliant. Where it breaks.</span>
              </div>
              <div className="tl-body">
                <p className="tl-quote">
                  Clear breakdowns of what AI can really do, task by task. Plain words, real tests, and every number
                  linked to its source.
                </p>
                <ul className="tl-list">
                  <li>
                    <span className="k">Home</span>
                    <span>JaggedMap.com, the home base for the series</span>
                  </li>
                  <li>
                    <span className="k">Focus</span>
                    <span>Where AI excels, where it fails, and how leaders build for both</span>
                  </li>
                  <li>
                    <span className="k">For</span>
                    <span>Leaders and engineering teams building with AI</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="s" id="education">
          <div className="wrap">
            <div className="shead">
              <div>
                <span className="kicker">Education</span>
                <h2>Engineering depth, business grounding</h2>
              </div>
              <p>Computer science, engineering and business analytics, completed across India and the United States.</p>
            </div>
            <div className="edu">
              <div className="card">
                <div className="deg">MBA · Business Analytics</div>
                <h3>Birla Institute of Technology and Science</h3>
                <div className="sch">BITS Pilani, India</div>
                <div className="yr">2022 to 2024</div>
              </div>
              <div className="card">
                <div className="deg">MS · Computer Science</div>
                <h3>The University of Texas at Arlington</h3>
                <div className="sch">United States</div>
                <div className="yr">2007 to 2009</div>
              </div>
              <div className="card">
                <div className="deg">BE · Electronics and Instrumentation</div>
                <h3>Birla Institute of Technology and Science</h3>
                <div className="sch">BITS Pilani, India</div>
                <div className="yr">2001 to 2005</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="contact" id="contact">
        <div className="wrap">
          <div className="contact-grid">
            <div>
              <span className="kicker">Contact</span>
              <h2 style={{ marginTop: 16 }}>Let us talk about your engineering and AI agenda.</h2>
              <p className="sub">
                For executive leadership conversations, AI engineering strategy, or advisory discussions, reach out
                directly.
              </p>
              <div className="cta">
                <a className="btn primary" href={`mailto:${site.email}`}>
                  Email Vevek
                </a>
                <a className="btn outline" href={site.linkedin} target="_blank" rel="noopener noreferrer">
                  Connect on LinkedIn
                </a>
              </div>
            </div>
            <div className="cinfo">
              <a href={`mailto:${site.email}`}>
                <span className="k">Email</span>
                <span className="v">{site.email}</span>
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                <span className="k">LinkedIn</span>
                <span className="v">linkedin.com/in/vevekpandian</span>
              </a>
              <div className="row">
                <span className="k">Location</span>
                <span className="v">United Arab Emirates</span>
              </div>
            </div>
          </div>
        </div>
        <div className="wordmark" aria-hidden="true">
          <span>VEVEK PANDIAN</span>
        </div>
      </footer>
    </>
  );
}
