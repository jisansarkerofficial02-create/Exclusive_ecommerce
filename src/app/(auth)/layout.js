import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import TopBanner from "@/component/TopBanner";
import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";
import AuthNavbar from "@/component/AuthNavbar";
import StoreProvider from "@/component/StoreProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Exclusive | Online Shopping",
  description: "Shop featured products, manage your wishlist, and place demo orders with Exclusive.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <StoreProvider>
          <TopBanner />
          <AuthNavbar />
          {children}
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
