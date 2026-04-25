import { EB_Garamond, DM_Mono, Unbounded } from "next/font/google";
import "./globals.css";

const ebGaramond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400"],
  display: "swap",
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
});

export const metadata = {
  title: "SIYAAHI. — Design-first expression",
  description:
    "Stickers, posters, and prints for the ones who don't want obvious things. Expression over decoration. Meaning over mass appeal.",
  openGraph: {
    title: "SIYAAHI.",
    description:
      "Things that carry a thought, not just fill space.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${ebGaramond.variable} ${dmMono.variable} ${unbounded.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
