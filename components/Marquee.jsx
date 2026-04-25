const phrases = [
  "expression over decoration",
  "meaning over mass appeal",
  "restraint over noise",
  "designed to carry thought",
  "it stayed longer than it should have",
];

export default function Marquee() {
  // Duplicate for seamless loop
  const allPhrases = [...phrases, ...phrases];

  return (
    <div className="marquee-section">
      <div className="marquee-track">
        {allPhrases.map((phrase, i) => (
          <span key={i} className="marquee-item">
            {phrase} <span className="marquee-dot">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
