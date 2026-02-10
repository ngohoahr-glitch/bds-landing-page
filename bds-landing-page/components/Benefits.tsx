
import React from 'react';

const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M12 14l9-5-9-5-9 5 9 5z" />
          <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        </svg>
      ),
      title: 'Kiến thức thực chiến',
      desc: 'Học hỏi trực tiếp các tình huống giao dịch thực tế từ những chuyên gia hàng đầu tại Viện DSN.'
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: 'Giá trị bằng cấp',
      desc: 'Hỗ trợ ôn luyện và thi chứng chỉ hành nghề theo đúng quy chuẩn đào tạo của Viện DSN.'
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 005.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: 'Mạng lưới độc quyền',
      desc: 'Kết nối với cộng đồng học viên DSN và các chủ đầu tư uy tín trên toàn quốc.'
    }
  ];

  return (
    <div className="container mx-auto px-4 md:px-10 text-center">
      <h2 className="text-4xl md:text-5xl font-black mb-6 text-[#3d2b1f]">Giá Trị Vượt Trội Tại DSN</h2>
      <div className="w-20 h-1.5 bg-gold-metallic mx-auto mb-20 rounded-full"></div>

      <div className="grid md:grid-cols-3 gap-10">
        {benefits.map((benefit, idx) => (
          <div 
            key={idx} 
            className="group relative p-10 bg-white rounded-[32px] shadow-[0_10px_50px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_80px_rgba(179,135,40,0.15)] transition-all duration-500 border border-gray-100"
          >
            <div className="w-20 h-20 bg-gold-metallic text-[#3d2b1f] rounded-[24px] flex items-center justify-center mb-8 mx-auto group-hover:rotate-6 transition-transform shadow-lg">
              {benefit.icon}
            </div>
            <h3 className="text-2xl font-black mb-4 text-[#3d2b1f]">{benefit.title}</h3>
            <p className="text-gray-500 leading-relaxed font-medium">{benefit.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Benefits;
