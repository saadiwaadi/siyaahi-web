import Link from "next/link";

export default function Footer() {
  return (
    <>
      <footer>
        <div className="footer-brand">
          <span className="footer-logo">
            SIYA<span>AHI.</span>
          </span>
          <p className="footer-tagline">
            It stayed longer<br />
            than it should have.
          </p>
        </div>

        <div>
          <p className="footer-col-title">Shop</p>
          <ul className="footer-links">
            <li><Link href="#shop">All Stickers</Link></li>
            <li><Link href="#shop">Posters</Link></li>
            <li><Link href="#drops">Current Drop</Link></li>
          </ul>
        </div>

        <div>
          <p className="footer-col-title">Brand</p>
          <ul className="footer-links">
            <li><Link href="#about">About Siyaahi</Link></li>
            <li><Link href="#about">The Philosophy</Link></li>
          </ul>
        </div>

        <div>
          <p className="footer-col-title">Connect</p>
          <ul className="footer-links">
            <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href="mailto:hello@siyaahi.com">Contact</a></li>
          </ul>
        </div>
      </footer>

      <div className="footer-bottom">
        <span>© 2025 Siyaahi — All rights reserved</span>
        <span>Lahore, PK</span>
      </div>
    </>
  );
}
