import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";

export default function NewsPage() {
  const news = [
    {
      id: 1,
      title: "Nuôi dưỡng hôm nay - Tỏa sáng ngày mai",
      date: "12 Tháng 6, 2026",
      desc: "Nơi mỗi đứa trẻ được yêu thương, nuôi dưỡng toàn diện để lớn lên khỏe mạnh, an yên và tỏa sáng trong tương lai.",
      category: "Câu chuyện giáo dục",
      color: "bg-baoan-teal"
    },
    {
      id: 2,
      title: "Thông báo lịch nghỉ hè năm học 2025-2026",
      date: "05 Tháng 6, 2026",
      desc: "Kính gửi quý phụ huynh lịch nghỉ hè chính thức và các hoạt động ngoại khóa tự chọn trong mùa hè này.",
      category: "Thông báo",
      color: "bg-baoan-gold"
    },
    {
      id: 3,
      title: "Làm thế nào để trẻ tự lập ngay từ nhỏ?",
      date: "28 Tháng 5, 2026",
      desc: "Chia sẻ từ chuyên gia tâm lý học đường về các phương pháp rèn luyện tính tự lập cho trẻ mầm non.",
      category: "Cẩm nang phụ huynh",
      color: "bg-baoan-dark"
    },
    {
      id: 4,
      title: "Hình ảnh Lễ hội mùa Xuân 2026",
      date: "15 Tháng 2, 2026",
      desc: "Những khoảnh khắc đáng yêu của các con trong trang phục truyền thống tham gia lễ hội gói bánh chưng.",
      category: "Hoạt động",
      color: "bg-baoan-teal"
    },
    {
      id: 5,
      title: "Thực đơn dinh dưỡng Tháng 6",
      date: "01 Tháng 6, 2026",
      desc: "Cập nhật thực đơn mới nhất với các món ăn giàu dinh dưỡng, đảm bảo an toàn vệ sinh thực phẩm cho bé.",
      category: "Dinh dưỡng",
      color: "bg-baoan-light"
    },
    {
      id: 6,
      title: "Khám phá phòng học Montessori mới",
      date: "10 Tháng 5, 2026",
      desc: "Trường vừa trang bị thêm phòng học chuyên dụng với đầy đủ giáo cụ Montessori chuẩn quốc tế.",
      category: "Tin tức trường",
      color: "bg-baoan-gold"
    }
  ];

  return (
    <main className="min-h-screen bg-baoan-white">
      <Header />
      
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-baoan-dark text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="font-cinzel text-4xl md:text-5xl font-bold mb-4">Tin Tức & Sự Kiện</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">Cập nhật những hoạt động mới nhất và các bài viết hữu ích từ Anh Bao An Preschool.</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((item) => (
              <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group flex flex-col h-full border border-gray-100">
                {/* Image Placeholder */}
                <div className="h-56 bg-baoan-cream relative overflow-hidden">
                   <div className="absolute inset-0 bg-baoan-light/20 group-hover:scale-105 transition-transform duration-500"></div>
                   <div className="absolute top-4 left-4 px-4 py-1 rounded-full text-white text-xs font-bold tracking-wider uppercase z-10 shadow-md" style={{ backgroundColor: item.color === 'bg-baoan-teal' ? '#1E7A7F' : item.color === 'bg-baoan-gold' ? '#D4AF37' : item.color === 'bg-baoan-light' ? '#7FB9BF' : '#0F4D57' }}>
                     {item.category}
                   </div>
                   <div className="absolute inset-0 flex items-center justify-center text-baoan-dark/50">Hình ảnh minh họa</div>
                </div>
                
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                    <Calendar size={16} />
                    <span>{item.date}</span>
                  </div>
                  
                  <h3 className="font-bold text-xl text-baoan-dark mb-4 group-hover:text-baoan-teal transition-colors">
                    <Link href={`/tin-tuc/${item.id}`}>
                      {item.title}
                    </Link>
                  </h3>
                  
                  <p className="text-gray-600 line-clamp-3 mb-6 flex-grow">
                    {item.desc}
                  </p>
                  
                  <Link href={`/tin-tuc/${item.id}`} className="text-baoan-gold font-semibold uppercase tracking-wider text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    Đọc tiếp <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 flex justify-center">
            <button className="px-8 py-3 rounded-full border-2 border-baoan-dark text-baoan-dark font-semibold hover:bg-baoan-dark hover:text-white transition-colors">
              Tải thêm bài viết
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
