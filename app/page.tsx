
const plans = [
  {
    name: "STARTER",
    price: "19",
    description: "For traders getting started.",
    features: [
      "PILAKO Matrix indicator",
      "TradingView access",
      "Standard updates",
      "Setup documentation",
    ],
  },
  {
    name: "PRO",
    price: "39",
    description: "For traders who want more.",
    popular: true,
    features: [
      "Everything in Starter",
      "Priority updates",
      "Advanced documentation",
      "Priority support",
      "Early feature access",
    ],
  },
  {
    name: "LIFETIME",
    price: "149",
    description: "One payment. Long-term access.",
    features: [
      "PILAKO Matrix access",
      "Lifetime indicator license",
      "12 months of updates",
      "Priority onboarding",
    ],
  },
];

const features = [
  {
    number: "01",
    icon: "◈",
    title: "Market Structure",
    description:
      "Identify meaningful market structure shifts and key price zones with a structured approach.",
  },
  {
    number: "02",
    icon: "⌁",
    title: "Smart Visualization",
    description:
      "A clean chart experience designed to help you focus on relevant market information.",
  },
  {
    number: "03",
    icon: "◎",
    title: "Risk Awareness",
    description:
      "Plan entries, stop losses and targets with a clearer view of your trading decisions.",
  },
  {
    number: "04",
    icon: "⌘",
    title: "TradingView Ready",
    description:
      "Access your indicator directly through TradingView after your license is approved.",
  },
];

