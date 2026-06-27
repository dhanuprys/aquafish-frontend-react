import { useEffect, useState } from 'react';
import { poolService } from '../../services/poolService';
import { Activity, Droplet, AlertTriangle, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { echoService } from '../../services/echoService';

export default function Dashboard() {
  const [pools, setPools] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [poolStatuses, setPoolStatuses] = useState<Record<string, string>>({});
  const [poolLastSeen, setPoolLastSeen] = useState<Record<string, string>>({});
  const [isSyncing, setIsSyncing] = useState(false);
  const [currentTime, setCurrentTime] = useState(() => Date.now());
  const token = useAuthStore(state => state.token);

  // Force re-render every 30 seconds to check for offline sensors
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchPools = async () => {
      try {
        const res = await poolService.getPools();
        const loadedPools = res.data || [];
        setPools(loadedPools);
        
        // Pre-fill initial statuses and last seen from eager-loaded latest_sensor_data
        const initialStatuses: Record<string, string> = {};
        const initialLastSeen: Record<string, string> = {};
        loadedPools.forEach((p: any) => {
          if (p.latest_sensor_data) {
            if (p.latest_sensor_data.prediction) {
              initialStatuses[p.id] = p.latest_sensor_data.prediction;
            }
            initialLastSeen[p.id] = p.latest_sensor_data.created_at;
          }
        });
        setPoolStatuses(initialStatuses);
        setPoolLastSeen(initialLastSeen);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPools();
  }, []);

  useEffect(() => {
    if (!token || pools.length === 0) return;

    const echo = echoService.getEcho(token);

    pools.forEach(pool => {
      const channel = echo.private(`pool.${pool.id}`);
      
      channel.listen('.SensorData.Created', () => {
        setIsSyncing(true);
        setTimeout(() => setIsSyncing(false), 1500);
        // We no longer set 'Menunggu...' to prevent UI flickering.
      });

      channel.listen('.SensorData.Updated', (e: any) => {
        setPoolStatuses(prev => ({ ...prev, [pool.id]: e.prediction }));
        setPoolLastSeen(prev => ({ ...prev, [pool.id]: new Date().toISOString() }));
      });
    });

    return () => {
      // Gracefully leave channels instead of disconnecting entirely
      pools.forEach(pool => {
        echo.leave(`pool.${pool.id}`);
      });
    };
  }, [pools, token]);

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-8 bg-slate-100 w-48 rounded-lg"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="h-24 bg-slate-100 rounded-xl"></div>
          <div className="h-24 bg-slate-100 rounded-xl"></div>
          <div className="h-24 bg-slate-100 rounded-xl"></div>
        </div>
        <div className="h-6 bg-slate-100 w-32 rounded-lg"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="h-40 bg-slate-100 rounded-xl"></div>
          <div className="h-40 bg-slate-100 rounded-xl"></div>
          <div className="h-40 bg-slate-100 rounded-xl"></div>
        </div>
      </div>
    );
  }

  const attentionCount = Object.values(poolStatuses).filter(status => status === 'Anomaly').length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-0.5">Ringkasan pemantauan kolam real-time</p>
        </div>
        {isSyncing && (
          <div className="flex items-center gap-1.5 text-primary-600 bg-primary-50 px-2.5 py-1 rounded-md text-xs font-medium">
            <RefreshCw className="w-3 h-3 animate-spin" />
            <span>Sinkronisasi...</span>
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white border border-slate-200/80 p-5 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Kolam</h3>
            <div className="p-1.5 bg-primary-50 rounded-md text-primary-600">
              <Droplet className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900">{pools.length}</p>
        </div>
        
        <div className="bg-white border border-slate-200/80 p-5 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Ikan</h3>
            <div className="p-1.5 bg-blue-50 rounded-md text-blue-600">
              <Activity className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900">
            {pools.reduce((acc, curr) => acc + (curr.fish_count || 0), 0).toLocaleString()}
          </p>
        </div>
        
        <div className="bg-white border border-slate-200/80 p-5 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Perlu Perhatian</h3>
            <div className="p-1.5 bg-red-50 rounded-md text-red-600">
              <AlertTriangle className="w-3.5 h-3.5" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900">{attentionCount}</p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-slate-900">Kolam Aktif</h2>
        <span className="text-xs text-slate-400">{pools.length} total</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {pools.map(pool => {
          const rawStatus = poolStatuses[pool.id];
          const lastSeen = poolLastSeen[pool.id];
          
          let status = rawStatus || 'Offline';
          if (lastSeen) {
            const minutesSince = (currentTime - new Date(lastSeen).getTime()) / 60000;
            if (minutesSince > 5) {
              status = 'Offline';
            }
          }

          const isAnomaly = status === 'Anomaly';
          const isOffline = status === 'Offline';

          return (
            <Link to={`/app/pools/${pool.id}`} key={pool.id} className={`bg-white border p-5 rounded-xl transition-all group flex flex-col justify-between ${
              isAnomaly 
                ? 'border-red-200 bg-red-50/30' 
                : isOffline
                  ? 'border-slate-200/80 opacity-60'
                  : 'border-slate-200/80 hover:border-primary-300 hover:shadow-sm'
            }`}>
              <div>
                <div className="flex items-start justify-between mb-3">
                  <h3 className={`text-sm font-semibold ${isAnomaly ? 'text-red-700' : isOffline ? 'text-slate-400' : 'text-slate-900'}`}>
                    {pool.name}
                  </h3>
                  <div className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                    isAnomaly
                      ? 'bg-red-100 text-red-600'
                      : isOffline
                        ? 'bg-slate-100 text-slate-400'
                        : 'bg-emerald-50 text-emerald-600'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      isAnomaly ? 'bg-red-500 animate-pulse' : isOffline ? 'bg-slate-300' : 'bg-emerald-500'
                    }`}></span>
                    {status}
                  </div>
                </div>
                <p className="text-xs text-slate-400 mb-4">{pool.location || 'Lokasi tidak diatur'}</p>
              </div>
              
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">{pool.fish_count?.toLocaleString()} Ikan</span>
                <span className="text-primary-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">Detail →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
