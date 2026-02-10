
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-gold-royal">
      {/* Background Overlay with Texture */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Architecture" 
          className="w-full h-full object-cover opacity-20 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/5"></div>
      </div>

      <div className="container mx-auto px-4 md:px-10 relative z-10 flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-3/5 text-gold-dark">
          <div className="flex items-center gap-3 bg-white/80 backdrop-blur-md px-5 py-2.5 rounded-full mb-8 shadow-sm border border-gold-royal w-fit">
            <img src="https://i.ibb.co/VWh0LpD/dsn-logo-placeholder.png" alt="Mini Logo" className="w-5 h-5 object-contain" />
            <span className="text-gold-dark text-[10px] font-black uppercase tracking-[0.2em]">
              Khai giảng khóa mới 2025
            </span>
          </div>
          
          <h1 className="text-4xl md:text-7xl font-black leading-[1.1] mb-8 drop-shadow-sm uppercase">
            TƯ DUY ĐỘT PHÁ <br />
            <span className="text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.1)]">BẤT ĐỘNG SẢN</span> <br />
            THẾ HỆ MỚI
          </h1>

          <p className="text-gray-700 text-lg md:text-xl mb-12 max-w-xl leading-relaxed font-medium">
            Viện <span className="text-gold-main font-black">DSN</span> mang đến chương trình đào tạo chuyên sâu, giúp học viên làm chủ pháp lý và kỹ năng chốt deal thực chiến.
          </p>

          <div className="grid grid-cols-2 gap-8 mb-12 max-w-lg">
            <div className="relative pl-6">
              <div className="absolute left-0 top-0 w-1.5 h-full bg-gold-main rounded-full"></div>
              <p className="text-gold-dark/60 text-[10px] uppercase tracking-widest font-black mb-1">Thời gian học</p>
              <p className="text-2xl font-black text-gold-dark">26.02.2025</p>
            </div>
            <div className="relative pl-6">
              <div className="absolute left-0 top-0 w-1.5 h-full bg-gold-main rounded-full"></div>
              <p className="text-gold-dark/60 text-[10px] uppercase tracking-widest font-black mb-1">Hình thức</p>
              <p className="text-2xl font-black text-gold-dark">DSN LIVE-Vip</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6">
            <a 
              href="#register" 
              className="px-12 py-5 bg-gray-900 text-white rounded-2xl font-black text-center hover:bg-gold-main transition-all shadow-2xl shimmer text-lg"
            >
              ĐĂNG KÝ NGAY
            </a>
            <div className="flex items-center gap-4 px-8 py-5 bg-white/40 backdrop-blur-xl rounded-2xl border border-white/60 shadow-inner">
               <div className="w-12 h-12 rounded-full bg-gold-main flex items-center justify-center shadow-lg overflow-hidden">
                 <img src="https://i.ibb.co/VWh0LpD/dsn-logo-placeholder.png" alt="DSN Icon" className="w-8 h-8 object-contain brightness-0 invert" />
               </div>
              <span className="font-black text-sm tracking-tight text-gold-dark">Chứng chỉ đào tạo uy tín từ Viện DSN</span>
            </div>
          </div>
        </div>

        <div className="lg:w-2/5 relative flex justify-center">
          <div className="relative w-full max-w-md">
            <div className="absolute -inset-10 bg-white/30 rounded-full blur-[100px]"></div>
            <div className="relative z-20 overflow-hidden rounded-[40px] border-[12px] border-white/60 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700">
              <img 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800" 
                alt="Professional Training" 
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
            {/* Floating Info */}
            <div className="absolute -bottom-6 -left-10 z-30 bg-white/95 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-gold-royal/20 flex items-center gap-4">
              <div className="w-14 h-14 bg-gold-soft rounded-2xl flex items-center justify-center border border-gold-royal/20">
                <img src="https://i.ibb.co/VWh0LpD/dsn-logo-placeholder.png" alt="DSN Logo Badge" className="w-10 h-10 object-contain" />
              </div>
              <div>
                <p className="text-2xl font-black text-gold-main leading-none">12+ Năm</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Kinh nghiệm đào tạo</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
