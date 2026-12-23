import ChatButton from "@/components/chat/ChatButton";
import ChatPopup from "@/components/chat/ChatPopup";
import TopNav from "@/components/nav/top-nav";
import { SkipLink } from "@/components/ui/skip-link";
import { Toaster } from "@/components/ui/toaster";
import { ChatProvider } from "@/context/chat";
import { CoverLetterProvider } from "@/context/cover-letter";
import { NetworkingEmailProvider } from "@/context/networking-email";
import { ResumeProvider } from "@/context/resume";
import { ThemeProvider } from "@/context/theme";
import { ClerkProvider } from "@clerk/nextjs";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata = {
  title: { default: "Portfolio Maker", template: "%s | Portfolio Maker" },
  description: "Write resumes and cover letters, search jobs and keep track of your applications.",
  icons: { icon: "/logo.png", apple: "/logo.png" },
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en" className={inter.className} suppressHydrationWarning>
        <body>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            <ResumeProvider>
              <ChatProvider>
                <NetworkingEmailProvider>
                  <CoverLetterProvider>
                    <SkipLink />
                    <TopNav />
                    <main id="main-content" className="min-h-[calc(100vh-4rem)]">
                      {children}
                    </main>
                    <ChatButton />
                    <ChatPopup />
                    <Toaster />
                  </CoverLetterProvider>
                </NetworkingEmailProvider>
              </ChatProvider>
            </ResumeProvider>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
