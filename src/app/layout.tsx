import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "./component/StickyNavBAr";
import Footer from "./component/Footer";

export const metadata: Metadata = {
  title: "Store",
  description: "AI-powered ecommerce store",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
    >
      <body className="min-h-full flex flex-col">
        <NavBar />
        <main
          className="flex-1"
        >{children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
