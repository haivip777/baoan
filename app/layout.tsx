import type { Metadata } from "next";
import { Cinzel, Quicksand } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({ 
  subsets: ["latin"], 
  variable: '--font-cinzel' 
});

const quicksand = Quicksand({ 
  subsets: ["latin", "vietnamese"], 
  variable: '--font-quicksand' 
});

export const metadata: Metadata = {
  title: "Anh Bao An Preschool",
  description: "Thân Khỏe - Tâm An - Trí Sáng",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${cinzel.variable} ${quicksand.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
