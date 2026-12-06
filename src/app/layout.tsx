import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import GlobalPlayer from "@/components/GlobalPlayer";
import { ConfirmProvider } from "@/components/ConfirmDialog";
import {
  DEFAULT_THEME_ID,
  THEME_STORAGE_KEY,
  THEMES,
  getThemeVars,
} from "@/lib/themes";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://tunetogetherr.vercel.app"),
  title: "Tune Together",
  description: "Listen to music together",
  referrer: "no-referrer",

  icons: {
    icon: "/favicon.svg",
  },

  openGraph: {
    title: "Tune Together",
    description: "Listen to music together",
    images: [
      {
        url: "/icon.png",
        width: 1200,
        height: 630,
        alt: "Tune Together Preview",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    images: ["/icon.png"],
  },
};

import { Toaster } from "react-hot-toast";

const themeBootThemes = THEMES.map((theme) => ({
  id: theme.id,
  rail: theme.rail,
  vars: getThemeVars(theme),
}));

const themeBootScript = `
(() => {
  try {
    const themes = ${JSON.stringify(themeBootThemes)};
    const stored = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)}) || ${JSON.stringify(DEFAULT_THEME_ID)};
    const theme = themes.find((item) => item.id === stored) || themes[0];
    const root = document.documentElement;
    Object.entries(theme.vars).forEach(([key, value]) => root.style.setProperty(key, value));
    root.dataset.theme = theme.id;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme.rail);
  } catch {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <head>
          <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        </head>
        <body className="font-sans antialiased bg-black overflow-hidden h-[100dvh] w-full flex flex-col">
          <Toaster 
            position="bottom-right" 
            toastOptions={{
              style: {
                background: '#333',
                color: '#fff',
                borderRadius: '8px',
                padding: '12px 16px',
                fontSize: '14px',
                border: '1px solid #444',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
              },
            }}
          />
          <ConfirmProvider>
            <div className="flex-1 overflow-hidden flex flex-col min-h-0">
              {children}
            </div>
            <GlobalPlayer />
          </ConfirmProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
