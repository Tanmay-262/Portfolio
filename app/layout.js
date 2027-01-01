import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Sidebar } from "@/components/layout/Sidebar";
import { PortfolioChatbot } from "@/components/chat/PortfolioChatbot";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { siteConfig } from "@/data/siteConfig";

export const metadata = {
  title: {
    default: `${siteConfig.name} | ${siteConfig.title}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Tanmay Jain",
    "AI Engineer",
    "Machine Learning",
    "LangGraph",
    "RAG",
    "Full-Stack Developer",
    "Next.js",
    "FastAPI",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://tanmayjain-portfolio.vercel.app",
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth overflow-x-hidden" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="antialiased bg-background text-foreground min-h-screen font-sans overflow-x-hidden"
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen w-full relative bg-noir-grid">
            <ScrollProgress />

            {/* Animated Ambient Electric & Cyan Blue Glass Orbs */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
              <div className="absolute -top-36 right-[-8%] w-[540px] h-[540px] rounded-full bg-primary/20 blur-[140px] animate-orb-slow" />
              <div className="absolute top-[38%] left-[12%] w-[360px] h-[360px] rounded-full bg-bright/10 blur-[130px] animate-orb-reverse" />
              <div className="absolute bottom-[-12%] right-[18%] w-[440px] h-[440px] rounded-full bg-cyan/15 blur-[140px] animate-orb-slow" />
            </div>

            <Sidebar />

            {/* Main Content Area */}
            <main className="md:ml-64 pt-16 md:pt-0 relative z-10">
              <div className="max-w-6xl mx-auto p-6 md:p-12">
                {children}
              </div>
            </main>

            {/* Zero-API Journey & Portfolio Assistant */}
            <PortfolioChatbot />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
