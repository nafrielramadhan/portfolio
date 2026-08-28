import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nafriel Ramadhan — Creative Engineer",
  description: "Digital footprint of me that tells a bit of myself <3",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
