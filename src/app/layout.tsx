import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "../components/header/Header";
import "./globals.css";
import Footer from "../components/footer/Footer";

const gratoGrotesk = localFont({
  src: [
    {
      path: "../../public/fonts/Grato-Grotesk-Light-Web.woff",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/Grato-Grotesk-Regular-Web.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Grato-Grotesk-Medium-Web.woff",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Grato-Grotesk-Bold-Web.woff",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-grato",
});

export const metadata: Metadata = {
  title: "mrnet",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${gratoGrotesk.variable} antialiased px-[2.5vw] max-md:px-[5.33vw] relative`}>
        <Header />
        <main className="pt-[7vw] max-md:pt-[28vw]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
