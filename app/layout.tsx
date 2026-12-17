import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import "@fontsource-variable/fraunces";
import "@fontsource-variable/public-sans";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";

import { AppShell } from "@/components/ui/app-shell";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Daily Bible",
    template: "%s · Daily Bible",
  },
  description:
    "A calm, structured place to build a daily habit of understanding and remembering Scripture.",
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#FBF8F2",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
