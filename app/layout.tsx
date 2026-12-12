import type { Metadata } from "next";
import { Playfair_Display, Lato, Dancing_Script } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

const heading = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});

const body = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-body",
});

const accent = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-accent",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://arbabians-cafe-iota.vercel.app/"),
  title: "Arbabians Cafe | Eat · Drink · Relax",
  description:
    "A cozy place for pizza, sandwiches, rolls, tea and cold drinks. Come hang out at Arbabians Cafe.",
  openGraph: {
    title: "Arbabians Cafe",
    description: "A cozy place for good food and a good mood.",
    url: "/",
    siteName: "Arbabians Cafe",
    type: "website",
    images: [{ url: "/cafe.jpg", alt: "Arbabians Cafe" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="light"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme") === "dark")document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
      </head>
      <body
        className={`${heading.variable} ${body.variable} ${accent.variable}`}
      >
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
