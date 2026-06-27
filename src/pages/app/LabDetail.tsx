import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { labService } from '../../services/labService';
import { MapPin, ArrowLeft, Droplet, Activity, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function LabDetail() {
  const { id } = useParams<{ id: string }>();
  const [lab, setLab] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const fetchDetail = async () => {
      try {
        const res = await labService.getLabDetail(id);
        if (res.success) {
          setLab(res.data);
        }
      } catch (error) {
        console.error('Failed to fetch lab detail:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="animate-pulse space-y-8">
        <div className="h-6 bg-surface-hover w-32 rounded-lg"></div>
        <div className="h-32 bg-surface-hover rounded-2xl"></div>
        <div className="h-8 bg-surface-hover w-48 rounded-lg mt-8 mb-4"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1,2,3].map(i => <div key={i} className="h-48 bg-surface-hover rounded-2xl"></div>)}
        </div>
      </div>
    );
  }

  if (!lab) {
    return (
      <div className="text-center py-20">
        <p className="text-red-600 text-lg">Lokasi Lab tidak ditemukan.</p>
        <Link to="/app/labs" className="text-primary-600 mt-2 inline-block">Kembali ke Daftar</Link>
      </div>
    );
  }

  const totalFish = lab.pools?.reduce((acc: number, curr: any) => acc + (curr.fish_count || 0), 0) || 0;

  return (
    <div>
      <Link to="/app/labs" className="inline-flex items-center gap-2 text-text-muted hover:text-text mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Kembali ke Lokasi Lab
      </Link>

      <div className="bg-surface border border-surface-hover/70 p-8 rounded-2xl mb-8 relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 text-primary-900/10 pointer-events-none">
          <MapPin className="w-64 h-64" />
        </div>
        
        <div className="relative z-10">
          <h1 className="text-3xl font-bold text-text mb-2">{lab.name}</h1>
          <p className="text-text-muted flex items-start gap-2 max-w-2xl">
            <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
            <span>
              {lab.address || 'Alamat tidak diatur'}
              {lab.latitude && lab.longitude && (
                <span className="block mt-1 text-xs text-primary-600 font-mono">
                  Koordinat: {lab.latitude}, {lab.longitude}
                </span>
              )}
            </span>
          </p>

          <div className="flex flex-wrap gap-6 mt-8 pt-6 border-t border-surface-hover/70">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary-100 rounded-lg text-primary-600">
                <Droplet className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-text-muted font-medium uppercase tracking-wider">Total Kolam</p>
                <p className="text-2xl font-bold text-text">{lab.pools?.length || 0}</p>
              </div>
            </div>
            
            <div className="w-px h-12 bg-surface-hover hidden md:block"></div>

            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                <Activity className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-text-muted font-medium uppercase tracking-wider">Total Ikan</p>
                <p className="text-2xl font-bold text-text">{totalFish.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-xl font-bold text-text mb-6">Kolam Terdaftar</h2>
      
      {lab.pools && lab.pools.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lab.pools.map((pool: any) => {
            const status = pool.latest_sensor_data?.prediction;
            const isAnomaly = status === 'Anomaly';

            return (
              <Link to={`/app/pools/${pool.id}`} key={pool.id} className={`bg-surface border p-6 rounded-2xl transition-all duration-300 group flex flex-col justify-between ${
                isAnomaly 
                  ? 'border-red-500/70 shadow-[0_0_20px_rgba(239,68,68,0.2)] hover:border-red-400' 
                  : 'border-surface-hover/70 hover:border-primary-500'
              }`}>
                <div>
                  <h3 className={`text-lg font-bold mb-1 ${isAnomaly ? 'text-red-600' : 'text-text group-hover:text-primary-600'}`}>
                    {pool.name}
                  </h3>
                  <p className="text-sm text-text-muted mb-4">{pool.location || 'Lokasi tidak diatur'}</p>
                </div>
                
                <div>
                  {status && (
                    <div className={`flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full border text-sm w-max ${
                      isAnomaly
                        ? 'bg-red-100 border-red-200 text-red-600 animate-pulse'
                        : status === 'Normal'
                          ? 'bg-primary-50 border-primary-800 text-primary-600'
                          : 'bg-surface-hover border-surface text-text-muted'
                    }`}>
                      {isAnomaly ? <AlertTriangle className="w-4 h-4" /> : status === 'Normal' ? <CheckCircle2 className="w-4 h-4" /> : <Activity className="w-4 h-4" />}
                      <span className="font-medium">Status: {status}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-text-muted">{pool.fish_count} Ikan</span>
                    <span className={isAnomaly ? 'text-red-600 font-bold' : 'text-primary-600'}>
                      Lihat Detail →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="bg-surface border border-surface-hover/70 rounded-2xl p-12 text-center">
          <Droplet className="w-12 h-12 text-surface-hover mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text mb-2">Belum Ada Kolam</h3>
          <p className="text-text-muted mb-6">Lokasi lab ini belum memiliki kolam yang terdaftar.</p>
          <Link to="/app/pools" className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-text px-6 py-2.5 rounded-lg font-medium transition-colors">
            Kelola Kolam
          </Link>
        </div>
      )}
    </div>
  );
}
