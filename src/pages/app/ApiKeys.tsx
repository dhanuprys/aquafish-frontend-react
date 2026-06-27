import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiTokenService, type ApiToken } from '../../services/apiTokenService';
import { Key, Plus, Trash2, Copy, Check, FileJson } from 'lucide-react';
import { handleApiError, getInputClass } from '../../utils/errorHandler';

export default function ApiKeys() {
  const [tokens, setTokens] = useState<ApiToken[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [newToken, setNewToken] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');

  const fetchTokens = async () => {
    try {
      const res = await apiTokenService.getTokens();
      if (res.success) setTokens(res.data || []);
    } catch (error) { console.error(error); }
    finally { setLoading(false); }
  };
  useEffect(() => { fetchTokens(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setFormError('');
    try {
      const res = await apiTokenService.createToken(name);
      if (res.success && res.data) { 
        setNewToken(res.data.token); 
        setName(''); 
        setShowForm(false); 
        fetchTokens(); 
      }
    } catch (err) { 
      handleApiError(err, setFieldErrors, setFormError, "Gagal membuat API Key"); 
    }
  };
  
  const handleRevoke = async (id: number) => {
    if (!window.confirm("Cabut akses API Key ini?")) return;
    try { await apiTokenService.revokeToken(id); fetchTokens(); } catch { alert("Gagal mencabut API Key"); }
  };
  
  const handleCopy = () => {
    if (newToken) { navigator.clipboard.writeText(newToken); setCopied(true); setTimeout(() => setCopied(false), 2000); }
  };

  if (loading) return (<div className="animate-pulse space-y-6"><div className="h-8 bg-slate-100 w-48 rounded-lg"></div><div className="h-64 bg-slate-100 rounded-xl"></div></div>);

  return (
    <div>
      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-xl font-bold text-slate-900">Akses Data</h1>
            <Link to="/public-access" target="_blank" className="text-xs font-medium text-primary-600 bg-primary-50 border border-primary-100 hover:bg-primary-100 px-2 py-0.5 rounded-md transition-colors inline-flex items-center gap-1">
              <FileJson className="w-3 h-3" /> API Docs
            </Link>
          </div>
          <p className="text-sm text-slate-500">Kelola API Keys untuk mengakses data sensor publik.</p>
        </div>
        <button onClick={() => { setShowForm(true); setNewToken(null); setFieldErrors({}); setFormError(''); }} className="bg-slate-900 hover:bg-slate-800 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Buat Key
        </button>
      </div>

      {newToken && (
        <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl mb-6">
          <h3 className="text-sm font-semibold text-emerald-800 mb-1">API Key berhasil dibuat</h3>
          <p className="text-xs text-emerald-700 mb-3">Salin sekarang. <strong>Token tidak akan ditampilkan lagi.</strong></p>
          <div className="flex items-center gap-2">
            <code className="flex-1 bg-white border border-emerald-200 px-3 py-2 rounded-lg text-emerald-900 font-mono text-xs break-all">{newToken}</code>
            <button onClick={handleCopy} className="bg-white border border-emerald-200 text-emerald-700 hover:bg-emerald-100 p-2 rounded-lg transition-colors shrink-0">
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}

      {showForm && !newToken && (
        <form onSubmit={handleCreate} className="bg-white border border-slate-200 p-5 rounded-xl mb-6 space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">Buat API Key Baru</h2>
          
          {formError && (
            <div className="bg-red-50 border border-red-100 text-red-600 p-3 rounded-lg text-sm flex items-center gap-2 mb-2">
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0"></div>
              {formError}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Nama Token</label>
            <input 
              type="text" 
              required 
              value={name} 
              onChange={e => setName(e.target.value)} 
              className={getInputClass(!!fieldErrors.name)} 
              placeholder="Contoh: Integrasi Python" 
            />
            {fieldErrors.name && <p className="text-red-500 text-xs mt-1 font-medium">{fieldErrors.name}</p>}
          </div>
          <div className="flex justify-end gap-2 mt-2">
            <button type="button" onClick={() => setShowForm(false)} className="px-3 py-1.5 text-sm text-slate-500 hover:text-slate-700">Batal</button>
            <button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium px-4 py-1.5 rounded-lg transition-colors">Generate</button>
          </div>
        </form>
      )}

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Nama Token</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Terakhir Digunakan</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Akses</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">Dibuat</th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-slate-400 uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {tokens.length === 0 ? (
              <tr><td colSpan={5} className="px-4 py-12 text-center text-sm text-slate-400"><Key className="w-8 h-8 mx-auto mb-2 opacity-20" />Belum ada API Key.</td></tr>
            ) : tokens.map((token) => (
              <tr key={token.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-4 py-3"><div className="flex items-center gap-2.5"><div className="p-1.5 bg-primary-50 text-primary-600 rounded-md"><Key className="w-3.5 h-3.5" /></div><span className="text-sm font-medium text-slate-900">{token.name}</span></div></td>
                <td className="px-4 py-3 text-slate-500 text-xs">{token.last_used_at ? new Date(token.last_used_at).toLocaleString('id-ID') : '—'}</td>
                <td className="px-4 py-3 text-xs font-semibold text-slate-700">{token.uses_count}</td>
                <td className="px-4 py-3 text-slate-500 text-xs">{new Date(token.created_at).toLocaleString('id-ID')}</td>
                <td className="px-4 py-3 text-right"><button onClick={() => handleRevoke(token.id)} className="text-slate-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-md transition-colors inline-flex items-center gap-1 text-xs font-medium"><Trash2 className="w-3.5 h-3.5" /> Cabut</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
