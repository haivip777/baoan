import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";

export default function HomeNews() {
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
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-baoan-white" id="news">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h3 className="text-baoan-gold font-bold tracking-widest text-sm uppercase mb-3">Tin tức & Sự kiện</h3>
            <h2 className="font-cinzel text-3xl md:text-4xl text-baoan-dark font-bold">
              Cập Nhật Từ Anh Bao An
            </h2>
          </div>
          <Link 
            href="/tin-tuc" 
            className="mt-6 md:mt-0 text-baoan-teal font-semibold flex items-center gap-2 hover:text-baoan-dark transition-colors"
          >
            Xem tất cả tin tức <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {news.map((item) => (
            <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group flex flex-col h-full border border-gray-100">
              {/* Image Placeholder */}
              <div className="h-56 bg-baoan-cream relative overflow-hidden">
                 <div className="absolute inset-0 bg-baoan-light/20 group-hover:scale-105 transition-transform duration-500"></div>
                 <div className="absolute top-4 left-4 px-4 py-1 rounded-full text-white text-xs font-bold tracking-wider uppercase z-10 shadow-md" style={{ backgroundColor: item.color === 'bg-baoan-teal' ? '#1E7A7F' : item.color === 'bg-baoan-gold' ? '#D4AF37' : '#0F4D57' }}>
                   {item.category}
                 </div>
                 <div className="absolute inset-0 flex items-center justify-center text-baoan-dark/50">Hình ảnh tin tức</div>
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
      </div>
    </section>
  );
}
