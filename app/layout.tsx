import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gideon Signatures — Creative Direction, Design & Video",
  description:
    "The portfolio of James Gideon Onyedikachi — Creative Director, Video Editor and Graphic Designer turning ideas into visuals and stories into impact.",
  metadataBase: new URL("https://gideonsignatures.com"),
  openGraph: {
    title: "Gideon Signatures",
    description: "Ideas into visuals. Stories into impact.",
    type: "website",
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
