"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  // Toggle background when scrolling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Đóng menu trên mobile khi chuyển trang
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const headerBgClass = isHomePage 
    ? (isScrolled || isMobileMenuOpen ? "bg-baoan-white/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5")
    : "bg-baoan-white/95 backdrop-blur-md shadow-sm py-3";

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBgClass}`}
    >
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center relative">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 z-50 relative">
          <Image src="/lo-go-ngang.png" alt="Anh Bao An Logo" width={240} height={80} priority unoptimized className="h-16 md:h-20 w-auto" />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8 font-semibold text-[14px] text-baoan-dark tracking-wide">
          <Link href="/" className="hover:text-baoan-gold transition-colors">TRANG CHỦ</Link>
          <Link href="/ve-chung-toi" className="hover:text-baoan-gold transition-colors">VỀ CHÚNG TÔI</Link>
          <Link href="/chuong-trinh" className="hover:text-baoan-gold transition-colors">CHƯƠNG TRÌNH</Link>
          <Link href="/tuyen-sinh" className="hover:text-baoan-gold transition-colors">TUYỂN SINH</Link>
          <Link href="/tin-tuc" className="hover:text-baoan-gold transition-colors">TIN TỨC</Link>
          <Link href="/lien-he" className="hover:text-baoan-gold transition-colors">LIÊN HỆ</Link>
        </nav>

        {/* CTA Button & Mobile Toggle */}
        <div className="flex items-center gap-4 z-50 relative">
          <Link
            href="/tuyen-sinh"
            className="hidden lg:inline-block bg-baoan-gold text-white px-7 py-2.5 rounded-full font-bold hover:bg-[#b5952f] transition-all shadow-md hover:-translate-y-0.5 text-sm whitespace-nowrap"
          >
            ĐĂNG KÝ THAM QUAN
          </Link>
          
          {/* Mobile Menu Toggle Button */}
          <button 
            className="md:hidden p-2 text-baoan-dark focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-baoan-white/95 backdrop-blur-md shadow-xl border-t border-gray-100 transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? "max-h-screen py-6 opacity-100" : "max-h-0 py-0 opacity-0"
        }`}
      >
        <div className="container mx-auto px-4 flex flex-col gap-2">
          <Link href="/" className="block py-3 border-b border-gray-100/50 font-semibold text-baoan-dark text-lg hover:text-baoan-gold transition-colors">TRANG CHỦ</Link>
          <Link href="/ve-chung-toi" className="block py-3 border-b border-gray-100/50 font-semibold text-baoan-dark text-lg hover:text-baoan-gold transition-colors">VỀ CHÚNG TÔI</Link>
          <Link href="/chuong-trinh" className="block py-3 border-b border-gray-100/50 font-semibold text-baoan-dark text-lg hover:text-baoan-gold transition-colors">CHƯƠNG TRÌNH</Link>
          <Link href="/tuyen-sinh" className="block py-3 border-b border-gray-100/50 font-semibold text-baoan-dark text-lg hover:text-baoan-gold transition-colors">TUYỂN SINH</Link>
          <Link href="/tin-tuc" className="block py-3 border-b border-gray-100/50 font-semibold text-baoan-dark text-lg hover:text-baoan-gold transition-colors">TIN TỨC</Link>
          <Link href="/lien-he" className="block py-3 font-semibold text-baoan-dark text-lg hover:text-baoan-gold transition-colors">LIÊN HỆ</Link>
          
          <Link
            href="/tuyen-sinh"
            className="mt-6 block w-full text-center bg-baoan-gold text-white px-7 py-3.5 rounded-full font-bold hover:bg-[#b5952f] transition-all shadow-md text-base"
          >
            ĐĂNG KÝ THAM QUAN
          </Link>
        </div>
      </div>
    </header>
  );
}
