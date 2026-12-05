import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/theme-provider";

export const metadata: Metadata = {
  title: "LearnByte — Learn. Belong. Build. Launch.",
  description:
    "The all-in-one ecosystem for African tech learners. Four divisions on one platform: Academy, Community, Labs, and Careers.",
  keywords: ["learn tech", "Nigeria tech", "Africa developers", "coding academy", "tech jobs", "tech community"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-bg text-text antialiased selection:bg-primary/20 selection:text-primary transition-colors duration-200">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

