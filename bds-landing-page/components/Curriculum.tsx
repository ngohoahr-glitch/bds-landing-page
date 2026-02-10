
import React, { useState } from 'react';

const Curriculum: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const modules = [
    {
      title: 'Tổng quan thị trường & Pháp lý',
      content: ['Thị trường BĐS 2025', 'Luật đất đai mới nhất', 'Quy hoạch & Kiểm tra sổ đỏ']
    },
    {
      title: 'Kỹ năng tìm nguồn & Thẩm định',
      content: ['Săn nguồn hàng VIP', 'Kỹ thuật thẩm định giá', 'Phân tích dự án tiềm năng']
    },
    {
      title: 'Đàm phán & Chốt Deal triệu đô',
      content: ['Tâm lý khách hàng thượng lưu', 'Xử lý từ chối chuyên nghiệp', 'Quy trình đặt cọc an toàn']
    },
    {
      title: 'Marketing cá nhân hóa chuyên sâu',
      content: ['Xây dựng nhân hiệu uy tín', 'Kênh Marketing 0 đồng', 'Quảng cáo đa nền tảng']
    }
  ];

  return (
    <div className="container mx-auto px-4 md:px-10">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-black mb-6 text-gold-dark">Lộ Trình Đào Tạo</h2>
        <div className="w-20 h-2 bg-gold-main mx-auto rounded-full"></div>
      </div>

      <div className="max-w-4xl mx-auto space-y-6">
        {modules.map((mod, idx) => (
          <div key={idx} className="group bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gold-royal/10">
            <button 
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full flex items-center justify-between p-8 text-left focus:outline-none"
            >
              <div className="flex items-center gap-6">
                <span className="w-16 h-16 rounded-2xl bg-gold-royal text-gold-dark flex items-center justify-center font-black text-2xl shadow-inner group-hover:scale-110 transition-transform">
                  {idx + 1}
                </span>
                <h3 className="text-xl md:text-2xl font-black text-gray-800 group-hover:text-gold-main transition-colors">{mod.title}</h3>
              </div>
              <div className={`w-12 h-12 rounded-full border-2 border-gold-royal/20 flex items-center justify-center transition-all ${openIndex === idx ? 'bg-gold-main text-white rotate-180' : 'text-gold-main'}`}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>
            
            <div className={`transition-all duration-500 ease-in-out ${
              openIndex === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
            }`}>
              <div className="px-8 pb-10 pt-4 grid md:grid-cols-2 gap-4 bg-[#fffdf5]">
                {mod.content.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-gold-royal/10 shadow-sm hover:border-gold-main transition-all">
                    <div className="w-3 h-3 rounded-full bg-gold-main"></div>
                    <span className="text-gray-700 font-bold">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Curriculum;