function Logo() {
  return (
    <a className="brand" href="#home" aria-label="Pilako Matrix home">
      <span className="brand-symbol">P</span>
      <span className="brand-name">
        PILAKO<span>MATRIX</span>
      </span>
    </a>
  );
}

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <div className="nav-inner">
          <Logo />

          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#technology">Technology</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
          </div>

          <a className="nav-cta" href="#pricing">
            Get Access <Arrow />
          </a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="hero-glow" />

        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot" />
            INTRODUCING PILAKO MATRIX
          </div>

          <h1>
            SEE THE MARKET
            <br />
            <span>DIFFERENTLY.</span>
          </h1>

          <p className="hero-description">
            A structured TradingView indicator built to help traders
            visualize market behavior, identify important zones and
            approach decisions with greater clarity.
          </p>

          <div className="hero-actions">
            <a href="#pricing" className="button-primary">
              Explore Matrix <Arrow />
            </a>
            <a href="#technology" className="button-secondary">
              Discover the technology
            </a>
          </div>

          <div className="hero-proof">
            <span className="proof-line" />
            <span>TRADING INTELLIGENCE. REDEFINED.</span>
          </div>
        </div>

        <div className="visual-stage" aria-label="PILAKO Matrix 3D visual">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />

          <div className="matrix-core">
            <div className="core-top">PILAKO</div>
            <div className="core-main">M</div>
            <div className="core-bottom">MATRIX ENGINE</div>
            <div className="core-light" />
          </div>

          <div className="floating-card card-top">
            <span className="mini-label">MARKET STRUCTURE</span>
            <strong>INTELLIGENCE</strong>
            <span className="mini-green">● SYSTEM READY</span>
          </div>

          <div className="floating-card card-bottom">
            <span className="mini-label">DESIGNED FOR</span>
            <strong>TRADINGVIEW</strong>
            <span className="mini-green">PINE SCRIPT V6</span>
          </div>

          <div className="visual-ring" />
        </div>

        <div className="hero-bottom">
          <span>BUILT FOR STRUCTURE</span>
          <span className="hero-bottom-center">PILAKO / 001</span>
          <span>POWERED BY PRECISION</span>
        </div>
      </section>

      <section className="ticker">
        <div className="ticker-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>
              MARKET STRUCTURE <b>✳</b> SMART VISUALIZATION <b>✳</b>
              TRADING INTELLIGENCE <b>✳</b> PINE SCRIPT V6 <b>✳</b>
              MARKET STRUCTURE <b>✳</b>
            </span>
          ))}
        </div>
      </section>

      <section className="section features-section" id="features">
        <div className="section-heading">
          <div className="eyebrow">
            <span className="status-dot" /> THE MATRIX ADVANTAGE
          </div>
          <h2>
            MORE THAN AN
            <br />
            <span>INDICATOR.</span>
          </h2>
          <p>
            A visual trading tool designed around clarity, structure
            and a more disciplined trading workflow.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <div className="feature-top">
                <span className="feature-icon">{feature.icon}</span>
                <span className="feature-number">{feature.number}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <div className="feature-line" />
            </article>
          ))}
        </div>
      </section>

      <section className="technology-section" id="technology">
        <div className="technology-visual">
          <div className="tech-glow" />
          <div className="tech-window">
            <div className="window-header">
              <span />
              <span />
              <span />
              <small>PILAKO / MATRIX ENGINE</small>
            </div>

            <div className="chart-art">
              <div className="chart-grid" />
              <div className="chart-zone zone-a">DEMAND ZONE</div>
              <div className="chart-zone zone-b">SUPPLY ZONE</div>
              <svg
                viewBox="0 0 600 280"
                className="chart-line"
                fill="none"
                role="img"
                aria-label="Illustrative market structure chart"
              >
                <defs>
                  <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#087c61" />
                    <stop offset="100%" stopColor="#40ffd0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 210 L42 184 L68 196 L100 125 L130 146 L164 100 L192 135 L226 85 L260 118 L294 65 L325 100 L360 45 L395 90 L430 55 L462 82 L500 30 L530 57 L570 18 L600 32"
                  stroke="url(#lineGradient)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="chart-caption">
                <span>ILLUSTRATIVE VISUAL</span>
                <span>MARKET DATA NOT LIVE</span>
              </div>
            </div>
          </div>
        </div>

        <div className="technology-copy">
          <div className="eyebrow">
            <span className="status-dot" /> BUILT WITH PURPOSE
          </div>
          <h2>
            CLARITY IN
            <br />
            EVERY <span>MOVE.</span>
          </h2>
          <p>
            PILAKO Matrix brings its trading logic into a focused visual
            environment. Its purpose is simple: help you interpret
            information without unnecessary chart clutter.
          </p>
          <ul className="tech-list">
            <li><span>✓</span> Pine Script v6 technology</li>
            <li><span>✓</span> TradingView integration</li>
            <li><span>✓</span> Structured visual analysis</li>
            <li><span>✓</span> Product updates and improvements</li>
          </ul>
          <a href="#pricing" className="text-link">
            Discover the plans <Arrow />
          </a>
        </div>
      </section>

      <section className="stats-section">
        <div>
          <span className="stat-number">01</span>
          <span className="stat-label">FOCUSED PRODUCT</span>
        </div>
        <div>
          <span className="stat-number">V6</span>
          <span className="stat-label">PINE SCRIPT</span>
        </div>
        <div>
          <span className="stat-number">24/7</span>
          <span className="stat-label">DIGITAL ACCESS</span>
        </div>
        <div>
          <span className="stat-number">∞</span>
          <span className="stat-label">ROOM TO IMPROVE</span>
        </div>
      </section>

      <section className="section pricing-section" id="pricing">
        <div className="section-heading centered">
          <div className="eyebrow">
            <span className="status-dot" /> CHOOSE YOUR ACCESS
          </div>
          <h2>
            YOUR NEXT STEP.
            <br />
            <span>YOUR MATRIX.</span>
          </h2>
          <p>
            Choose the license that fits your needs. All plans are
            subject to the final license and access terms.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan) => (
            <article
              className={`price-card ${plan.popular ? "popular" : ""}`}
              key={plan.name}
            >
              {plan.popular && (
                <div className="popular-label">MOST POPULAR</div>
              )}
              <div className="plan-name">{plan.name}</div>
              <p className="plan-description">{plan.description}</p>
              <div className="price">
                <span>$</span>{plan.price}
                <small>{plan.name === "LIFETIME" ? " / once" : " / month"}</small>
              </div>
              <div className="plan-divider" />
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}><span>✓</span>{feature}</li>
                ))}
              </ul>
              <a
                className={plan.popular ? "button-primary full-button" : "button-secondary full-button"}
                href="mailto:hello@pilako.com?subject=PILAKO%20Matrix%20Access"
              >
                Request access <Arrow />
              </a>
            </article>
          ))}
        </div>
        <p className="pricing-note">
          Prices are proposed launch prices and are not active checkout offers yet.
        </p>
      </section>

      <section className="community-section">
        <div className="community-card">
          <div className="community-glow" />
          <div className="eyebrow">
            <span className="status-dot" /> THE PILAKO COMMUNITY
          </div>
          <h2>
            BE PART OF
            <br />
            <span>WHAT'S NEXT.</span>
          </h2>
          <p>
            Get product announcements, release notes and early access
            opportunities directly from PILAKO.
          </p>
          <a
            href="mailto:hello@pilako.com?subject=PILAKO%20Matrix%20Updates"
            className="button-primary"
          >
            Join the early-access list <Arrow />
          </a>
          <div className="community-orb">M</div>
        </div>
      </section>

      <section className="section testimonials-section">
        <div className="section-heading centered">
          <div className="eyebrow">
            <span className="status-dot" /> COMMUNITY FEEDBACK
          </div>
          <h2>
            BUILT TO EARN
            <br />
            <span>YOUR TRUST.</span>
          </h2>
          <p>
            Real customer feedback will be published here after
            verified users have tested PILAKO Matrix.
          </p>
        </div>
        <div className="feedback-placeholder">
          <span className="feedback-symbol">✳</span>
          <strong>YOUR EXPERIENCE MATTERS.</strong>
          <p>Verified user stories coming soon.</p>
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div className="section-heading">
          <div className="eyebrow">
            <span className="status-dot" /> NEED TO KNOW
          </div>
          <h2>
            FREQUENTLY
            <br />
            <span>ASKED.</span>
          </h2>
        </div>

        <div className="faq-list">
          <details>
            <summary>What is PILAKO Matrix?</summary>
            <p>
              PILAKO Matrix is a TradingView indicator built with Pine
              Script v6 to provide structured market visualizations.
            </p>
          </details>
          <details>
            <summary>Do I need TradingView?</summary>
            <p>
              Yes. The indicator is designed to be accessed through
              TradingView. A compatible account is required.
            </p>
          </details>
          <details>
            <summary>How do I receive access?</summary>
            <p>
              After the license and payment process is activated,
              access instructions will be sent to your registered email.
            </p>
          </details>
          <details>
            <summary>Does PILAKO guarantee profits?</summary>
            <p>
              No. PILAKO Matrix is a technical analysis tool, not
              financial advice. Trading involves risk and losses are possible.
            </p>
          </details>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-top">
          <div>
            <Logo />
            <p className="footer-description">
              Trading intelligence. Structured visualization.
              A clearer way to approach the market.
            </p>
          </div>
          <div className="footer-links">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
            <a href="mailto:hello@pilako.com">Contact</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} PILAKO. ALL RIGHTS RESERVED.</span>
          <span>DESIGNED FOR DISCIPLINED TRADERS.</span>
        </div>
        <p className="disclaimer">
          Trading involves substantial risk. Past performance does not
          guarantee future results. PILAKO does not provide investment
          advice or guarantee trading outcomes.
        </p>
      </footer>
    </main>
  );
}
