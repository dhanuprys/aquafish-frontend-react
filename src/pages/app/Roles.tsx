import { useEffect, useState } from 'react';
import { userService } from '../../services/userService';
import { Shield, Plus, Edit, Trash2 } from 'lucide-react';
import { handleApiError, getInputClass } from '../../utils/errorHandler';

export default function Roles() {
  const [rolesList, setRolesList] = useState<any[]>([]);
  const [permissionsList, setPermissionsList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');

  const fetchData = async () => {
    try {
      const [rolesRes, permsRes] = await Promise.all([userService.getRoles(), userService.getPermissions()]);
      setRolesList(rolesRes.data || []); setPermissionsList(permsRes.data || []);
    } catch (err) { console.error('Failed to fetch data', err); }
    finally { setLoading(false); }
  };
  useEffect(() => { fetchData(); }, []);

  const handleEdit = (role: any) => { setEditingId(role.id); setName(role.name); setSelectedPermissions(role.permissions?.map((p: any) => p.name) || []); setShowForm(true); setFieldErrors({}); setFormError(''); };
  const resetForm = () => { setShowForm(false); setEditingId(null); setName(''); setSelectedPermissions([]); setFieldErrors({}); setFormError(''); };
  const handlePermissionToggle = (permName: string) => { setSelectedPermissions(prev => prev.includes(permName) ? prev.filter(p => p !== permName) : [...prev, permName]); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setFormError('');
    try {
      const payload = { name, permissions: selectedPermissions };
      if (editingId) { await userService.updateRole(editingId, payload); } else { await userService.createRole(payload); }
      resetForm(); fetchData();
    } catch (err) {
      handleApiError(err, setFieldErrors, setFormError, "Gagal menyimpan peran.");
    }
  };
  
  const handleDelete = async (id: number) => {
    if(!window.confirm("Hapus peran ini?")) return;
    try { await userService.deleteRole(id); fetchData(); } catch (err: any) { alert(err.response?.data?.message || "Gagal menghapus"); }
  };

  if (loading) return (<div className="animate-pulse space-y-6"><div className="h-8 bg-slate-100 w-48 rounded-lg"></div><div className="h-80 bg-slate-100 rounded-xl"></div></div>);

  return (
    <div>
      <div className="flex justify-between items-start mb-6">
        <div><h1 className="text-xl font-bold text-slate-900">Peran & Hak Akses</h1><p className="text-sm text-slate-500 mt-0.5">Kelola role dan permissions</p></div>
        <button onClick={() => { resetForm(); setShowForm(true); }} className="bg-slate-900 hover:bg-slate-800 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Tambah Peran
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white border border-slate-200 p-5 rounded-xl mb-6 space-y-5">
          <h2 className="text-sm font-semibold text-slate-900">{editingId ? 'Edit Peran' : 'Tambah Peran Baru'}</h2>
          
          {formError && (
            <div className="bg-red-50 border border-red-100 text-red-600 p-3 rounded-lg text-sm flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0"></div>
              {formError}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Nama Peran</label>
            <input type="text" required value={name} onChange={e => setName(e.target.value.toLowerCase().replace(/\s+/g, '-'))} className={`max-w-xs ${getInputClass(!!fieldErrors.name)}`} placeholder="contoh: manajer-lab" disabled={['admin', 'farmer', 'viewer'].includes(name) && editingId !== null} />
            <p className="text-[10px] text-slate-400 mt-1">Gunakan huruf kecil dan tanda hubung.</p>
            {fieldErrors.name && <p className="text-red-500 text-xs mt-1 font-medium">{fieldErrors.name}</p>}
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-2">Permissions</label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {permissionsList.map(perm => (
                <label key={perm.id} className={`flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer transition-colors text-xs ${selectedPermissions.includes(perm.name) ? 'border-primary-300 bg-primary-50 text-primary-700' : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'}`}>
                  <input type="checkbox" checked={selectedPermissions.includes(perm.name)} onChange={() => handlePermissionToggle(perm.name)} className="w-3.5 h-3.5 text-primary-600 rounded focus:ring-primary-500" />
                  {perm.name}
                </label>
              ))}
            </div>
            {fieldErrors.permissions && <p className="text-red-500 text-xs mt-1.5 font-medium">{fieldErrors.permissions}</p>}
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <button type="button" onClick={resetForm} className="px-3 py-1.5 text-sm text-slate-500 hover:text-slate-700">Batal</button>
            <button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium px-4 py-1.5 rounded-lg transition-colors">Simpan</button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {rolesList.map((r) => (
          <div key={r.id} className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between hover:shadow-sm transition-shadow">
            <div>
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2.5">
                  <div className={`p-2 rounded-lg ${r.name === 'admin' ? 'bg-red-50 text-red-600' : 'bg-primary-50 text-primary-600'}`}><Shield className="w-4 h-4" /></div>
                  <div><h3 className="text-sm font-bold text-slate-900 capitalize">{r.name}</h3><p className="text-[10px] text-slate-400">{r.permissions?.length || 0} permissions</p></div>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => handleEdit(r)} className="text-slate-400 hover:text-primary-600 p-1.5 rounded-md hover:bg-slate-50"><Edit className="w-3.5 h-3.5" /></button>
                  <button onClick={() => handleDelete(r.id)} className="text-slate-400 hover:text-red-600 p-1.5 rounded-md hover:bg-red-50"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Hak Akses</p>
                <div className="flex flex-wrap gap-1.5">
                  {r.permissions && r.permissions.length > 0 ? r.permissions.map((p: any) => (
                    <span key={p.id} className="px-2 py-0.5 bg-slate-50 border border-slate-100 rounded text-[10px] font-medium text-slate-600">{p.name}</span>
                  )) : <span className="text-xs text-slate-400 italic">Tidak ada akses</span>}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
