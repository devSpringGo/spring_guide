import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, Github, Chrome } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white rounded-[2.5rem] shadow-2xl w-full max-w-md overflow-hidden"
          >
            <div className="p-12 space-y-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold">S</div>
                  <span className="text-xl font-black tracking-tighter">SpringGuide</span>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2">
                <h2 className="text-3xl font-bold text-stone-900">{isLogin ? 'Chào mừng trở lại' : 'Tham gia VietLocal'}</h2>
                <p className="text-stone-500">Người bạn địa phương đang chờ bạn.</p>
              </div>

              <div className="space-y-4">
                <button className="w-full flex items-center justify-center space-x-3 px-6 py-4 bg-white border border-stone-200 rounded-2xl font-bold hover:bg-stone-50 transition-colors">
                  <Chrome className="w-5 h-5 text-red-500" />
                  <span>Tiếp tục với Google</span>
                </button>
                <button className="w-full flex items-center justify-center space-x-3 px-6 py-4 bg-stone-900 text-white rounded-2xl font-bold hover:bg-stone-800 transition-colors">
                  <Github className="w-5 h-5" />
                  <span>Tiếp tục với GitHub</span>
                </button>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-stone-100"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold text-stone-400">
                  <span className="bg-white px-4">Hoặc email</span>
                </div>
              </div>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-stone-400 ml-1">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-300" />
                    <input 
                      type="email" 
                      placeholder="name@example.com"
                      className="w-full pl-12 pr-4 py-4 bg-stone-50 border border-transparent focus:border-orange-500 focus:bg-white rounded-2xl transition-all outline-none"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-stone-400 ml-1">Mật khẩu</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-300" />
                    <input 
                      type="password" 
                      placeholder="••••••••"
                      className="w-full pl-12 pr-4 py-4 bg-stone-50 border border-transparent focus:border-orange-500 focus:bg-white rounded-2xl transition-all outline-none"
                    />
                  </div>
                </div>
                <button className="w-full py-4 bg-orange-500 text-white rounded-2xl font-bold text-lg hover:bg-orange-600 transition-colors shadow-lg shadow-orange-200">
                  {isLogin ? 'Đăng nhập' : 'Tạo tài khoản'}
                </button>
              </form>

              <p className="text-center text-sm text-stone-500">
                {isLogin ? 'Chưa có tài khoản?' : 'Đã có tài khoản?'} {' '}
                <button 
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-orange-600 font-bold hover:underline"
                >
                  {isLogin ? 'Đăng ký ngay' : 'Đăng nhập'}
                </button>
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
