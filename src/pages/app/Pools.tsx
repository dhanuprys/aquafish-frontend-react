import { useEffect, useState } from 'react';
import { poolService } from '../../services/poolService';
import { labService, type LabLocation } from '../../services/labService';
import { Link } from 'react-router-dom';
import { Plus, Trash2, Edit } from 'lucide-react';
import { handleApiError, getInputClass } from '../../utils/errorHandler';

export default function Pools() {
  const [pools, setPools] = useState<any[]>([]);
  const [labs, setLabs] = useState<LabLocation[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [fishCount, setFishCount] = useState<number | ''>('');
  const [labLocationId, setLabLocationId] = useState<string>('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');

  const fetchData = async () => {
    try {
      const [poolsRes, labsRes] = await Promise.all([poolService.getPools(), labService.getLabs()]);
      setPools(poolsRes.data || []); if (labsRes.success) setLabs(labsRes.data || []);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };
  useEffect(() => { fetchData(); }, []);

  const handleEdit = (pool: any) => { setEditingId(pool.id); setName(pool.name); setLocation(pool.location || ''); setFishCount(pool.fish_count || 0); setLabLocationId(pool.lab_location_id || ''); setShowForm(true); setFieldErrors({}); setFormError(''); };
  const resetForm = () => { setShowForm(false); setEditingId(null); setName(''); setLocation(''); setFishCount(''); setLabLocationId(''); setFieldErrors({}); setFormError(''); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setFormError('');
    try {
      const payload = { name, location, fish_count: fishCount === '' ? 0 : Number(fishCount), lab_location_id: labLocationId || null };
      if (editingId) { await poolService.updatePool(editingId, payload); } else { await poolService.createPool(payload); }
      resetForm(); fetchData();
    } catch (err) {
      handleApiError(err, setFieldErrors, setFormError, "Gagal menyimpan data kolam");
    }
  };
  
  const handleDelete = async (id: string) => {
    if(!window.confirm("Hapus kolam ini beserta semua data sensornya?")) return;
    try { await poolService.deletePool(id); fetchData(); } catch (err) { alert("Gagal menghapus kolam"); }
  };

  if (loading) return (<div className="animate-pulse space-y-6"><div className="h-8 bg-slate-100 w-48 rounded-lg"></div><div className="h-80 bg-slate-100 rounded-xl"></div></div>);

  return (
    <div>
      <div className="flex justify-between items-start mb-6">
        <div><h1 className="text-xl font-bold text-slate-900">Kolam</h1><p className="text-sm text-slate-500 mt-0.5">Kelola kolam dan konfigurasi sensor IoT</p></div>
        <button onClick={() => { resetForm(); setShowForm(true); }} className="bg-slate-900 hover:bg-slate-800 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Tambah Kolam
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white border border-slate-200 p-5 rounded-xl mb-6 space-y-4">
          <h2 className="text-sm font-semibold text-slate-900">{editingId ? 'Edit Kolam' : 'Buat Kolam Baru'}</h2>
          
          {formError && (
            <div className="bg-red-50 border border-red-100 text-red-600 p-3 rounded-lg text-sm flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0"></div>
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Nama Kolam</label>
              <input type="text" required value={name} onChange={e => setName(e.target.value)} className={getInputClass(!!fieldErrors.name)} />
              {fieldErrors.name && <p className="text-red-500 text-xs mt-1 font-medium">{fieldErrors.name}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Deskripsi Lokasi</label>
              <input type="text" value={location} onChange={e => setLocation(e.target.value)} className={getInputClass(!!fieldErrors.location)} />
              {fieldErrors.location && <p className="text-red-500 text-xs mt-1 font-medium">{fieldErrors.location}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Jumlah Ikan</label>
              <input type="number" required value={fishCount} onChange={e => setFishCount(e.target.value === '' ? '' : Number(e.target.value))} className={getInputClass(!!fieldErrors.fish_count)} />
              {fieldErrors.fish_count && <p className="text-red-500 text-xs mt-1 font-medium">{fieldErrors.fish_count}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Lokasi Lab</label>
              <select value={labLocationId} onChange={e => setLabLocationId(e.target.value)} className={getInputClass(!!fieldErrors.lab_location_id)}>
                <option value="">— Pilih —</option>
                {labs.map(lab => <option key={lab.id} value={lab.id}>{lab.name}</option>)}
              </select>
              {fieldErrors.lab_location_id && <p className="text-red-500 text-xs mt-1 font-medium">{fieldErrors.lab_location_id}</p>}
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
            <th className="px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Nama Kolam</th>
            <th className="px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Lokasi Lab</th>
            <th className="px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Ikan</th>
            <th className="px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">API Key (IoT)</th>
            <th className="px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider text-right">Aksi</th>
          </tr></thead>
          <tbody className="divide-y divide-slate-50">
            {pools.map(pool => (
              <tr key={pool.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-4 py-3"><Link to={`/app/pools/${pool.id}`} className="text-sm font-medium text-slate-900 hover:text-primary-600">{pool.name}</Link><div className="text-[10px] text-slate-400 mt-0.5">{pool.location}</div></td>
                <td className="px-4 py-3 text-sm text-slate-500">{pool.lab_location?.name || '—'}</td>
                <td className="px-4 py-3 text-sm text-slate-700">{pool.fish_count}</td>
                <td className="px-4 py-3"><code className="bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100 text-primary-700 text-[10px] font-mono">{pool.api_key}</code></td>
                <td className="px-4 py-3 text-right"><div className="flex justify-end gap-1"><button onClick={() => handleEdit(pool)} className="text-slate-400 hover:text-primary-600 p-1.5 rounded-md hover:bg-slate-50"><Edit className="w-3.5 h-3.5" /></button><button onClick={() => handleDelete(pool.id)} className="text-slate-400 hover:text-red-600 p-1.5 rounded-md hover:bg-red-50"><Trash2 className="w-3.5 h-3.5" /></button></div></td>
              </tr>
            ))}
            {pools.length === 0 && <tr><td colSpan={5} className="px-4 py-8 text-center text-sm text-slate-400">Tidak ada data kolam.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
