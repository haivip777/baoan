import Image from "next/image";
import Link from "next/link";
import { MapPin, BookOpen, Heart, Sun } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen bg-baoan-white pt-32 overflow-hidden flex flex-col justify-between">
      {/* Decorative sun background */}
      <div className="absolute top-20 right-1/4 opacity-10 pointer-events-none">
        <Sun size={250} className="text-baoan-gold animate-[spin_30s_linear_infinite]" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col lg:flex-row items-center justify-between">

        {/* Left Content */}
        <div className="w-full lg:w-1/2 pt-12 lg:pt-0 lg:pr-12 text-center lg:text-left z-10">
          <h1 className="font-cinzel text-4xl md:text-2xl lg:text-[50px] text-baoan-dark font-bold leading-[1.1] mb-4">
            THÂN KHỎE - TÂM AN - TRÍ SÁNG
          </h1>
          <h2 className="text-baoan-dark text-lg md:text-2xl font-medium mb-6 tracking-wide">
            Healthy Body - Peaceful Mind - Bright Wisdom
          </h2>

          <p className="text-gray-700 mb-10 max-w-lg mx-auto lg:mx-0 text-base md:text-lg leading-relaxed">
            Môi trường giáo dục hạnh phúc, nơi mỗi đứa trẻ được yêu thương, tôn trọng và phát triển toàn diện.
          </p>

          <Link
            href="/ve-chung-toi"
            className="inline-block bg-[#D4AF37] text-white px-9 py-3.5 rounded-full font-bold text-lg hover:bg-[#b5952f] transition-all shadow-lg hover:-translate-y-1"
          >
            TÌM HIỂU THÊM
          </Link>
        </div>

        {/* Right Content (Image Arch Frame) */}
        <div className="w-full lg:w-1/2 mt-16 lg:mt-0 relative flex justify-center lg:justify-end pr-0 lg:pr-8 translate-y-8 lg:translate-y-24">
          <div className="relative w-full max-w-[480px] lg:max-w-[540px] aspect-[4/5] rounded-t-[200px] rounded-b-[40px] border-[10px] border-white shadow-2xl overflow-hidden z-10 bg-baoan-cream">
            <Image
              src="/anh-nha.png"
              alt="Anh Bao An Preschool Campus"
              fill
              className="object-cover object-center"
            />
          </div>

          {/* Decorative floating elements */}
          <div className="absolute -bottom-10 -left-10 w-48 h-48 border-[2px] border-baoan-gold rounded-full opacity-60"></div>
          <div className="absolute top-16 -right-6 w-24 h-24 border-[2px] border-baoan-gold rounded-full opacity-60"></div>
        </div>
      </div>

      {/* Wave divider & Core Values section */}
      <div className="relative w-full mt-16 lg:mt-24 z-20">
        {/* SVG Wave Shape */}
        <svg viewBox="0 0 1440 150" className="absolute bottom-full left-0 w-full h-[100px] md:h-[150px] text-baoan-dark translate-y-1" preserveAspectRatio="none">
          <path fill="currentColor" d="M0,100 C320,180 420,0 720,50 C1020,100 1200,-30 1440,50 L1440,150 L0,150 Z"></path>
        </svg>

        <div className="bg-baoan-dark text-white pt-10 pb-20 relative z-20">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 text-center relative">

              <div className="flex flex-col items-center group">
                <div className="mb-5 text-baoan-gold transition-transform duration-300 group-hover:-translate-y-2">
                  <MapPin size={48} strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-lg md:text-xl tracking-wide">Môi trường<br />an toàn</h3>
              </div>

              <div className="flex flex-col items-center group relative md:after:content-[''] md:after:absolute md:after:left-0 md:after:top-1/2 md:after:-translate-y-1/2 md:after:h-16 md:after:w-[1px] md:after:bg-baoan-light/30">
                <div className="mb-5 text-baoan-gold transition-transform duration-300 group-hover:-translate-y-2">
                  <BookOpen size={48} strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-lg md:text-xl tracking-wide">Giáo dục<br />toàn diện</h3>
              </div>

              <div className="flex flex-col items-center group relative md:after:content-[''] md:after:absolute md:after:left-0 md:after:top-1/2 md:after:-translate-y-1/2 md:after:h-16 md:after:w-[1px] md:after:bg-baoan-light/30">
                <div className="mb-5 text-baoan-gold transition-transform duration-300 group-hover:-translate-y-2">
                  <Heart size={48} strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-lg md:text-xl tracking-wide">Yêu thương<br />đồng hành</h3>
              </div>

              <div className="flex flex-col items-center group relative md:after:content-[''] md:after:absolute md:after:left-0 md:after:top-1/2 md:after:-translate-y-1/2 md:after:h-16 md:after:w-[1px] md:after:bg-baoan-light/30">
                <div className="mb-5 text-baoan-gold transition-transform duration-300 group-hover:-translate-y-2">
                  <Sun size={48} strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-lg md:text-xl tracking-wide">Phát triển<br />tiềm năng</h3>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
