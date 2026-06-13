import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-baoan-white">
      <Header />
      
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-baoan-dark text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="font-cinzel text-4xl md:text-5xl font-bold mb-4">Liên Hệ</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">Chúng tôi luôn sẵn sàng lắng nghe và giải đáp mọi thắc mắc của Quý phụ huynh.</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            
            {/* Contact Info */}
            <div>
              <h2 className="font-cinzel text-3xl font-bold text-baoan-dark mb-8">Thông Tin Liên Hệ</h2>
              <p className="text-gray-600 mb-10 text-lg">
                Quý phụ huynh có thể liên hệ trực tiếp với bộ phận Tuyển sinh thông qua hotline, email hoặc đến trực tiếp văn phòng nhà trường.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-baoan-teal/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <MapPin className="text-baoan-teal" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-baoan-dark text-lg mb-1">Địa chỉ</h3>
                    <p className="text-gray-600">123 An Yên, Phường Bình An, TP. Thủ Đức, TP. Hồ Chí Minh</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-baoan-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Phone className="text-baoan-gold" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-baoan-dark text-lg mb-1">Điện thoại</h3>
                    <p className="text-gray-600">Hotline: 0901 234 567</p>
                    <p className="text-gray-600">Văn phòng: (028) 3812 3456</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-baoan-light/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <Mail className="text-baoan-teal" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-baoan-dark text-lg mb-1">Email</h3>
                    <p className="text-gray-600">tuyensinh@anhbaoan.edu.vn</p>
                    <p className="text-gray-600">info@anhbaoan.edu.vn</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-baoan-dark/5 flex items-center justify-center flex-shrink-0 mt-1">
                    <Clock className="text-baoan-dark" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-baoan-dark text-lg mb-1">Giờ làm việc</h3>
                    <p className="text-gray-600">Thứ Hai - Thứ Sáu: 07:00 - 17:30</p>
                    <p className="text-gray-600">Thứ Bảy: 08:00 - 12:00 (Chỉ bộ phận Tuyển sinh)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-3xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] border border-gray-100">
              <h3 className="font-cinzel text-2xl font-bold text-baoan-dark mb-6">Gửi Lời Nhắn</h3>
              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Họ và tên *</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-baoan-teal focus:bg-white transition-all" placeholder="Nhập họ tên của bạn" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-baoan-teal focus:bg-white transition-all" placeholder="Nhập địa chỉ email" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Số điện thoại *</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-baoan-teal focus:bg-white transition-all" placeholder="Nhập số điện thoại" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Nội dung *</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-baoan-teal focus:bg-white transition-all" placeholder="Nhập lời nhắn của bạn..."></textarea>
                </div>
                <button type="button" className="w-full bg-baoan-dark text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#082a30] transition-colors mt-2">
                  Gửi Tin Nhắn
                </button>
              </form>
            </div>
            
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] w-full bg-gray-200 relative">
        <div className="absolute inset-0 flex items-center justify-center text-gray-500 flex-col gap-4">
          <MapPin size={48} className="text-gray-400" />
          <p className="text-lg">Google Maps Integration Placeholder</p>
          <p className="text-sm">123 An Yên, Phường Bình An, TP. Thủ Đức</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
