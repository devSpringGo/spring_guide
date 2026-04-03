import { Link } from 'react-router-dom';
import { MOCK_GUIDES } from '../mockData';
import { CATEGORIES, PILOT_CITY } from '../constants';
import { GuideCard } from './GuideCard';
import { BookOpen, Search, Filter } from 'lucide-react';
import { motion } from 'motion/react';

export const GuidesPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4">
          <div className="flex items-center space-x-3 text-orange-500">
            <BookOpen className="w-10 h-10" />
            <h1 className="text-4xl font-black tracking-tight text-stone-900">Cẩm nang VietLocal</h1>
          </div>
          <p className="text-stone-500 text-lg max-w-2xl">
            Tất cả những gì bạn cần biết để bắt đầu cuộc sống mới tại {PILOT_CITY}. Từ thủ tục hành chính đến những mẹo nhỏ hàng ngày.
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
          <input 
            type="text" 
            placeholder="Tìm kiếm cẩm nang..."
            className="w-full pl-12 pr-4 py-4 bg-white border border-stone-200 rounded-2xl focus:border-orange-500 outline-none transition-all"
          />
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
          {CATEGORIES.map(cat => (
            <button key={cat.id} className="whitespace-now8 px-6 py-4 bg-white border border-stone-200 rounded-2xl font-bold hover:bg-stone-50 transition-colors">
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {MOCK_GUIDES.map((guide, i) => (
          <motion.div
            key={guide.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <GuideCard guide={guide} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};
