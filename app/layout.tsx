
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lumora Dental Hospital | Where Every Smile Shines",
  description:
    "Experience advanced dental and oral healthcare at Lumora Dental Hospital. Explore our treatments and book your appointment.",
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
