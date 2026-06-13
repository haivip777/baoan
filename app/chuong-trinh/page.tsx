import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Sparkles, Palette, Music, Gamepad2 } from "lucide-react";

export default function ProgramsPage() {
  const programs = [
    {
      title: "Lớp Mầm (3-4 tuổi)",
      desc: "Giai đoạn vàng để trẻ bắt đầu khám phá thế giới xung quanh một cách có ý thức. Tại lớp Mầm, các bé sẽ được tập trung phát triển vốn từ vựng, khả năng giao tiếp cơ bản, cũng như các kỹ năng tự phục vụ bản thân như tự xúc ăn, đi vệ sinh, cất dọn đồ chơi.",
      icon: <Sparkles className="w-10 h-10 text-baoan-gold" />,
      color: "bg-baoan-teal/10",
      imageClass: "bg-baoan-teal/20"
    },
    {
      title: "Lớp Chồi (4-5 tuổi)",
      desc: "Trẻ bắt đầu có nhu cầu kết nối xã hội cao hơn. Các hoạt động tại lớp Chồi hướng tới việc dạy trẻ cách chia sẻ, hợp tác, nhận biết cảm xúc của bản thân và người khác. Đồng thời, tư duy logic và sáng tạo cũng được kích thích qua các trò chơi lắp ráp, kể chuyện.",
      icon: <Palette className="w-10 h-10 text-baoan-gold" />,
      color: "bg-baoan-gold/10",
      imageClass: "bg-baoan-gold/20"
    },
    {
      title: "Lớp Lá (5-6 tuổi)",
      desc: "Trọng tâm của lớp Lá là chuẩn bị hành trang vững chắc cho trẻ bước vào lớp 1. Trẻ sẽ làm quen với chữ cái, con số thông qua các trò chơi vận động và thực hành. Rèn luyện sự tập trung, kỷ luật và khả năng giải quyết vấn đề đơn giản.",
      icon: <Music className="w-10 h-10 text-baoan-gold" />,
      color: "bg-baoan-light/20",
      imageClass: "bg-baoan-light/30"
    },
    {
      title: "Ngoại khóa & Năng khiếu",
      desc: "Bên cạnh chương trình học chính khóa, trường tổ chức các lớp năng khiếu (Mỹ thuật, Âm nhạc, Võ thuật, Tiếng Anh với người bản xứ) giúp phát hiện và bồi dưỡng tài năng tiềm ẩn của mỗi trẻ, đồng thời giúp trẻ tự tin hơn trong giao tiếp.",
      icon: <Gamepad2 className="w-10 h-10 text-baoan-gold" />,
      color: "bg-baoan-cream",
      imageClass: "bg-baoan-cream"
    }
  ];

  return (
    <main className="min-h-screen bg-baoan-white">
      <Header />
      
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-baoan-dark text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="font-cinzel text-4xl md:text-5xl font-bold mb-4">Chương Trình Học</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">Thiết kế khoa học, linh hoạt, phù hợp với từng giai đoạn phát triển của trẻ nhỏ.</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="space-y-16">
            {programs.map((prog, index) => (
              <div key={index} className={`flex flex-col md:flex-row gap-8 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className={`w-full md:w-1/2 aspect-video rounded-3xl overflow-hidden relative flex items-center justify-center ${prog.imageClass}`}>
                  <span className="text-baoan-dark/50 font-medium">Hình ảnh lớp học {index+1}</span>
                </div>
                <div className="w-full md:w-1/2">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${prog.color}`}>
                    {prog.icon}
                  </div>
                  <h2 className="font-cinzel text-3xl font-bold text-baoan-dark mb-4">{prog.title}</h2>
                  <p className="text-gray-600 leading-relaxed text-lg">{prog.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
