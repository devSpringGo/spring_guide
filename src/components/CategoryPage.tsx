import { useParams, Link } from 'react-router-dom';
import { CATEGORIES, PILOT_CITY } from '../constants';
import { MapPin, Filter, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export const CategoryPage = () => {
  const { categoryId } = useParams();
  const category = CATEGORIES.find(c => c.id === categoryId);

  if (!category) return <div className="p-20 text-center">Không tìm thấy danh mục.</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-sm text-stone-400">
        <Link to="/" className="hover:text-stone-600">Trang chủ</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-stone-900 font-medium">{category.label}</span>
      </nav>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4">
          <div className={`${category.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg`}>
            <category.icon className="w-10 h-10" />
          </div>
          <h1 className="text-4xl font-black tracking-tight text-stone-900">{category.label} tại {PILOT_CITY}</h1>
          <p className="text-stone-500 text-lg max-w-2xl">
            Tổng hợp thông tin chi tiết, tin cậy về {category.label.toLowerCase()} dành cho người mới tại {PILOT_CITY}.
          </p>
        </div>
        <button className="flex items-center space-x-2 px-6 py-3 bg-white border border-stone-200 rounded-2xl font-bold hover:bg-stone-50 transition-colors">
          <Filter className="w-5 h-5" />
          <span>Lọc kết quả</span>
        </button>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-stone-100 group"
          >
            <div className="h-48 bg-stone-100 relative overflow-hidden">
              <img 
                src={`https://picsum.photos/seed/${category.id}-${i}/800/600`} 
                alt="Item" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center text-stone-400 text-xs font-bold uppercase tracking-widest">
                <MapPin className="w-3 h-3 mr-1" />
                Đông Hà, Quảng Trị
              </div>
              <h3 className="text-xl font-bold text-stone-900">Địa điểm/Dịch vụ {i}</h3>
              <div className="flex items-center space-x-1 text-orange-500">
                {"★".repeat(5)}
                <span className="text-stone-400 text-xs ml-2">(45 đánh giá)</span>
              </div>
              <p className="text-stone-500 text-sm line-clamp-2">Thông tin chi tiết về địa điểm này, bao gồm giá cả, chất lượng dịch vụ và đánh giá từ cộng đồng...</p>
              <div className="pt-4 border-t border-stone-50 flex items-center justify-between">
                <span className="text-stone-900 font-bold">49.000đ - 199.000đ</span>
                <button className="text-orange-600 font-bold hover:text-orange-700">Chi tiết →</button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
