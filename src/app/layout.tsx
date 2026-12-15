import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/home/footer";
import Navbar from "@/components/Navbar";
import BinaryRain from "@/components/BinaryRain";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${profile.name} | Personal Portfolio`,
  description:
    "Portfolio of Glen Adrian Bautista, a Computer Science and Applied Mathematics student at UC Riverside.",
};

type LayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="en">
      <body>
        <BinaryRain />
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
