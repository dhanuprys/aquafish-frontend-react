import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Waves, Loader2 } from 'lucide-react';
import { authService } from '../../services/authService';
import { useAuthStore } from '../../store/useAuthStore';
import { handleApiError, getInputClass } from '../../utils/errorHandler';
import { motion, AnimatePresence } from 'motion/react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setFieldErrors({});
    setLoading(true);
    try {
      const res = await authService.register({ name, email, password, password_confirmation: passwordConfirmation });
      if (res.success) {
        setAuth(res.data.access_token, {
          ...res.data.user,
          roles: res.data.roles,
          permissions: res.data.permissions,
        });
        navigate('/app');
      }
    } catch (err: any) {
      handleApiError(err, setFieldErrors, setError, 'Registrasi gagal. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background decoration - Advanced Ocean Theme */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-50 via-slate-50 to-white"></div>
      
      {/* Animated fluid blobs */}
      <motion.div 
        animate={{ rotate: 360, scale: [1, 1.1, 1] }} 
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        className="absolute -top-[20%] -right-[10%] w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] rounded-full bg-primary-200/30 blur-[100px] pointer-events-none"
      ></motion.div>
      <motion.div 
        animate={{ rotate: -360, scale: [1, 1.2, 1] }} 
        transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
        className="absolute -bottom-[20%] -left-[10%] w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] rounded-full bg-cyan-200/30 blur-[100px] pointer-events-none"
      ></motion.div>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f8fafc_1px,transparent_1px),linear-gradient(to_bottom,#f8fafc_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-80 pointer-events-none"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 100 }}
        className="w-full max-w-[460px] bg-white/80 backdrop-blur-xl p-6 sm:p-10 rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl shadow-primary-900/5 border border-white relative z-10 mx-4 sm:mx-0"
      >
        <Link to="/" className="flex items-center justify-center gap-2 font-bold text-xl tracking-tight text-slate-900 mb-8">
          <motion.div 
            whileHover={{ rotate: -180 }}
            transition={{ duration: 0.5 }}
            className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center"
          >
            <Waves className="w-5 h-5 text-white" />
          </motion.div>
          AquaFish
        </Link>
        
        <div className="text-center mb-8">
          <h1 className="text-2xl font-extrabold text-slate-900 mb-2">Buat akun baru</h1>
          <p className="text-slate-500 text-sm">Daftar untuk mendapatkan akses API key</p>
        </div>
        
        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-red-50 border border-red-100 text-red-600 p-3 rounded-xl mb-6 text-sm flex items-center gap-2 overflow-hidden"
            >
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0"></div>
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleRegister} className="space-y-4">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Nama Lengkap</label>
            <input 
              type="text" 
              required
              placeholder="John Doe"
              className={getInputClass(!!fieldErrors.name)}
              value={name}
              onChange={e => setName(e.target.value)}
            />
            {fieldErrors.name && <p className="text-red-500 text-xs mt-1.5 font-medium">{fieldErrors.name}</p>}
          </motion.div>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email</label>
            <input 
              type="email" 
              required
              placeholder="you@example.com"
              className={getInputClass(!!fieldErrors.email)}
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            {fieldErrors.email && <p className="text-red-500 text-xs mt-1.5 font-medium">{fieldErrors.email}</p>}
          </motion.div>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Password</label>
            <input 
              type="password" 
              required
              minLength={8}
              placeholder="Min. 8 karakter"
              className={getInputClass(!!fieldErrors.password)}
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            {fieldErrors.password && <p className="text-red-500 text-xs mt-1.5 font-medium">{fieldErrors.password}</p>}
          </motion.div>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }}>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Konfirmasi Password</label>
            <input 
              type="password" 
              required
              minLength={8}
              placeholder="Ulangi password"
              className={getInputClass(!!fieldErrors.password_confirmation)}
              value={passwordConfirmation}
              onChange={e => setPasswordConfirmation(e.target.value)}
            />
            {fieldErrors.password_confirmation && <p className="text-red-500 text-xs mt-1.5 font-medium">{fieldErrors.password_confirmation}</p>}
          </motion.div>
          
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="pt-2">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 rounded-xl transition-all flex justify-center items-center text-sm disabled:opacity-70 hover:shadow-lg hover:shadow-primary-600/20 active:scale-[0.98]"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Buat Akun'}
            </button>
          </motion.div>
        </form>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-8 text-center text-slate-500 text-sm">
          Sudah punya akun?{' '}
          <Link to="/login" className="text-primary-600 hover:text-primary-700 font-semibold underline decoration-primary-200 underline-offset-4">Masuk</Link>
        </motion.p>
      </motion.div>
    </div>
  );
}
