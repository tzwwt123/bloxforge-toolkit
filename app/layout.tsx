import type { Metadata } from "next";
import { GoogleAdsenseScript } from "./components/GoogleAdsenseScript";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "BloxForge Toolkit - Roblox Creator Tools",
    template: "%s | BloxForge Toolkit"
  },
  description:
    "Practical calculators, planning templates, and script references for Roblox creators building better games.",
  metadataBase: new URL("https://bloxforge-toolkit.com"),
  openGraph: {
    title: "BloxForge Toolkit",
    description:
      "Revenue estimates, game idea planning, and Lua script templates for Roblox creators.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <GoogleAdsenseScript />
        {children}
      </body>
    </html>
  );
}
