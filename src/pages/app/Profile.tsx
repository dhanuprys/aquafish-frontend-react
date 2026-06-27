import { useState, useRef } from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import { authService } from '../../services/authService';
import { Camera, Save, Loader2, Lock, User as UserIcon } from 'lucide-react';
import { handleApiError, getInputClass } from '../../utils/errorHandler';

export default function Profile() {
  const { user, token, setAuth } = useAuthStore();
  
  const [name, setName] = useState(user?.name || '');
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState({ type: '', text: '' });
  const [profileFieldErrors, setProfileFieldErrors] = useState<Record<string, string>>({});

  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [passwords, setPasswords] = useState({ current_password: '', password: '', password_confirmation: '' });
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState({ type: '', text: '' });
  const [passwordFieldErrors, setPasswordFieldErrors] = useState<Record<string, string>>({});

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault(); 
    setIsUpdatingProfile(true); 
    setProfileMessage({ type: '', text: '' });
    setProfileFieldErrors({});
    try {
      const res = await authService.updateProfile({ name });
      if (res.success && token) { 
        setAuth(token, { ...user, name: res.data.name } as any); 
        setProfileMessage({ type: 'success', text: 'Profil berhasil diperbarui!' }); 
      }
    } catch (err) { 
      handleApiError(err, setProfileFieldErrors, (msg) => setProfileMessage({ type: 'error', text: msg }), 'Gagal memperbarui profil.');
    } finally { 
      setIsUpdatingProfile(false); 
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault(); 
    setIsUpdatingPassword(true); 
    setPasswordMessage({ type: '', text: '' });
    setPasswordFieldErrors({});
    
    if (passwords.password !== passwords.password_confirmation) { 
      setPasswordFieldErrors({ password_confirmation: 'Konfirmasi password tidak cocok.' }); 
      setIsUpdatingPassword(false); 
      return; 
    }
    
    try {
      const res = await authService.updatePassword(passwords);
      if (res.success) { 
        setPasswordMessage({ type: 'success', text: 'Password berhasil diubah!' }); 
        setPasswords({ current_password: '', password: '', password_confirmation: '' }); 
      }
    } catch (err) { 
      handleApiError(err, setPasswordFieldErrors, (msg) => setPasswordMessage({ type: 'error', text: msg }), 'Gagal mengubah password.');
    } finally { 
      setIsUpdatingPassword(false); 
    }
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    setIsUploading(true);
    try { const res = await authService.uploadAvatar(file); if (res.success && token) { setAuth(token, { ...user, avatar: res.data.user.avatar } as any); } }
    catch (err) { alert('Gagal mengunggah avatar.'); }
    finally { setIsUploading(false); }
  };

  const avatarUrl = user?.avatar ? `${import.meta.env.VITE_API_URL?.replace('/api/v1', '')}/storage/${user.avatar}` : null;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-slate-900">Pengaturan Profil</h1>
        <p className="text-sm text-slate-500 mt-0.5">Kelola informasi dan keamanan akun Anda.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="col-span-1">
          <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col items-center text-center">
            <div className="relative mb-4 group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
              <div className="w-24 h-24 rounded-full overflow-hidden bg-primary-50 border-2 border-white flex items-center justify-center text-primary-700 shadow-lg relative">
                {isUploading ? <Loader2 className="w-6 h-6 animate-spin" /> : avatarUrl ? <img src={avatarUrl} alt="Profile" className="w-full h-full object-cover" /> : <span className="text-3xl font-bold">{user?.name?.charAt(0)}</span>}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white"><Camera className="w-5 h-5" /></div>
              </div>
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleAvatarChange} />
            </div>
            <h2 className="text-sm font-bold text-slate-900">{user?.name}</h2>
            <p className="text-xs text-slate-400 mb-3">{user?.email}</p>
            <span className="px-2 py-0.5 bg-primary-50 text-primary-700 text-[10px] font-semibold uppercase tracking-wider rounded-md border border-primary-100">{user?.roles?.[0] || 'User'}</span>
          </div>
        </div>

        <div className="col-span-1 lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-5"><UserIcon className="w-4 h-4 text-slate-400" /><h3 className="text-sm font-semibold text-slate-900">Informasi Pribadi</h3></div>
            {profileMessage.text && (<div className={`p-3 rounded-lg mb-4 text-xs ${profileMessage.type === 'error' ? 'bg-red-50 border border-red-100 text-red-600' : 'bg-emerald-50 border border-emerald-100 text-emerald-600'}`}>{profileMessage.text}</div>)}
            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">Nama Lengkap</label>
                <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className={getInputClass(!!profileFieldErrors.name)} />
                {profileFieldErrors.name && <p className="text-red-500 text-xs mt-1 font-medium">{profileFieldErrors.name}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">Email <span className="text-slate-400">(Tidak dapat diubah)</span></label>
                <input type="email" disabled value={user?.email || ''} className={`${getInputClass(false)} bg-slate-50 text-slate-400 cursor-not-allowed`} />
              </div>
              <button type="submit" disabled={isUpdatingProfile} className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors flex items-center gap-1.5 disabled:opacity-50">
                {isUpdatingProfile ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />} Simpan
              </button>
            </form>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-5"><Lock className="w-4 h-4 text-slate-400" /><h3 className="text-sm font-semibold text-slate-900">Ubah Password</h3></div>
            {passwordMessage.text && (<div className={`p-3 rounded-lg mb-4 text-xs ${passwordMessage.type === 'error' ? 'bg-red-50 border border-red-100 text-red-600' : 'bg-emerald-50 border border-emerald-100 text-emerald-600'}`}>{passwordMessage.text}</div>)}
            <form onSubmit={handleUpdatePassword} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">Password Saat Ini</label>
                <input type="password" required value={passwords.current_password} onChange={(e) => setPasswords({...passwords, current_password: e.target.value})} className={getInputClass(!!passwordFieldErrors.current_password)} />
                {passwordFieldErrors.current_password && <p className="text-red-500 text-xs mt-1 font-medium">{passwordFieldErrors.current_password}</p>}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">Password Baru</label>
                  <input type="password" required minLength={8} value={passwords.password} onChange={(e) => setPasswords({...passwords, password: e.target.value})} className={getInputClass(!!passwordFieldErrors.password)} />
                  {passwordFieldErrors.password && <p className="text-red-500 text-xs mt-1 font-medium">{passwordFieldErrors.password}</p>}
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">Konfirmasi</label>
                  <input type="password" required minLength={8} value={passwords.password_confirmation} onChange={(e) => setPasswords({...passwords, password_confirmation: e.target.value})} className={getInputClass(!!passwordFieldErrors.password_confirmation)} />
                  {passwordFieldErrors.password_confirmation && <p className="text-red-500 text-xs mt-1 font-medium">{passwordFieldErrors.password_confirmation}</p>}
                </div>
              </div>
              <button type="submit" disabled={isUpdatingPassword} className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors flex items-center gap-1.5 disabled:opacity-50">
                {isUpdatingPassword ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />} Ubah Password
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
