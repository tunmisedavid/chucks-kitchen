import type { Metadata } from "next";
import { Inter, Island_Moments, Jost, Poppins, Roboto } from "next/font/google";
import "./globals.css";
import Footer from "@/components/global/Footer";

const islandMoment = Island_Moments({
  variable: "--font-island-moments",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});
const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  display: "swap",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Chuks Kitchen – Simple & Fast Online Food Ordering",
  description:
    " Order your favorite meals from Chuks Kitchen through our easy-to-use online platform. Register, browse delicious meals, place orders, and track your activity seamlessly with our user-friendly interface. Experience the convenience of online food ordering with Chuks Kitchen today!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${islandMoment.variable} ${inter.variable} ${jost.variable} ${poppins.variable} ${roboto.variable} antialiased`}
      >
        {children}
        <Footer />
      </body>
    </html>
  );
}
