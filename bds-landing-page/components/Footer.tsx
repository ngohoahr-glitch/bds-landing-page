
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-24 pb-12 text-gray-800 border-t border-gold-royal/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gold-royal"></div>
      
      <div className="container mx-auto px-4 md:px-10">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
          <div className="text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-gold-soft rounded-3xl flex items-center justify-center p-3 border border-gold-royal/30 shadow-sm">
                <img src="https://i.ibb.co/VWh0LpD/dsn-logo-placeholder.png" alt="DSN Large Logo" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col justify-center">
                <div className="font-black text-4xl tracking-tighter text-gold-main mb-1">DSN</div>
                <p className="text-gold-dark font-black text-lg">VIỆN ĐÀO TẠO PHÁT TRIỂN NHÀ VÀ BĐS</p>
              </div>
            </div>
            <p className="text-gray-500 font-medium max-w-md leading-relaxed">
              Tổ chức tiên phong cung cấp giải pháp giáo dục thực chiến, góp phần chuyên nghiệp hóa đội ngũ môi giới và phát triển dự án tại Việt Nam.
            </p>
          </div>

          <div className="flex flex-wrap justify-center md:justify-start gap-10 text-gray-400 font-black text-[10px] uppercase tracking-[0.2em] pt-4">
            <div className="flex flex-col gap-4">
              <p className="text-gold-main mb-2">DANH MỤC</p>
              <a href="#" className="hover:text-gold-main transition-colors">Về chúng tôi</a>
              <a href="#" className="hover:text-gold-main transition-colors">Khóa đào tạo</a>
              <a href="#" className="hover:text-gold-main transition-colors">Giảng viên</a>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-gold-main mb-2">HỖ TRỢ</p>
              <a href="#" className="hover:text-gold-main transition-colors">Chính sách bảo mật</a>
              <a href="#" className="hover:text-gold-main transition-colors">Quy trình đăng ký</a>
              <a href="#" className="hover:text-gold-main transition-colors">Liên hệ</a>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-6 pt-4">
            <p className="text-gold-main text-[10px] font-black uppercase tracking-[0.2em]">KẾT NỐI VỚI DSN</p>
            <div className="flex gap-4">
              {[1, 2, 3].map((i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-gold-soft border border-gold-royal/20 flex items-center justify-center text-gold-main hover:bg-gold-main hover:text-white transition-all transform hover:-translate-y-2 shadow-sm">
                  