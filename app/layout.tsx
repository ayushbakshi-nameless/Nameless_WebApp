import type { Metadata } from "next";
import {Arimo, Montserrat, Raleway } from "next/font/google";
import "./globals.css";

const arimo = Arimo({ subsets: ["latin"], variable: "--font-arimo" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });
const raleway = Raleway({ subsets: ["latin"], variable: "--font-raleway" });


export const metadata: Metadata = {
  title: "Nameless Media",
  description: "Lets bring your ideas to life with Nameless Media, a creative agency that transforms your vision into stunning digital experiences. From web design to branding, we craft unique solutions that captivate and engage your audience. Partner with us to elevate your brand and make a lasting impression in the digital world.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${arimo.variable} ${raleway.variable} ${montserrat.variable} h-full antialiased`}
    >

      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
