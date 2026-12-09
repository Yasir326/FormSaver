
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { ThemeProvider as NextThemeProvider } from "next-themes";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import AppThemeProvider from "@/components/formsaver/AppThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  display: "swap",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://formsaver.net"),
  title: "FormSaver | Form Monitoring & Recovery",
  description:
    "Monitor form health, detect submission errors and recover interrupted form progress.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistSans.className} antialiased`}>
        <AppRouterCacheProvider
          options={{ enableCssLayer: true }}
        >
          <NextThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
            disableTransitionOnChange
          >
            <AppThemeProvider>
              {children}
            </AppThemeProvider>
          </NextThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
