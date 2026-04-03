import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Guide } from '../types';
import { CATEGORIES } from '../constants';

interface GuideCardProps {
  guide: Guide;
}

export const GuideCard = ({ guide }: GuideCardProps) => {
  const category = CATEGORIES.find(c => c.id === guide.category);

  return (
    <Link to={`/guides/${guide.id}`}>
      <motion.div
        whileHover={{ y: -5 }}
        className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm hover:shadow-md transition-all space-y-4"
      >
        <div className="flex items-center justify-between">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${category?.color} text-white`}>
            {category?.label}
          </span>
          <span className="text-stone-400 text-xs">{new Date(guide.createdAt).toLocaleDateString('vi-VN')}</span>
        </div>
        <h3 className="text-xl font-bold text-stone-900 line-clamp-2 leading-tight">{guide.title}</h3>
        <p className="text-stone-500 text-sm line-clamp-3 leading-relaxed">
          {guide.content.replace(/[#*`]/g, '').slice(0, 150)}...
        </p>
        <div className="pt-4 flex items-center text-orange-600 font-bold text-sm">
          Đọc tiếp <span className="ml-1">→</span>
        </div>
      </motion.div>
    </Link>
  );
};
