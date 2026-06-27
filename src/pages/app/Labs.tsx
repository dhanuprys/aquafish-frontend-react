import { useEffect, useState } from 'react';
import { labService, type LabLocation } from '../../services/labService';
import { MapPin, Plus, Trash2, Edit } from 'lucide-react';
import { Link } from 'react-router-dom';
import { handleApiError, getInputClass } from '../../utils/errorHandler';

export default function Labs() {
  const [labs, setLabs] = useState<LabLocation[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');

  const fetchLabs = async () => {
    try { const res = await labService.getLabs(); if (res.success) setLabs(res.data); }
    catch (error) { console.error(error); }
    finally { setLoading(false); }
  };
  useEffect(() => { fetchLabs(); }, []);

  const handleEdit = (lab: LabLocation) => { setEditingId(lab.id); setName(lab.name); setAddress(lab.address || ''); setLatitude(lab.latitude ? lab.latitude.toString() : ''); setLongitude(lab.longitude ? lab.longitude.toString() : ''); setShowForm(true); setFieldErrors({}); setFormError(''); };
  const resetForm = () => { setShowForm(false); setEditingId(null); setName(''); setAddress(''); setLatitude(''); setLongitude(''); setFieldErrors({}); setFormError(''); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setFormError('');
    try {
      const payload = { name, address, latitude: latitude ? parseFloat(latitude) : undefined, longitude: longitude ? parseFloat(longitude) : undefined };
      if (editingId) { await labService.updateLab(editingId, payload); } else { await labService.createLab(payload); }
      resetForm(); fetchLabs();
    } catch (err) {
      handleApiError(err, setFieldErrors, setFormError, "Gagal menyimpan lokasi lab");
    }
  };
  
  const handleDelete = async (id: string) => {
    if (!window.confirm("Hapus lokasi lab ini?")) return;
    try { await labService.deleteLab(id); fetchLabs(); } catch (err) { alert("Gagal menghapus lokasi lab"); }
  };

  if (loading) return (<div className="animate-pulse space-y-6"><div className="h-8 bg-slate-100 w-48 rounded-lg"></div><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">{[1,2,3].map(i => <div key={i} className="h-40 bg-slate-100 rounded-xl"></div>)}</div></div>);

  return (
    <div>
      <div className="flex justify-between items-start mb-6">
        <div><h1 className="text-xl font-bold text-slate-900">Lokasi Lab</h1><p className="text-sm text-slate-500 mt-0.5">Kelola lokasi laboratorium dan tambak</p></div>
        <button onClick={() => { resetForm(); setShowForm(true); }} className="bg-slate-900 hover:bg-slate-800 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Tambah Lokasi
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white border border-slate-200 p-5 rounded-xl mb-6 space-y-4">
          <h2 className="text-sm font-semibold text-slate-900">{editingId ? 'Edit Lokasi' : 'Tambah Lokasi Baru'}</h2>
          
          {formError && (
            <div className="bg-red-50 border border-red-100 text-red-600 p-3 rounded-lg text-sm flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0"></div>
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Nama Lokasi</label>
              <input type="text" required value={name} onChange={e => setName(e.target.value)} className={getInputClass(!!fieldErrors.name)} />
              {fieldErrors.name && <p className="text-red-500 text-xs mt-1 font-medium">{fieldErrors.name}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Alamat</label>
              <input type="text" value={address} onChange={e => setAddress(e.target.value)} className={getInputClass(!!fieldErrors.address)} />
              {fieldErrors.address && <p className="text-red-500 text-xs mt-1 font-medium">{fieldErrors.address}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Latitude</label>
              <input type="number" step="any" value={latitude} onChange={e => setLatitude(e.target.value)} className={getInputClass(!!fieldErrors.latitude)} placeholder="-6.200000" />
              {fieldErrors.latitude && <p className="text-red-500 text-xs mt-1 font-medium">{fieldErrors.latitude}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Longitude</label>
              <input type="number" step="any" value={longitude} onChange={e => setLongitude(e.target.value)} className={getInputClass(!!fieldErrors.longitude)} placeholder="106.816666" />
              {fieldErrors.longitude && <p className="text-red-500 text-xs mt-1 font-medium">{fieldErrors.longitude}</p>}
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={resetForm} className="px-3 py-1.5 text-sm text-slate-500 hover:text-slate-700">Batal</button>
            <button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium px-4 py-1.5 rounded-lg transition-colors">Simpan</button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {labs.map((lab) => (
          <div key={lab.id} className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-sm hover:border-slate-300 transition-all group flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-3">
                <div className="p-2 bg-primary-50 rounded-lg text-primary-600"><MapPin className="w-4 h-4" /></div>
                <div className="flex gap-1">
                  <button onClick={(e) => { e.preventDefault(); handleEdit(lab); }} className="text-slate-400 hover:text-primary-600 p-1.5 rounded-md hover:bg-slate-50"><Edit className="w-3.5 h-3.5" /></button>
                  <button onClick={(e) => { e.preventDefault(); handleDelete(lab.id); }} className="text-slate-400 hover:text-red-600 p-1.5 rounded-md hover:bg-red-50"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              </div>
              <Link to={`/app/labs/${lab.id}`}><h3 className="text-sm font-bold text-slate-900 group-hover:text-primary-600 transition-colors">{lab.name}</h3></Link>
              <p className="text-xs text-slate-400 mt-1 mb-4 line-clamp-2">{lab.address || 'Alamat belum diatur'}</p>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-primary-600 font-semibold">{lab.pools_count ?? 0} Kolam</span>
              {lab.latitude && lab.longitude && <span className="text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded text-[10px] font-mono">{lab.latitude}, {lab.longitude}</span>}
            </div>
          </div>
        ))}
        {labs.length === 0 && (
          <div className="col-span-full text-center py-12 border-2 border-dashed border-slate-200 rounded-xl">
            <MapPin className="w-8 h-8 mx-auto mb-2 text-slate-300" />
            <p className="text-sm text-slate-400">Belum ada lokasi lab.</p>
          </div>
        )}
      </div>
    </div>
  );
}
