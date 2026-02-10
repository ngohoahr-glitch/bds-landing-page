
import React from 'react';

const Instructors: React.FC = () => {
  const instructors = [
    {
      name: 'Mr. Nguyễn Thành Nam',
      role: 'Chủ tịch Viện DSN',
      desc: 'Hơn 15 năm kinh nghiệm quản lý sàn BĐS, cố vấn cho hàng trăm dự án lớn.',
      img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400'
    },
    {
      name: 'Ms. Lệ Thanh Huyền',
      role: 'Chuyên gia Pháp lý DSN',
      desc: 'Luật sư cao cấp chuyên trách mảng dự án & chuyển nhượng BĐS.',
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
    },
    {
      name: 'Mr. Đặng Minh Quân',
      role: 'Giảng viên Marketing DSN',
      desc: 'Bậc thầy tìm kiếm khách hàng tiềm năng qua các nền tảng số.',
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400'
    }
  ];

  return (
    <div className="container mx-auto px-4 md:px-10">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Đội Ngũ Giảng Viên Viện DSN</h2>
        <div className="w-24 h-1 bg-gold mx-auto"></div>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        {instructors.map((ins, idx) => (
          <div key={idx} className="group flex flex-col items-center">
            <div className="relative mb-6">
              <div className="absolute -top-3 -right-3 w-full h-full border-2 border-gold rounded-2xl z-0 group-hover:top-0 group-hover:right-0 transition-all duration-300"></div>
              <div className="relative z-10 w-64 h-80 overflow-hidden rounded-2xl shadow-lg">
                <img 
                  src={ins.img} 
                  alt={ins.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100" 
                />
              </div>
            </div>
            <h3 className="text-xl font-bold mb-1">{ins.name}</h3>
            <p className="text-gold font-semibold text-sm uppercase mb-4 tracking-wider">{ins.role}</p>
            <p className="text-gray-500 text-center italic text-sm max-w-[250px]">
              "{ins.desc}"
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Instructors;
