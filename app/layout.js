import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://amir-temur-website.vercel.app"),
  title: "Amir Temur",
  description: "Amir Temur tarixi: janglar, imperiya va adolat. Interaktiv sayt.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Amir Temur",
    locale: "uz_UZ",
    url: "/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Toj kiygan Amir Temur portreti" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
