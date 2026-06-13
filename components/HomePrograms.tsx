import Link from "next/link";
import { Sparkles, Palette, Music, Gamepad2 } from "lucide-react";

export default function HomePrograms() {
  const programs = [
    {
      id: 1,
      title: "Lớp Mầm (3-4 tuổi)",
      desc: "Phát triển ngôn ngữ, vận động thô và kỹ năng tự phục vụ cơ bản.",
      icon: <Sparkles className="w-8 h-8 text-baoan-gold" />,
      color: "bg-baoan-teal/10"
    },
    {
      id: 2,
      title: "Lớp Chồi (4-5 tuổi)",
      desc: "Khám phá thế giới xung quanh, phát triển tư duy logic và cảm xúc xã hội.",
      icon: <Palette className="w-8 h-8 text-baoan-gold" />,
      color: "bg-baoan-gold/10"
    },
    {
      id: 3,
      title: "Lớp Lá (5-6 tuổi)",
      desc: "Trang bị hành trang tiền tiểu học, rèn luyện sự tập trung và tự lập.",
      icon: <Music className="w-8 h-8 text-baoan-gold" />,
      color: "bg-baoan-light/20"
    },
    {
      id: 4,
      title: "Ngoại khóa & Năng khiếu",
      desc: "Phát triển toàn diện qua các lớp học Vẽ, Tiếng Anh, Võ thuật, Âm nhạc.",
      icon: <Gamepad2 className="w-8 h-8 text-baoan-gold" />,
      color: "bg-baoan-cream"
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-white" id="programs">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h3 className="text-baoan-gold font-bold tracking-widest text-sm uppercase mb-3">Chương trình học</h3>
          <h2 className="font-cinzel text-3xl md:text-4xl text-baoan-dark font-bold">
            Phát Triển Toàn Diện Theo Từng Độ Tuổi
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
            Các chương trình được thiết kế đặc biệt dựa trên tâm sinh lý của từng độ tuổi, kết hợp linh hoạt các phương pháp giáo dục hiện đại.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((prog) => (
            <div 
              key={prog.id} 
              className="bg-white rounded-3xl p-8 border border-gray-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2 flex flex-col h-full"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${prog.color} group-hover:scale-110 transition-transform duration-300`}>
                {prog.icon}
              </div>
              <h3 className="text-xl font-bold text-baoan-dark mb-3 font-cinzel">{prog.title}</h3>
              <p className="text-gray-600 leading-relaxed flex-grow">{prog.desc}</p>
              
              <Link 
                href="/chuong-trinh" 
                className="mt-6 text-baoan-teal font-semibold flex items-center gap-2 group-hover:text-baoan-gold transition-colors"
              >
                Tìm hiểu thêm 
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
