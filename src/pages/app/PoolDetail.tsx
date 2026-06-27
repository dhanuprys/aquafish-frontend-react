import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { poolService } from '../../services/poolService';
import { useAuthStore } from '../../store/useAuthStore';
import { echoService } from '../../services/echoService';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { ArrowLeft, AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react';

interface SensorDataPoint {
  id: string;
  pool_id: string;
  ph: number;
  ammonia: number;
  temp: number;
  do: number;
  nitrate: number;
  turbidity: number;
  manganese: number;
  prediction: string | null;
  time: string;
  created_at: string;
}

const MAX_CHART_POINTS = 50;

export default function PoolDetail() {
  const { id } = useParams<{ id: string }>();
  const [pool, setPool] = useState<any>(null);
  const [sensorData, setSensorData] = useState<SensorDataPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const token = useAuthStore(state => state.token);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;

    const fetchDetail = async () => {
      try {
        const res = await poolService.getPoolDetail(id);
        if (cancelled) return;
        setPool(res.data);
        const formattedData = (res.data.sensor_data || []).map((d: any) => ({
          ...d,
          time: new Date(d.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        }));
        setSensorData(formattedData);
      } catch (error) {
        console.error('Failed to fetch pool detail:', error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchDetail();
    return () => { cancelled = true; };
  }, [id]);

  useEffect(() => {
    if (!id || !token) return;
    const echo = echoService.getEcho(token);
    const channel = echo.private(`pool.${id}`);

    channel.listen('.SensorData.Created', (e: any) => {
      setIsSyncing(true);
      setTimeout(() => setIsSyncing(false), 1500);
      setSensorData(prev => {
        const newPoint: SensorDataPoint = {
          ...e.sensorData,
          time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          prediction: prev.length > 0 ? prev[prev.length - 1].prediction : 'Memeriksa...', 
        };
        const updated = [...prev, newPoint];
        return updated.length > MAX_CHART_POINTS ? updated.slice(-MAX_CHART_POINTS) : updated;
      });
    });

    channel.listen('.SensorData.Updated', (e: any) => {
      setSensorData(prev => prev.map(item => item.id === e.id ? { ...item, prediction: e.prediction } : item));
    });

    return () => { echo.leave(`pool.${id}`); };
  }, [id, token]);

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-4 bg-slate-100 w-24 rounded"></div>
        <div className="flex justify-between items-start">
          <div className="space-y-2"><div className="h-8 bg-slate-100 w-64 rounded-lg"></div><div className="h-4 bg-slate-100 w-48 rounded"></div></div>
          <div className="h-8 bg-slate-100 w-28 rounded-full"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{[1,2,3,4].map(i => <div key={i} className="h-20 bg-slate-100 rounded-xl"></div>)}</div>
        <div className="h-[400px] bg-slate-100 rounded-xl"></div>
      </div>
    );
  }

  if (!pool) {
    return (
      <div className="text-center py-20">
        <p className="text-slate-500 text-sm">Kolam tidak ditemukan.</p>
        <Link to="/app/pools" className="text-primary-600 hover:text-primary-700 text-sm font-medium mt-2 inline-block transition-colors">Kembali ke Daftar</Link>
      </div>
    );
  }

  const latestData = sensorData[sensorData.length - 1];
  const isAnomaly = latestData?.prediction === 'Anomaly';

  return (
    <div>
      <Link to="/app/pools" className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 mb-6 transition-colors">
        <ArrowLeft className="w-3.5 h-3.5" /> Kembali
      </Link>

      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-slate-900">{pool.name}</h1>
            {isSyncing && (
              <div className="flex items-center gap-1.5 text-primary-600 bg-primary-50 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider">
                <RefreshCw className="w-3 h-3 animate-spin" /> Sync
              </div>
            )}
          </div>
          <p className="text-sm text-slate-500">{pool.location || 'Tanpa lokasi'} • {pool.fish_count?.toLocaleString() || 0} Ikan</p>
        </div>

        {latestData && (
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border shrink-0 text-sm ${
            isAnomaly
              ? 'bg-red-50 border-red-200 text-red-700'
              : 'bg-emerald-50 border-emerald-200 text-emerald-700'
          }`}>
            {isAnomaly ? <AlertTriangle className="w-4 h-4 text-red-500 animate-pulse" /> : <CheckCircle2 className="w-4 h-4" />}
            <span className="font-semibold">{latestData.prediction || 'Memeriksa...'}</span>
          </div>
        )}
      </div>

      {isAnomaly && (
        <div className="bg-red-50/50 border border-red-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <div className="p-2 bg-red-100 rounded-lg text-red-600 shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-red-800 font-semibold text-sm mb-1">Peringatan: Kualitas Air Memburuk!</h3>
            <p className="text-red-600 text-xs leading-relaxed max-w-3xl">
              Sistem AI mendeteksi kondisi air sebagai <strong>Anomaly</strong>. 
              Segera lakukan pengecekan fisik (aerasi, filterasi, atau pergantian air) 
              untuk mencegah stress atau kematian masal pada ikan.
            </p>
          </div>
        </div>
      )}

      {/* Sensor Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'pH Level', value: latestData?.ph, color: 'text-blue-600', unit: '' },
          { label: 'Amonia', value: latestData?.ammonia, color: 'text-amber-600', unit: 'mg/L' },
          { label: 'Oksigen (DO)', value: latestData?.do, color: 'text-cyan-600', unit: 'mg/L' },
          { label: 'Suhu', value: latestData?.temp, color: 'text-red-600', unit: '°C' },
        ].map(stat => (
          <div key={stat.label} className="bg-white border border-slate-200/80 p-4 rounded-xl">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">{stat.label}</h4>
            <div className="flex items-baseline gap-1">
              <span className={`text-2xl font-bold ${stat.color}`}>
                {stat.value != null ? Number(stat.value).toFixed(2) : '—'}
              </span>
              <span className="text-xs font-medium text-slate-400">{stat.unit}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="bg-white border border-slate-200/80 p-5 rounded-xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-semibold text-slate-900">Real-time Sensor Monitoring</h2>
        </div>
        
        {sensorData.length === 0 ? (
          <div className="h-[300px] flex items-center justify-center text-sm text-slate-400 border border-dashed border-slate-200 rounded-lg">
            Menunggu data dari perangkat IoT...
          </div>
        ) : (
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sensorData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" stroke="#cbd5e1" tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" stroke="#cbd5e1" tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                <YAxis yAxisId="right" orientation="right" stroke="#cbd5e1" tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 500 }}
                  labelStyle={{ color: '#64748b', fontSize: '10px', marginBottom: '4px' }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }} iconType="circle" iconSize={6} />
                <Line yAxisId="left" type="monotone" dataKey="ph" stroke="#2563eb" strokeWidth={2} dot={false} name="pH" animationDuration={300} />
                <Line yAxisId="right" type="monotone" dataKey="temp" stroke="#dc2626" strokeWidth={2} dot={false} name="Suhu (°C)" animationDuration={300} />
                <Line yAxisId="left" type="monotone" dataKey="ammonia" stroke="#d97706" strokeWidth={2} dot={false} name="Amonia" animationDuration={300} />
                <Line yAxisId="left" type="monotone" dataKey="do" stroke="#0891b2" strokeWidth={2} dot={false} name="Oksigen" animationDuration={300} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
