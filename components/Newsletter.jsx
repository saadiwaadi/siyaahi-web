"use client";

import ScrollReveal from "@/components/ScrollReveal";

export default function Newsletter() {
  return (
    <div className="newsletter">
      <ScrollReveal variant="fade-up">
        <p className="nl-pre">— Stay in the language</p>
        <h2 className="nl-title">
          When the next drop happens,<br />
          you should know.
        </h2>
        <p className="nl-sub">No noise. Just things worth seeing.</p>
      </ScrollReveal>
      <ScrollReveal variant="fade-up" delay={150}>
        <form className="nl-form" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            className="nl-input"
            placeholder="your@email.com"
            required
          />
          <button type="submit" className="nl-submit">
            Notify me
          </button>
        </form>
      </ScrollReveal>
    </div>
  );
}
