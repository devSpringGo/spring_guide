import { Routes, Route, Link } from 'react-router-dom';
import { Search, Menu, X, User, Bell, MapPin, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CATEGORIES, PILOT_CITY } from './constants';
import { ChatBot } from './components/ChatBot';
import { CategoryPage } from './components/CategoryPage';
import { GuidePage } from './components/GuidePage';
import { GuidesPage } from './components/GuidesPage';
import { MOCK_GUIDES } from './mockData';
import { GuideCard } from './components/GuideCard';
import { AuthModal } from './components/AuthModal';

// Pages (to be created)
const Home = () => (
  <div className="space-y-12 pb-20">
    {/* Hero Section */}
    <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-stone-900 text-white">
      <div className="absolute inset-0 opacity-40">
        <img 
          src="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=2000" 
          alt="Vietnam Landscape" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="relative z-10 max-w-4xl w-full px-6 text-center space-y-8">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold tracking-tight"
        >
          Chào mừng bạn đến <span className="text-orange-500">{PILOT_CITY}</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl md:text-2xl text-stone-200 font-light"
        >
          Người bạn địa phương đồng hành cùng bạn trong mọi hành trình.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative max-w-2xl mx-auto"
        >
          <div className="flex items-center bg-white rounded-2xl shadow-2xl overflow-hidden p-2">
            <Search className="w-6 h-6 text-stone-400 ml-4" />
            <input 
              type="text" 
              placeholder="Bạn muốn tìm gì hôm nay? (Ví dụ: bún hến, phòng trọ, xe buýt...)"
              className="w-full px-4 py-3 text-stone-800 focus:outline-none text-lg"
            />
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-medium transition-colors">
              Tìm kiếm
            </button>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Categories Grid */}
    <section className="max-w-7xl mx-auto px-6">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-stone-900">Khám phá theo danh mục</h2>
        <Link to="/categories" className="text-orange-600 font-medium hover:underline">Xem tất cả</Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {CATEGORIES.map((cat, idx) => (
          <Link key={cat.id} to={`/category/${cat.id}`}>
            <motion.div
              whileHover={{ y: -5 }}
              className="flex flex-col items-center p-6 bg-white rounded-3xl border border-stone-100 shadow-sm hover:shadow-md transition-all cursor-pointer group h-full"
            >
              <div className={`${cat.color} p-4 rounded-2xl text-white mb-4 group-hover:scale-110 transition-transform`}>
                <cat.icon className="w-8 h-8" />
              </div>
              <span className="font-semibold text-stone-800 text-center">{cat.label}</span>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>

    {/* Featured Guides Section */}
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-3">
          <BookOpen className="w-8 h-8 text-orange-500" />
          <h2 className="text-3xl font-bold text-stone-900">Cẩm nang cho người mới</h2>
        </div>
        <Link to="/guides" className="text-orange-600 font-medium hover:underline">Xem tất cả</Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {MOCK_GUIDES.map((guide) => (
          <GuideCard key={guide.id} guide={guide} />
        ))}
      </div>
    </section>

    {/* Featured Places Section */}
    <section className="bg-stone-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-stone-900">Địa điểm nổi bật</h2>
            <p className="text-stone-500 mt-2">Được cộng đồng địa phương đánh giá cao nhất</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-stone-100">
              <div className="h-56 bg-stone-200 relative">
                <img 
                  src={`https://picsum.photos/seed/local-${i}/800/600`} 
                  alt="Featured" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-stone-800">
                  ⭐ 4.9
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center text-orange-600 text-sm font-bold uppercase tracking-wider">
                  <MapPin className="w-4 h-4 mr-1" />
                  Đông Hà, Quảng Trị
                </div>
                <h3 className="text-xl font-bold text-stone-900">Quán Ăn Địa Phương {i}</h3>
                <p className="text-stone-600 line-clamp-2">Mô tả ngắn gọn về địa điểm này, những món ăn đặc sắc và không gian quán...</p>
                <div className="pt-4 border-t border-stone-50 flex items-center justify-between">
                  <span className="text-stone-400 text-sm">120+ đánh giá</span>
                  <button className="text-orange-600 font-bold hover:text-orange-700">Chi tiết →</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* AI Assistant CTA */}
    <section className="max-w-7xl mx-auto px-6">
      <div className="bg-indigo-600 rounded-[3rem] p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-6 max-w-xl">
          <h2 className="text-4xl font-bold leading-tight">Cần lời khuyên từ "thổ địa"?</h2>
          <p className="text-indigo-100 text-lg">Hỏi Trợ lý AI của VietLocal về bất cứ điều gì: từ thủ tục tạm trú đến quán cà phê làm việc tốt nhất.</p>
          <button className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-50 transition-colors shadow-lg">
            Trò chuyện ngay
          </button>
        </div>
        <div className="w-full md:w-1/3 aspect-square bg-indigo-500/30 rounded-full flex items-center justify-center border border-indigo-400/30">
          <div className="text-8xl">🤖</div>
        </div>
      </div>
    </section>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-stone-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white font-bold text-xl">S</div>
            <span className="text-2xl font-black tracking-tighter text-stone-900">SpringGuide</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/guides" className="font-medium text-stone-600 hover:text-orange-500 transition-colors">Cẩm nang</Link>
            <Link to="/community" className="font-medium text-stone-600 hover:text-orange-500 transition-colors">Cộng đồng</Link>
            <Link to="/jobs" className="font-medium text-stone-600 hover:text-orange-500 transition-colors">Việc làm</Link>
            <div className="h-6 w-px bg-stone-200"></div>
            <button className="p-2 text-stone-600 hover:text-orange-500 transition-colors relative">
              <Bell className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button 
              onClick={() => setIsAuthModalOpen(true)}
              className="flex items-center space-x-2 bg-stone-900 text-white px-6 py-2.5 rounded-full font-medium hover:bg-stone-800 transition-colors"
            >
              <User className="w-5 h-5" />
              <span>Đăng nhập</span>
            </button>
          </div>

          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col space-y-6 text-2xl font-bold">
              <Link to="/guides" onClick={() => setIsMenuOpen(false)}>Cẩm nang</Link>
              <Link to="/community" onClick={() => setIsMenuOpen(false)}>Cộng đồng</Link>
              <Link to="/jobs" onClick={() => setIsMenuOpen(false)}>Việc làm</Link>
              <Link to="/login" onClick={() => setIsMenuOpen(false)}>Đăng nhập</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/:categoryId" element={<CategoryPage />} />
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/guides/:guideId" element={<GuidePage />} />
          {/* Add more routes as needed */}
        </Routes>
      </main>

      <ChatBot />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">S</div>
              <span className="text-xl font-black tracking-tighter text-white">SpringGuide</span>
            </Link>
            <p className="text-sm leading-relaxed">
              Nền tảng hướng dẫn địa phương toàn diện nhất. Giúp bạn hòa nhập và tận hưởng cuộc sống tại bất kỳ thành phố nào.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Khám phá</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/transport" className="hover:text-white transition-colors">Di chuyển</Link></li>
              <li><Link to="/dining" className="hover:text-white transition-colors">Ăn uống</Link></li>
              <li><Link to="/housing" className="hover:text-white transition-colors">Nhà ở</Link></li>
              <li><Link to="/tourism" className="hover:text-white transition-colors">Du lịch</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Hỗ trợ</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/admin" className="hover:text-white transition-colors">Thủ tục hành chính</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">Câu hỏi thường gặp</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Liên hệ</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors">Chính sách bảo mật</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Kết nối</h4>
            <div className="flex space-x-4">
              {/* Social Icons Placeholder */}
              <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-stone-700 cursor-pointer transition-colors">f</div>
              <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-stone-700 cursor-pointer transition-colors">t</div>
              <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-stone-700 cursor-pointer transition-colors">i</div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-12 mt-12 border-t border-stone-800 text-center text-xs">
          © 2026 SpringGuide. All rights reserved. Built with ❤️.
        </div>
      </footer>
    </div>
  );
}
