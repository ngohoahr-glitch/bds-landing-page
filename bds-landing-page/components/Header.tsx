
import React from 'react';

interface HeaderProps {
  scrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ scrolled }) => {
  const navItems = [
    { label: 'Lợi ích', href: '#benefits' },
    { label: 'Lộ trình', href: '#curriculum' },
    { label: 'Giảng viên', href: '#instructors' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/90 backdrop-blur-xl shadow-lg py-3' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-4 md:px-10 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center overflow-hidden transition-transform group-hover:scale-105">
              <img 
                src="https://raw.githubusercontent.com/shadcn-ui/ui/main/apps/www/public/logo.png" 
                alt="DSN Logo" 
                className="w-full h-full object-contain filter brightness-110 contrast-125"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://i.ibb.co/VWh0LpD/dsn-logo-placeholder.png"; // Placeholder if specific link fails
                }}
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-black text-gold-main leading-none">DSN</span>
              <span className="text-[8px] md:text-[10px] uppercase font-black text-gold-dark tracking-tighter opacity-80 hidden sm:block">
                Viện Đào Tạo Phát Triển Nhà và BĐS
              </span>
            </div>
          </a>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a 
              key={item.label}
              href={item.href}
              className={`font-bold hover:text-gold-main transition-colors text-sm uppercase tracking-wider ${
                scrolled ? 'text-gray-700' : 'text-gold-dark'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a 
            href="#register"
            className="bg-gray-900 text-white px-8 py-3 rounded-full font-black shadow-xl hover:bg-gold-main transition-all text-xs uppercase tracking-[0.15em] shimmer"
          >
            Đăng ký ngay
          </a>
        </nav>

        <button className="md:hidden">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gold-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
