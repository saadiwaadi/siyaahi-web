import ScrollReveal from "@/components/ScrollReveal";

export default function FeaturedDrop() {
  return (
    <div className="featured-drop" id="drops">
      <ScrollReveal variant="fade-right">
        <div>
          <span className="drop-badge">Drop 001</span>
          <h2 className="drop-title">
            The <em>Remains</em>
            <br />
            Collection
          </h2>
          <p className="drop-desc">
            Six stickers. Classical forms, broken and reassembled. For the ones
            who keep things that others call ruins.
          </p>
          <a href="#shop" className="btn-primary">Shop the Drop</a>
        </div>
      </ScrollReveal>

      <ScrollReveal variant="fade-left" delay={150}>
        <div className="drop-images">
          <div className="drop-img" style={{ background: "#181818" }}>
            <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg">
              <ellipse cx="60" cy="30" rx="18" ry="22" stroke="#f0ede6" strokeWidth="0.6" opacity="0.6"/>
              <path d="M42 52 L36 115 L84 115 L78 52" stroke="#f0ede6" strokeWidth="0.6" fill="none" opacity="0.45"/>
              <path d="M42 72 L24 82 M78 72 L96 82" stroke="#f0ede6" strokeWidth="0.6" opacity="0.35"/>
              <line x1="60" y1="115" x2="50" y2="135" stroke="#f0ede6" strokeWidth="0.6" opacity="0.35"/>
              <line x1="60" y1="115" x2="70" y2="135" stroke="#f0ede6" strokeWidth="0.6" opacity="0.35"/>
              <path d="M57 18 L53 26 L60 23 L56 32" stroke="#c9b99a" strokeWidth="0.5" fill="none" opacity="0.8"/>
              <line x1="36" y1="85" x2="84" y2="85" stroke="#f0ede6" strokeWidth="0.2" opacity="0.1"/>
            </svg>
          </div>
          <div className="drop-img">
            <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="40" cy="40" r="28" stroke="#f0ede6" strokeWidth="0.5" opacity="0.4" strokeDasharray="5,8"/>
              <circle cx="40" cy="40" r="14" stroke="#c9b99a" strokeWidth="0.5" opacity="0.5"/>
              <circle cx="40" cy="40" r="4" fill="#f0ede6" opacity="0.12"/>
            </svg>
          </div>
          <div className="drop-img">
            <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 70 L40 10 L70 70 Z" stroke="#f0ede6" strokeWidth="0.5" fill="none" opacity="0.4"/>
              <path d="M25 40 L55 40" stroke="#c9b99a" strokeWidth="0.4" opacity="0.5"/>
              <circle cx="40" cy="10" r="2" fill="#c9b99a" opacity="0.6"/>
            </svg>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
