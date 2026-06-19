import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: "CAPS Right Price | Whirlpool Factory Second Outlet — Raipur",
  description:
    "CAPS Right Price is Raipur's trusted Whirlpool Factory Second outlet. Genuine brand appliances — refrigerators, washing machines, ACs & more — at unbeatable prices. Where Exceptional Meets Affordable.",
  keywords: [
    "Whirlpool factory second Raipur",
    "cheap refrigerator Raipur",
    "washing machine outlet Raipur",
    "CAPS Right Price",
    "discount appliances Raipur",
  ],
  openGraph: {
    title: "CAPS Right Price — Where Exceptional Meets Affordable",
    description:
      "Genuine Whirlpool factory-second appliances at unbeatable prices in Raipur.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  );
}
