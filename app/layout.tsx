import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vasant Valley School | Nurturing Independent Minds",
  description: "A modern redesign concept for Vasant Valley School, New Delhi — where curious minds find their way.",
  openGraph: {
    title: "Vasant Valley School",
    description: "Where curious minds find their way.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Vasant Valley School — Where curious minds find their way" }],
  },
  twitter: { card: "summary_large_image", title: "Vasant Valley School", description: "Where curious minds find their way.", images: ["/og.png"] },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
