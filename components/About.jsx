import ScrollReveal from "@/components/ScrollReveal";

export default function About() {
  return (
    <section className="about-strip" id="about">
      <ScrollReveal variant="fade-left">
        <div className="about-visual">
          <svg
            viewBox="0 0 300 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: "60%", height: "60%" }}
          >
            <ellipse cx="150" cy="70" rx="40" ry="48" stroke="#f0ede6" strokeWidth="0.7" opacity="0.5"/>
            <path d="M110 118 L92 280 L208 280 L190 118" stroke="#f0ede6" strokeWidth="0.7" fill="none" opacity="0.4"/>
            <path d="M110 170 L60 198 M190 170 L240 198" stroke="#f0ede6" strokeWidth="0.7" opacity="0.3"/>
            <line x1="150" y1="280" x2="124" y2="360" stroke="#f0ede6" strokeWidth="0.7" opacity="0.3"/>
            <line x1="150" y1="280" x2="176" y2="360" stroke="#f0ede6" strokeWidth="0.7" opacity="0.3"/>
            <path d="M144 46 L136 60 L148 55 L140 74" stroke="#c9b99a" strokeWidth="0.6" fill="none" opacity="0.9"/>
            <line x1="92" y1="200" x2="208" y2="200" stroke="#f0ede6" strokeWidth="0.3" opacity="0.15" strokeDasharray="4,8"/>
            <text x="150" y="395" textAnchor="middle" fontFamily="serif" fontSize="10" fill="#444" letterSpacing="6">MMXXV</text>
          </svg>
        </div>
      </ScrollReveal>

      <ScrollReveal variant="fade-right" delay={100}>
        <div className="about-text">
          <span className="about-label">— The idea behind</span>
          <h2 className="about-heading">
            A design language<br />
            that starts with<br />
            <em>stickers</em> and<br />
            scales into anything.
          </h2>
          <p className="about-body">
            Siyaahi isn&apos;t a sticker business. It&apos;s a visual identity
            system that lives on everything it touches. Every piece carries a
            thought. None of them fill space.
          </p>
          <div className="about-pillars">
            <div className="pillar">
              <span className="pillar-num">01</span>
              <span className="pillar-text">Expression over decoration</span>
            </div>
            <div className="pillar">
              <span className="pillar-num">02</span>
              <span className="pillar-text">Meaning over mass appeal</span>
            </div>
            <div className="pillar">
              <span className="pillar-num">03</span>
              <span className="pillar-text">Restraint over noise</span>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
