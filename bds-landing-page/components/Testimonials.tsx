
import React from 'react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: 'Hoàng Anh Tuấn',
      title: 'Môi giới tự do - TP. HCM',
      comment: 'Khóa học rất thực tế. Tôi đã chốt được 2 hợp đồng ngay trong tháng đầu tiên áp dụng các kỹ năng đàm phán mà thầy Nam chia sẻ. Cảm ơn Viện DSN rất nhiều!',
      img: 'https://i.pravatar.cc/150?u=1'
    },
    {
      name: 'Phan Thu Hà',
      title: 'Nhân viên kinh doanh - Vinhomes',
      comment: 'Nội dung pháp lý cực kỳ chi tiết, giúp tôi tự tin hơn khi tư vấn cho khách hàng. Viện DSN là lựa chọn không thể bỏ qua cho người mới bắt đầu.',
      img: 'https://i.pravatar.cc/150?u=2'
    }
  ];

  return (
    <div className="container mx-auto px-4 md:px-10">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Học Viên Nói Gì Về DSN</h2>
        <div className="w-24 h-1 bg-gold mx-auto"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {reviews.map((rev, idx) => (
          <div key={idx} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl relative">
            <div className="flex gap-1 text-gold mb-6">
              {[...Array(5)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-gray-700 italic mb-8 text-lg leading-relaxed">
              "{rev.comment}"
            </p>
            <div className="flex items-center gap-4">
              <img src={rev.img} alt={rev.name} className="w-14 h-14 rounded-full border-2 border-gold" />
              <div>
                <h4 className="font-bold text-gray-900">{rev.name}</h4>
                <p className="text-gray-500 text-sm">{rev.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
