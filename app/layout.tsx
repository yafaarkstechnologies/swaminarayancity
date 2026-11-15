import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "lenis/dist/lenis.css";
import "./mag.css";
import "./pages.css";
import "./wow.css";
import "./tone.css";
import "./home.css";
import "./immersive.css";
import "./scenes.css";
import "./nav.css";
import SmoothScroll from "./components/SmoothScroll";
import { GalleryProvider } from "./components/mag/Gallery";
import Header from "./components/mag/Header";
import Logo from "./components/mag/Logo";

// One family, Plus Jakarta Sans: medium weight for headings, regular for text, wide capitals for labels.
const small = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--f-small", display: "swap" });

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

const description =
  "Swaminarayan Group has built homes in Kalyan–Dombivli since 2006. Explore Swaminarayan City, a 100+ acre township in Dombivli West with a clubhouse that is built and open, and our new address in Dombivli East.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.swaminarayan-group.com"),
  title: {
    default: "Swaminarayan Group | Homes & Townships in Kalyan–Dombivli",
    template: "%s | Swaminarayan Group",
  },
  description,
  openGraph: {
    title: "Swaminarayan Group",
    description,
    images: [{ url: "/shoot/182100.webp", width: 2400, height: 1351 }],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={small.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        {/* Reveals are opt-in: photographs only wait to fade in once scripts are known to run. The curtain only falls on the first page of a visit. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');try{if(sessionStorage.getItem('sg-in'))document.documentElement.classList.add('seen');sessionStorage.setItem('sg-in','1')}catch(e){}",
          }}
        />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SmoothScroll />
        <div className="loader" aria-hidden="true">
          <Logo className="is-stacked" />
          <b />
        </div>
        <Header />
        <GalleryProvider>{children}</GalleryProvider>
      </body>
    </html>
  );
}
