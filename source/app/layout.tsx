import type { Metadata } from "next";
import { SiteBackground } from "@/src/components/SiteBackground";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const metadataBase = new URL("https://carlshi6.github.io");

  const title = "Carl Shi — AI Product & Technical Product";
  const description = "Jiahao (Carl) Shi’s portfolio. Explore an AI PC builder, a publishing plan adopted by Build Hope and an independent 3D dental design prototype.";

  return {
    metadataBase,
    // Experimental routes remain available locally without becoming search
    // landing pages. The three public entry points opt in explicitly.
    robots: { index: false, follow: false },
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: [{ url: "/og-ai-pm.png", width: 1200, height: 630, alt: "Carl Shi — AI products, clear decisions" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-ai-pm.png"],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-portfolio-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem('carl-portfolio-home-theme');if(t==='dark'||t==='light')document.documentElement.dataset.portfolioTheme=t;}catch(e){}})();` }} />
      </head>
      <body>
        <SiteBackground />
        {children}
      </body>
    </html>
  );
}
