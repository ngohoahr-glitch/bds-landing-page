
import React, { useState } from 'react';

const RegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => setStatus('success'), 1500);
  };

  return (
    <div className="container mx-auto px-4 md:px-10 relative z-10">
      <div className="max-w-6xl mx-auto bg-white rounded-[48px] shadow-[0_40px_100px_rgba(179,135,40,0.3)] overflow-hidden flex flex-col lg:flex-row">
        
        {/* Left Side: Radiant Gold Info */}
        <div className="lg:w-2/5 p-12 md:p-16 flex flex-col justify-center bg-gray-900 text-white">
          <h2 className="text-4xl font-black mb-8 leading-tight">
            Gia nhập <br />
            <span className="text-gold-main">Giới tinh hoa</span> <br />
            Bất động sản
          </h2>
          <p className="text-gray-400 text-lg font-medium mb-12">
            Nhận ưu đãi <span className="text-white font-black underline decoration-gold-main underline-offset-8">40% HỌC PHÍ</span> khi đăng ký ngay hôm nay.
          </p>

          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-gold-main">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p className="text-[10px] uppercase font-black text-gray-500 tracking-widest mb-1">Hỗ trợ 24/7</p>
                <p className="text-2xl font-black tracking-tight text-white">0900.DSN.888</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Luxury Form */}
        <div className="lg:w-3/5 p-12 md:p-20 bg-white">
          {status === 'success' ? (
            <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in">
               <div className="w-24 h-24 bg-gold-royal text-gold-main rounded-full flex items-center justify-center mb-8 shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-3xl font-black mb-4 text-gray-900">Tuyệt vời!</h3>
              <p className="text-gray-500 font-bold max-w-xs mx-auto">Chuyên viên Viện DSN đã nhận yêu cầu và sẽ gọi cho bạn ngay.</p>
              <button 
                onClick={() => setStatus('idle')}
                className="mt-10 px-10 py-4 rounded-full bg-gray-100 text-gray-600 font-black hover:bg-gold-main hover:text-white transition-all"
              >
                Gửi lại yêu cầu
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="relative">
                <label className="block text-[10px] font-black text-gray-400 mb-3 uppercase tracking-widest">Họ tên học viên</label>
                <input 
                  type="text" 
                  required
                  placeholder="Nguyễn Văn A" 
                  className="w-full px-8 py-5 rounded-2xl bg-gray-50 border-2 border-gray-50 focus:border-gold-main focus:bg-white transition-all outline-none font-bold text-gray-800"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 mb-3 uppercase tracking-widest">Số điện thoại</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="09xx xxx xxx" 
                    className="w-full px-8 py-5 rounded-2xl bg-gray-50 border-2 border-gray-50 focus:border-gold-main focus:bg-white transition-all outline-none font-bold text-gray-800"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 mb-3 uppercase tracking-widest">Email</label>
                  <input 
                    type="email" 
                    required
                    placeholder="email@example.com" 
                    className="w-full px-8 py-5 rounded-2xl bg-gray-50 border-2 border-gray-50 focus:border-gold-main focus:bg-white transition-all outline-none font-bold text-gray-800"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={status === 'loading'}
                className="w-full py-6 bg-gold-main text-white rounded-2xl font-black text-xl shadow-2xl hover:scale-[1.02] hover:brightness-110 active:scale-95 transition-all disabled:opacity-50 shimmer"
              >
                {status === 'loading' ? 'ĐANG XỬ LÝ...' : 'ĐĂNG KÝ NHẬN TƯ VẤN VIP'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;
