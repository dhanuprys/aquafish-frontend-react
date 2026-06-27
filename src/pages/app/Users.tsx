import { useEffect, useState } from 'react';
import { userService, type User, type UserRole } from '../../services/userService';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { handleApiError, getInputClass } from '../../utils/errorHandler';

export default function Users() {
  const [usersList, setUsersList] = useState<User[]>([]);
  const [rolesList, setRolesList] = useState<UserRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');

  const fetchData = async () => {
    try {
      const [usersRes, rolesRes] = await Promise.all([userService.getUsers(1, 100), userService.getRoles()]);
      setUsersList(usersRes.data || []); setRolesList(rolesRes.data || []);
    } catch (err) { console.error('Failed to fetch data', err); }
    finally { setLoading(false); }
  };
  useEffect(() => { fetchData(); }, []);

  const handleEdit = (user: User) => { setEditingId(user.id); setName(user.name); setEmail(user.email); setPassword(''); setRole(user.roles?.[0]?.name || ''); setShowForm(true); setFieldErrors({}); setFormError(''); };
  const resetForm = () => { setShowForm(false); setEditingId(null); setName(''); setEmail(''); setPassword(''); setRole(''); setFieldErrors({}); setFormError(''); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setFormError('');
    try {
      const payload: any = { name, email, role }; if (password) payload.password = password;
      if (editingId) { await userService.updateUser(editingId, payload); } else { if (!password) { setFieldErrors({password: 'Password wajib diisi.'}); return; } await userService.createUser(payload); }
      resetForm(); fetchData();
    } catch (err) {
      handleApiError(err, setFieldErrors, setFormError, "Gagal menyimpan pengguna.");
    }
  };
  
  const handleDelete = async (id: number) => {
    if(!window.confirm("Hapus pengguna ini?")) return;
    try { await userService.deleteUser(id); fetchData(); } catch (err: any) { alert(err.response?.data?.message || "Gagal menghapus"); }
  };

  if (loading) return (<div className="animate-pulse space-y-6"><div className="h-8 bg-slate-100 w-48 rounded-lg"></div><div className="h-80 bg-slate-100 rounded-xl"></div></div>);

  return (
    <div>
      <div className="flex justify-between items-start mb-6">
        <div><h1 className="text-xl font-bold text-slate-900">Pengguna</h1><p className="text-sm text-slate-500 mt-0.5">Kelola akun dan hak akses</p></div>
        <button onClick={() => { resetForm(); setShowForm(true); }} className="bg-slate-900 hover:bg-slate-800 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Tambah
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white border border-slate-200 p-5 rounded-xl mb-6 space-y-4">
          <h2 className="text-sm font-semibold text-slate-900">{editingId ? 'Edit Pengguna' : 'Tambah Pengguna Baru'}</h2>
          
          {formError && (
            <div className="bg-red-50 border border-red-100 text-red-600 p-3 rounded-lg text-sm flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0"></div>
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Nama</label>
              <input type="text" required value={name} onChange={e => setName(e.target.value)} className={getInputClass(!!fieldErrors.name)} />
              {fieldErrors.name && <p className="text-red-500 text-xs mt-1 font-medium">{fieldErrors.name}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Email</label>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className={getInputClass(!!fieldErrors.email)} />
              {fieldErrors.email && <p className="text-red-500 text-xs mt-1 font-medium">{fieldErrors.email}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Password {editingId && <span className="text-slate-400">(Opsional)</span>}</label>
              <input type="password" required={!editingId} minLength={8} value={password} onChange={e => setPassword(e.target.value)} className={getInputClass(!!fieldErrors.password)} placeholder="Min. 8 karakter" />
              {fieldErrors.password && <p className="text-red-500 text-xs mt-1 font-medium">{fieldErrors.password}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Role</label>
              <select required value={role} onChange={e => setRole(e.target.value)} className={getInputClass(!!fieldErrors.role)}>
                <option value="">— Pilih —</option>
                {rolesList.map(r => <option key={r.id} value={r.name}>{r.name}</option>)}
              </select>
              {fieldErrors.role && <p className="text-red-500 text-xs mt-1 font-medium">{fieldErrors.role}</p>}
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={resetForm} className="px-3 py-1.5 text-sm text-slate-500 hover:text-slate-700">Batal</button>
            <button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium px-4 py-1.5 rounded-lg transition-colors">Simpan</button>
          </div>
        </form>
      )}

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead><tr className="border-b border-slate-100">
            <th className="px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Nama</th>
            <th className="px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Email</th>
            <th className="px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Role</th>
            <th className="px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider text-right">Aksi</th>
          </tr></thead>
          <tbody className="divide-y divide-slate-50">
            {usersList.map((u) => (
              <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-4 py-3"><div className="flex items-center gap-2.5"><div className="w-7 h-7 rounded-full bg-primary-50 flex items-center justify-center text-primary-700 text-xs font-bold">{u.name.charAt(0)}</div><div><span className="text-sm font-medium text-slate-900 block">{u.name}</span><span className="text-[10px] text-slate-400">{new Date(u.created_at).toLocaleDateString('id-ID')}</span></div></div></td>
                <td className="px-4 py-3 text-sm text-slate-500">{u.email}</td>
                <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider ${u.roles?.[0]?.name === 'admin' ? 'bg-red-50 text-red-600' : 'bg-primary-50 text-primary-700'}`}>{u.roles?.[0]?.name || 'User'}</span></td>
                <td className="px-4 py-3 text-right"><div className="flex justify-end gap-1"><button onClick={() => handleEdit(u)} className="text-slate-400 hover:text-primary-600 p-1.5 rounded-md hover:bg-slate-50"><Edit className="w-3.5 h-3.5" /></button><button onClick={() => handleDelete(u.id)} className="text-slate-400 hover:text-red-600 p-1.5 rounded-md hover:bg-red-50"><Trash2 className="w-3.5 h-3.5" /></button></div></td>
              </tr>
            ))}
            {usersList.length === 0 && <tr><td colSpan={4} className="px-4 py-8 text-center text-sm text-slate-400">Tidak ada data pengguna.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
