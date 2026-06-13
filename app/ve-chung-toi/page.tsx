import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CheckCircle2, Award, Users, Home, BookOpen, Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-baoan-white">
      <Header />
      
      {/* Page Header */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-baoan-dark text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10 bg-cover bg-center"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="font-cinzel text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Về Chúng Tôi</h1>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
            Hành trình xây dựng một môi trường giáo dục hạnh phúc, nơi mỗi đứa trẻ được nuôi dưỡng bằng tình yêu thương và sự tôn trọng để phát triển toàn diện.
          </p>
        </div>
      </section>

      {/* Câu chuyện thành lập */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="w-full lg:w-1/2">
              <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-baoan-cream">
                 <div className="absolute inset-0 flex items-center justify-center text-baoan-dark/50 font-medium">
                   Hình ảnh khánh thành / lịch sử trường
                 </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <h3 className="text-baoan-gold font-bold tracking-widest text-sm uppercase mb-3">Lịch sử hình thành</h3>
              <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-baoan-dark mb-6">Câu Chuyện Của Anh Bao An</h2>
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                Được thành lập từ tình yêu trẻ thơ vô bờ bến và trăn trở về một môi trường mầm non lý tưởng, Anh Bao An Preschool ra đời với mong muốn trở thành <strong>"Ngôi nhà thứ hai"</strong> thực sự của các bé.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                Chúng tôi thấu hiểu rằng giai đoạn 0-6 tuổi là thời kỳ vàng quyết định sự hình thành nhân cách và trí tuệ của trẻ. Thay vì áp lực thành tích, chúng tôi chọn hướng tiếp cận tôn trọng nhịp độ phát triển tự nhiên, cho phép trẻ tự do khám phá và học hỏi thông qua trải nghiệm.
              </p>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                  <div className="w-12 h-12 bg-baoan-teal/10 rounded-full flex items-center justify-center text-baoan-teal">
                    <Award size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-2xl text-baoan-dark">5+</h4>
                    <span className="text-sm text-gray-500">Năm kinh nghiệm</span>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                  <div className="w-12 h-12 bg-baoan-gold/10 rounded-full flex items-center justify-center text-baoan-gold">
                    <Users size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-2xl text-baoan-dark">500+</h4>
                    <span className="text-sm text-gray-500">Bé đã tốt nghiệp</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tầm nhìn, Sứ mệnh, Triết lý */}
      <section className="py-16 md:py-24 bg-baoan-cream/30">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-baoan-dark mb-6">Tầm Nhìn & Sứ Mệnh</h2>
            <p className="text-gray-600 text-lg">Kim chỉ nam cho mọi hoạt động giáo dục và chăm sóc tại Anh Bao An Preschool.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-3xl shadow-lg border-t-4 border-baoan-teal hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-baoan-teal/10 rounded-2xl flex items-center justify-center text-baoan-teal mb-6">
                <BookOpen size={32} />
              </div>
              <h3 className="font-cinzel text-2xl font-bold text-baoan-dark mb-4">Tầm nhìn</h3>
              <p className="text-gray-600 leading-relaxed">
                Trở thành hệ thống trường mầm non tiên phong trong việc kết hợp giáo dục toàn diện, tạo ra môi trường học tập hạnh phúc, hiện đại và chuẩn mực quốc tế tại khu vực.
              </p>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-lg border-t-4 border-baoan-gold hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-baoan-gold/10 rounded-2xl flex items-center justify-center text-baoan-gold mb-6">
                <Heart size={32} />
              </div>
              <h3 className="font-cinzel text-2xl font-bold text-baoan-dark mb-4">Sứ mệnh</h3>
              <p className="text-gray-600 leading-relaxed">
                Nuôi dưỡng những công dân toàn cầu tương lai có thể lực tốt, tâm hồn lương thiện và trí tuệ sáng ngời. Khơi dậy tình yêu học hỏi suốt đời ở mỗi em bé.
              </p>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-lg border-t-4 border-baoan-dark hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-baoan-dark/5 rounded-2xl flex items-center justify-center text-baoan-dark mb-6">
                <Home size={32} />
              </div>
              <h3 className="font-cinzel text-2xl font-bold text-baoan-dark mb-4">Triết lý</h3>
              <p className="text-gray-600 leading-relaxed">
                "Thân Khỏe - Tâm An - Trí Sáng". Giáo dục không phải là đổ đầy một cái bình, mà là thắp lên một ngọn lửa. Chúng tôi luôn tôn trọng sự phát triển tự nhiên của trẻ.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Đội ngũ giáo viên & Cơ sở vật chất */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          {/* Cơ sở vật chất */}
          <div className="flex flex-col md:flex-row-reverse gap-12 items-center mb-24">
            <div className="w-full md:w-1/2">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square bg-baoan-light/20 rounded-3xl overflow-hidden flex items-center justify-center font-medium text-gray-500">Không gian Lớp học</div>
                <div className="aspect-square bg-baoan-teal/20 rounded-3xl overflow-hidden flex items-center justify-center mt-8 font-medium text-gray-500">Khuôn viên Sân chơi</div>
              </div>
            </div>
            <div className="w-full md:w-1/2 pr-0 md:pr-12">
              <h3 className="text-baoan-gold font-bold tracking-widest text-sm uppercase mb-3">Môi trường học tập</h3>
              <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-baoan-dark mb-6">Cơ Sở Vật Chất Hiện Đại</h2>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="text-baoan-gold mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold text-xl text-baoan-dark mb-2">Không gian xanh mát, an toàn</h4>
                    <p className="text-gray-600">Sân chơi ngoài trời rộng rãi, trải thảm cỏ êm ái cùng hệ thống đồ chơi vận động nhập khẩu đạt tiêu chuẩn an toàn cao nhất.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="text-baoan-gold mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold text-xl text-baoan-dark mb-2">Phòng học tràn ngập ánh sáng</h4>
                    <p className="text-gray-600">Thiết kế không gian mở tối ưu ánh sáng tự nhiên, trang bị máy lạnh, máy lọc không khí và giáo cụ đa dạng phong phú.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="text-baoan-gold mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold text-xl text-baoan-dark mb-2">Bếp ăn một chiều đạt chuẩn</h4>
                    <p className="text-gray-600">Đảm bảo vệ sinh an toàn thực phẩm tuyệt đối, thực đơn đa dạng được chuyên gia dinh dưỡng thiết kế riêng cho từng độ tuổi.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Đội ngũ giáo viên */}
          <div className="text-center max-w-3xl mx-auto mb-16">
             <h3 className="text-baoan-gold font-bold tracking-widest text-sm uppercase mb-3">Người đồng hành</h3>
             <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-baoan-dark mb-6">Đội Ngũ Giáo Viên Tận Tâm</h2>
             <p className="text-gray-600 text-lg">Những "Người mẹ thứ hai" luôn dang rộng vòng tay yêu thương, thấu hiểu và kiên nhẫn dẫn dắt các con trên từng chặng đường phát triển đầu đời.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[1,2,3,4].map((item) => (
              <div key={item} className="text-center group cursor-pointer">
                <div className="aspect-[3/4] bg-baoan-cream rounded-[40px] overflow-hidden mb-6 relative shadow-md group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2 border-4 border-transparent group-hover:border-baoan-gold">
                  <div className="absolute inset-0 bg-baoan-dark/5 group-hover:bg-transparent transition-colors duration-300"></div>
                  <div className="w-full h-full flex items-center justify-center text-gray-400 font-medium">Ảnh giáo viên {item}</div>
                </div>
                <h4 className="font-bold text-xl text-baoan-dark mb-1">Cô Nguyễn Văn A</h4>
                <p className="text-baoan-teal font-medium">Giáo viên Khối Chồi</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
