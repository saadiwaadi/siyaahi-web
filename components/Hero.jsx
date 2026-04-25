export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-smoke" />
      <div className="hero-bg-text">SIYAAHI</div>

      <div className="hero-left">
        <p className="hero-eyebrow">— Design-first expression / Est. 2025</p>
        <h1 className="hero-headline">
          Things that carry<br />
          a thought,<br />
          not just<br />
          <em>fill space.</em>
        </h1>
        <p className="hero-sub">
          Stickers, posters, and prints for the ones who don&apos;t want obvious
          things.
        </p>
        <div className="hero-cta">
          <a href="#shop" className="btn-primary">Shop Stickers</a>
          <a href="#about" className="btn-ghost">Our language</a>
        </div>
      </div>

      <div className="hero-right">
        {/* Smaller card */}
        <div className="hero-sticker">
          <div className="hero-sticker-sm">
            <div className="sticker-art">
              <svg viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="40" r="22" stroke="#f0ede6" strokeWidth="0.5" opacity="0.6"/>
                <path d="M28 40 Q50 80 72 40" stroke="#c9b99a" strokeWidth="0.5" fill="none" opacity="0.5"/>
                <line x1="50" y1="18" x2="50" y2="100" stroke="#f0ede6" strokeWidth="0.3" opacity="0.2"/>
                <circle cx="50" cy="40" r="4" fill="#f0ede6" opacity="0.15"/>
                <text x="50" y="108" textAnchor="middle" fontFamily="serif" fontSize="6" fill="#888" letterSpacing="2">MMXXV</text>
              </svg>
            </div>
            <p className="sticker-title">Orbit / No. 3</p>
            <p className="sticker-price">PKR 180</p>
          </div>
        </div>

        {/* Main card */}
        <div className="hero-sticker">
          <div className="hero-sticker-main">
            <div className="sticker-art">
              <svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="60" cy="38" rx="16" ry="18" stroke="#f0ede6" strokeWidth="0.6" opacity="0.7"/>
                <path d="M44 56 L38 110 L82 110 L76 56" stroke="#f0ede6" strokeWidth="0.6" fill="none" opacity="0.5"/>
                <path d="M44 70 L28 80 M76 70 L92 80" stroke="#f0ede6" strokeWidth="0.6" opacity="0.4"/>
                <line x1="60" y1="110" x2="50" y2="145" stroke="#f0ede6" strokeWidth="0.6" opacity="0.4"/>
                <line x1="60" y1="110" x2="70" y2="145" stroke="#f0ede6" strokeWidth="0.6" opacity="0.4"/>
                <path d="M58 25 L54 32 L60 30 L56 38" stroke="#c9b99a" strokeWidth="0.4" fill="none" opacity="0.6"/>
                <circle cx="60" cy="38" r="3" fill="none" stroke="#c9b99a" strokeWidth="0.3" opacity="0.4"/>
              </svg>
            </div>
            <p className="sticker-title">Figure Study / No. 1</p>
            <p className="sticker-price">PKR 220</p>
          </div>
        </div>
      </div>

      <div className="scroll-hint">
        <div className="scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
