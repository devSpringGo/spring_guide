import { useParams, Link } from 'react-router-dom';
import Markdown from 'react-markdown';
import { MOCK_GUIDES } from '../mockData';
import { CATEGORIES } from '../constants';
import { ChevronLeft, Calendar, User, Share2 } from 'lucide-react';

export const GuidePage = () => {
  const { guideId } = useParams();
  const guide = MOCK_GUIDES.find(g => g.id === guideId);
  const category = CATEGORIES.find(c => c.id === guide?.category);

  if (!guide) return <div className="p-20 text-center">Không tìm thấy cẩm nang.</div>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-8">
      <Link to="/" className="flex items-center text-stone-400 hover:text-stone-900 transition-colors group">
        <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" />
        Quay lại
      </Link>

      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${category?.color} text-white shadow-sm`}>
            {category?.label}
          </span>
          <div className="flex items-center text-stone-400 text-sm space-x-4">
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1.5" />
              {new Date(guide.createdAt).toLocaleDateString('vi-VN')}
            </div>
            <div className="flex items-center">
              <User className="w-4 h-4 mr-1.5" />
              Bởi VietLocal Team
            </div>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-stone-900 leading-tight">
          {guide.title}
        </h1>

        <div className="flex items-center justify-between py-6 border-y border-stone-100">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-stone-200 rounded-full overflow-hidden">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=VietLocal" alt="Author" />
            </div>
            <div>
              <p className="font-bold text-stone-900">VietLocal Team</p>
              <p className="text-xs text-stone-400">Chuyên gia địa phương</p>
            </div>
          </div>
          <button className="p-3 rounded-2xl bg-stone-50 hover:bg-stone-100 transition-colors text-stone-600">
            <Share2 className="w-5 h-5" />
          </button>
        </div>

        <div className="markdown-body py-8">
          <Markdown>{guide.content}</Markdown>
        </div>
      </div>

      {/* Related Content */}
      <div className="pt-12 border-t border-stone-100 space-y-8">
        <h2 className="text-2xl font-bold text-stone-900">Có thể bạn quan tâm</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_GUIDES.filter(g => g.id !== guide.id).slice(0, 2).map(g => (
            <Link key={g.id} to={`/guides/${g.id}`} className="block group">
              <div className="p-6 bg-stone-50 rounded-3xl border border-transparent group-hover:border-stone-200 transition-all space-y-3">
                <h3 className="font-bold text-stone-900 group-hover:text-orange-600 transition-colors">{g.title}</h3>
                <p className="text-sm text-stone-500 line-clamp-2">{g.content.replace(/[#*`]/g, '').slice(0, 100)}...</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
