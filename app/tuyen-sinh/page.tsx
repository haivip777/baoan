import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CheckCircle2, Gift, CreditCard, Clock, FileText, ChevronDown } from "lucide-react";

export default function AdmissionsPage() {
  return (
    <main className="min-h-screen bg-baoan-white">
      <Header />
      
      {/* Page Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-baoan-dark text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10 bg-cover bg-center"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="font-cinzel text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Tuyển Sinh 2025 - 2026</h1>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
            Chào mừng Ba Mẹ và các bé đến với gia đình Anh Bao An Preschool. Hãy cùng chúng tôi bắt đầu hành trình kiến tạo tương lai từ hôm nay!
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          
          <div className="flex flex-col xl:flex-row gap-16">
            {/* Cột trái: Form Đăng ký */}
            <div className="w-full xl:w-5/12">
              <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl border border-gray-100 sticky top-32">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-baoan-teal via-baoan-gold to-baoan-dark"></div>
                
                <h2 className="font-cinzel text-3xl font-bold text-baoan-dark mb-2 text-center">Đăng Ký Tham Quan</h2>
                <p className="text-gray-600 text-center mb-8">Kính mời Quý phụ huynh để lại thông tin, nhà trường sẽ liên hệ tư vấn và sắp xếp lịch tham quan.</p>

                <form className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Họ tên Phụ huynh *</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-baoan-teal focus:ring-2 focus:ring-baoan-teal/20 transition-all bg-gray-50 focus:bg-white" placeholder="Nhập họ và tên" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Số điện thoại *</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-baoan-teal focus:ring-2 focus:ring-baoan-teal/20 transition-all bg-gray-50 focus:bg-white" placeholder="Nhập số điện thoại" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Năm sinh của bé</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-baoan-teal focus:ring-2 focus:ring-baoan-teal/20 transition-all bg-gray-50 focus:bg-white" placeholder="Ví dụ: 2021" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Nhu cầu gửi bé vào lúc nào</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-baoan-teal focus:ring-2 focus:ring-baoan-teal/20 transition-all bg-gray-50 focus:bg-white text-gray-600">
                      <option value="">Chọn thời gian dự kiến</option>
                      <option value="thang1">Trong tháng này</option>
                      <option value="thang3">1-3 tháng tới</option>
                      <option value="thang6">Sau 3 tháng nữa</option>
                    </select>
                  </div>

                  <div className="text-center pt-6">
                    <button type="button" className="w-full bg-baoan-gold text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#b5952f] transition-all shadow-lg hover:-translate-y-1">
                      GỬI YÊU CẦU NGAY
                    </button>
                  </div>
                  <p className="text-xs text-gray-400 text-center mt-4">Thông tin của bạn được bảo mật tuyệt đối và chỉ dùng cho mục đích tuyển sinh của nhà trường.</p>
                </form>
              </div>
            </div>

            {/* Cột phải: Thông tin tuyển sinh */}
            <div className="w-full xl:w-7/12">
              
              {/* Ưu đãi */}
              <div className="bg-baoan-gold/10 rounded-3xl p-8 mb-12 border border-baoan-gold/20 flex flex-col sm:flex-row gap-6 items-start">
                <div className="w-16 h-16 bg-baoan-gold rounded-2xl flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-baoan-gold/30">
                  <Gift size={32} />
                </div>
                <div>
                  <h3 className="font-cinzel text-2xl font-bold text-baoan-dark mb-3">Ưu đãi Đặc Biệt Mùa Tựu Trường</h3>
                  <ul className="space-y-3 text-gray-800 font-medium">
                    <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-baoan-gold mt-0.5 flex-shrink-0" /> Tặng 100% phí Cơ sở vật chất năm đầu tiên.</li>
                    <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-baoan-gold mt-0.5 flex-shrink-0" /> Tặng combo đồng phục, balo và nón độc quyền của Anh Bao An.</li>
                    <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-baoan-gold mt-0.5 flex-shrink-0" /> Giảm thêm 5% học phí khi Phụ huynh đóng nguyên năm.</li>
                  </ul>
                  <p className="text-sm text-baoan-teal mt-4 italic font-semibold">* Chương trình chỉ áp dụng cho 50 học sinh đăng ký sớm nhất trước ngày 30/08/2026.</p>
                </div>
              </div>

              {/* Học phí & Quy trình */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                  <div className="flex items-center gap-3 mb-6">
                    <CreditCard className="text-baoan-teal" size={28} />
                    <h3 className="font-cinzel text-xl font-bold text-baoan-dark">Biểu Phí Tham Khảo</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                      <span className="text-gray-600">Phí ghi danh</span>
                      <strong className="text-baoan-dark">2.000.000đ</strong>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                      <span className="text-gray-600">Học phí (Lớp Mầm)</span>
                      <strong className="text-baoan-dark">5.500.000đ/tháng</strong>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                      <span className="text-gray-600">Học phí (Chồi, Lá)</span>
                      <strong className="text-baoan-dark">5.000.000đ/tháng</strong>
                    </div>
                    <div className="flex justify-between items-center pb-3">
                      <span className="text-gray-600">Tiền ăn (4 bữa)</span>
                      <strong className="text-baoan-dark">1.500.000đ/tháng</strong>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                  <div className="flex items-center gap-3 mb-6">
                    <Clock className="text-baoan-teal" size={28} />
                    <h3 className="font-cinzel text-xl font-bold text-baoan-dark">Quy Trình Nhập Học</h3>
                  </div>
                  <ul className="space-y-5 relative before:absolute before:inset-y-2 before:left-[11px] before:w-[2px] before:bg-gray-200">
                    <li className="relative pl-8">
                      <div className="absolute left-0 top-1 w-6 h-6 bg-baoan-teal rounded-full flex items-center justify-center text-white text-xs font-bold border-4 border-white">1</div>
                      <h4 className="font-bold text-baoan-dark">Tư vấn & Tham quan</h4>
                    </li>
                    <li className="relative pl-8">
                      <div className="absolute left-0 top-1 w-6 h-6 bg-baoan-teal rounded-full flex items-center justify-center text-white text-xs font-bold border-4 border-white">2</div>
                      <h4 className="font-bold text-baoan-dark">Ghi danh & Đóng phí</h4>
                    </li>
                    <li className="relative pl-8">
                      <div className="absolute left-0 top-1 w-6 h-6 bg-baoan-teal rounded-full flex items-center justify-center text-white text-xs font-bold border-4 border-white">3</div>
                      <h4 className="font-bold text-baoan-dark">Nhận đồng phục & Lớp</h4>
                    </li>
                    <li className="relative pl-8">
                      <div className="absolute left-0 top-1 w-6 h-6 bg-baoan-teal rounded-full flex items-center justify-center text-white text-xs font-bold border-4 border-white">4</div>
                      <h4 className="font-bold text-baoan-dark">Ngày đầu đến trường</h4>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Hồ sơ nhập học */}
              <div className="bg-baoan-dark text-white p-8 md:p-10 rounded-3xl shadow-xl mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <FileText className="text-baoan-gold" size={28} />
                  <h3 className="font-cinzel text-2xl font-bold text-white">Hồ Sơ Cần Chuẩn Bị</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="text-baoan-gold mt-1 flex-shrink-0" size={20} />
                    <span>01 Đơn đăng ký nhập học (theo mẫu)</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="text-baoan-gold mt-1 flex-shrink-0" size={20} />
                    <span>01 Bản sao Giấy khai sinh bé</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="text-baoan-gold mt-1 flex-shrink-0" size={20} />
                    <span>01 Bản sao CCCD của Cha/Mẹ</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="text-baoan-gold mt-1 flex-shrink-0" size={20} />
                    <span>01 Sổ khám sức khỏe & tiêm ngừa</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="text-baoan-gold mt-1 flex-shrink-0" size={20} />
                    <span>04 Ảnh thẻ 3x4 của bé</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="text-baoan-gold mt-1 flex-shrink-0" size={20} />
                    <span>02 Ảnh thẻ 3x4 của người đưa đón</span>
                  </div>
                </div>
              </div>

              {/* FAQ Section */}
              <div>
                <h3 className="font-cinzel text-2xl font-bold text-baoan-dark mb-6">Câu Hỏi Thường Gặp</h3>
                <div className="space-y-4">
                  {[
                    { q: "Trường có nhận giữ bé vào Thứ Bảy không?", a: "Trường có dịch vụ giữ bé ngoài giờ và Thứ Bảy (sáng/chiều) dành cho phụ huynh có nhu cầu. Phụ huynh vui lòng liên hệ văn phòng để đăng ký thêm." },
                    { q: "Thực đơn của bé thay đổi như thế nào?", a: "Thực đơn được thay đổi theo tuần, kết hợp đa dạng các món Á - Âu, đảm bảo cung cấp đủ 4 nhóm chất dinh dưỡng cần thiết cho sự phát triển của trẻ." },
                    { q: "Phụ huynh có thể theo dõi camera lớp học không?", a: "Trường trang bị hệ thống camera chuẩn HD tại tất cả các khu vực sinh hoạt và phòng học. Tuy nhiên để đảm bảo sự riêng tư và bảo mật, camera sẽ được chia sẻ cho phụ huynh theo khung giờ nhất định hoặc khi có yêu cầu đặc biệt." }
                  ].map((faq, idx) => (
                    <div key={idx} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-baoan-teal transition-colors">
                      <details className="group">
                        <summary className="flex justify-between items-center font-bold text-baoan-dark cursor-pointer list-none p-6">
                          <span>{faq.q}</span>
                          <span className="transition group-open:rotate-180">
                            <ChevronDown size={20} className="text-baoan-teal" />
                          </span>
                        </summary>
                        <div className="text-gray-600 px-6 pb-6 pt-0 border-t border-gray-100 mt-2 pt-4">
                          <p>{faq.a}</p>
                        </div>
                      </details>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
