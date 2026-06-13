import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function HomeAbout() {
  const features = [
    "Cơ sở vật chất hiện đại, an toàn",
    "Chương trình học chuẩn quốc tế",
    "Đội ngũ giáo viên tận tâm, yêu trẻ",
    "Thực đơn dinh dưỡng khoa học"
  ];

  return (
    <section className="py-20 md:py-32 bg-baoan-cream/30" id="about">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left Image */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative aspect-square w-full max-w-[500px] mx-auto">
              <div className="absolute inset-0 bg-baoan-gold/20 rounded-[40px] rotate-6 transform transition-transform hover:rotate-12 duration-500"></div>
              <div className="absolute inset-0 rounded-[40px] overflow-hidden border-8 border-white shadow-xl z-10">
                <div className="w-full h-full bg-baoan-light/50 flex items-center justify-center">
                   <span className="text-baoan-dark">Hình ảnh học sinh (Placeholder)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="w-full lg:w-1/2">
            <h3 className="text-baoan-gold font-bold tracking-widest text-sm uppercase mb-3">Về chúng tôi</h3>
            <h2 className="font-cinzel text-3xl md:text-4xl text-baoan-dark font-bold mb-6 leading-tight">
              Nơi nuôi dưỡng <br />
              <span className="text-baoan-teal">Những hạt mầm tương lai</span>
            </h2>
            
            <p className="text-gray-700 mb-6 text-lg leading-relaxed">
              Tại Anh Bao An Preschool, chúng tôi tin rằng mỗi đứa trẻ đều là một thiên tài với những tiềm năng riêng biệt. 
              Trường hướng tới việc xây dựng một môi trường giáo dục tôn trọng sự khác biệt, đề cao tình yêu thương và rèn luyện những giá trị cốt lõi: <strong>Thân Khỏe - Tâm An - Trí Sáng</strong>.
            </p>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="text-baoan-gold w-6 h-6 flex-shrink-0" />
                  <span className="text-gray-800 font-medium">{feature}</span>
                </li>
              ))}
            </ul>

            <Link 
              href="/ve-chung-toi"
              className="inline-block border-2 border-baoan-dark text-baoan-dark px-8 py-3 rounded-full font-bold hover:bg-baoan-dark hover:text-white transition-all"
            >
              Xem chi tiết
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
