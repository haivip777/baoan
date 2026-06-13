import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomeAdmissions() {
  return (
    <section className="py-24 bg-baoan-dark text-white relative overflow-hidden" id="admissions">
      {/* Wave decoration top */}
      <svg viewBox="0 0 1440 100" className="absolute top-0 left-0 w-full h-[50px] text-white rotate-180" preserveAspectRatio="none">
        <path fill="currentColor" d="M0,100 C320,180 420,0 720,50 C1020,100 1200,-30 1440,50 L1440,150 L0,150 Z"></path>
      </svg>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-4xl mx-auto bg-baoan-teal/20 backdrop-blur-sm rounded-[40px] p-8 md:p-16 border border-baoan-light/20 text-center shadow-2xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-baoan-gold/20 text-baoan-gold text-sm font-bold tracking-widest uppercase mb-6 border border-baoan-gold/30">
            Năm học 2025 - 2026
          </span>
          <h2 className="font-cinzel text-3xl md:text-5xl font-bold mb-6">
            Tuyển Sinh Trẻ Từ 18 Tháng - 6 Tuổi
          </h2>
          <p className="text-gray-300 mb-10 text-lg md:text-xl max-w-2xl mx-auto">
            Hành trình hạnh phúc của con bắt đầu từ những bước đi đầu tiên. Hãy đến tham quan trường và trải nghiệm môi trường tuyệt vời tại Anh Bao An Preschool.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link 
              href="/tuyen-sinh"
              className="w-full sm:w-auto bg-baoan-gold text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#b5952f] transition-all shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              ĐĂNG KÝ THAM QUAN <ArrowRight size={20} />
            </Link>
            <Link 
              href="tel:0901234567"
              className="w-full sm:w-auto bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-baoan-dark transition-all"
            >
              HOTLINE: 0901 234 567
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative circles */}
      <div className="absolute top-1/4 left-10 w-32 h-32 rounded-full border-2 border-baoan-gold/20 opacity-50"></div>
      <div className="absolute bottom-1/4 right-10 w-64 h-64 rounded-full border border-baoan-light/10 opacity-50"></div>
    </section>
  );
}
