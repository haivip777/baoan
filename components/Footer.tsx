import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle, Video, Camera } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0A363D] text-white pt-20 pb-10" id="contact">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">

          {/* Brand Col */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6 bg-white/10 p-4 rounded-xl">
              <Image src="/lo-go-ngang.png" alt="Anh Bao An Logo" width={200} height={60} unoptimized className="h-10 w-auto brightness-0 invert" />
            </Link>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Thân khỏe - Tâm An - Trí Sáng. Môi trường giáo dục mầm non hạnh phúc, nuôi dưỡng những công dân toàn cầu tương lai.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-baoan-gold transition-colors">
                <MessageCircle size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-baoan-gold transition-colors">
                <Video size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-baoan-gold transition-colors">
                <Camera size={20} />
              </a>
            </div>
          </div>

          {/* Contact Col */}
          <div className="lg:col-span-1">
            <h4 className="font-cinzel text-xl font-bold mb-6 text-baoan-gold">Liên Hệ</h4>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="text-baoan-light mt-1 flex-shrink-0" size={20} />
                <span>123 An Yên, Phường Bình An, TP. Thủ Đức, TP. Hồ Chí Minh</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-baoan-light flex-shrink-0" size={20} />
                <a href="tel:0901234567" className="hover:text-white transition-colors">0901 234 567</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-baoan-light flex-shrink-0" size={20} />
                <a href="mailto:tuyensinh@anhbaoan.edu.vn" className="hover:text-white transition-colors">tuyensinh@anhbaoan.edu.vn</a>
              </li>
            </ul>
          </div>

          {/* Links Col */}
          <div className="lg:col-span-1">
            <h4 className="font-cinzel text-xl font-bold mb-6 text-baoan-gold">Liên Kết Nhanh</h4>
            <ul className="space-y-3 text-gray-300">
              <li><Link href="/ve-chung-toi" className="hover:text-white hover:translate-x-1 inline-block transition-transform">Về chúng tôi</Link></li>
              <li><Link href="/chuong-trinh" className="hover:text-white hover:translate-x-1 inline-block transition-transform">Chương trình học</Link></li>
              <li><Link href="/tuyen-sinh" className="hover:text-white hover:translate-x-1 inline-block transition-transform">Tuyển sinh 2025-2026</Link></li>
              <li><Link href="/tin-tuc" className="hover:text-white hover:translate-x-1 inline-block transition-transform">Tin tức & Sự kiện</Link></li>
              <li><Link href="/lien-he" className="hover:text-white hover:translate-x-1 inline-block transition-transform">Tuyển dụng</Link></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Anh Bao An Preschool. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Chính sách bảo mật</Link>
            <Link href="#" className="hover:text-white transition-colors">Điều khoản sử dụng</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
