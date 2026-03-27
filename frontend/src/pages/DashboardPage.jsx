import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { Leaf, TrendingUp, History, FlaskConical, ChevronRight, RefreshCw } from 'lucide-react';

function StatCard({ icon, label, value, color }) {
  return (
    <div className="glass-card p-6 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-gray-400 text-sm">{label}</p>
        <p className="text-white text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [history, setHistory]   = useState([]);
  const [crops, setCrops]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [thirtyDaysAgo] = useState(() => new Date(Date.now() - 30 * 24 * 3600 * 1000));

  // Calculate monthly predictions count
  const monthlyPredictions = useMemo(() => {
    return history.filter(h => new Date(h.created_at) > thirtyDaysAgo).length;
  }, [history, thirtyDaysAgo]);

  useEffect(() => {
    Promise.all([
      api.get('/api/history'),
      api.get('/api/crops'),
    ]).then(([h, c]) => {
      setHistory(h.data.data || []);
      setCrops(c.data.data   || []);
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const latestPredictions = history.slice(0, 3);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-white">
            Good day, <span className="text-primary-400">{user?.name?.split(' ')[0]} 👋</span>
          </h1>
          <p className="text-gray-400 mt-1">Here's an overview of your agricultural AI dashboard.</p>
        </div>

        {/* Stats */}
        {loading ? (
          <div className="flex justify-center py-16"><RefreshCw className="animate-spin text-primary-400" size={28}/></div>
        ) : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 animate-slide-up">
              <StatCard icon={<TrendingUp className="text-primary-400" size={22}/>}  label="Total Predictions" value={history.length}       color="bg-primary-600/10"/>
              <StatCard icon={<Leaf className="text-emerald-400" size={22}/>}         label="Crops Available"    value={crops.length}          color="bg-emerald-600/10"/>
              <StatCard icon={<History className="text-blue-400" size={22}/>}         label="This Month"         value={monthlyPredictions} color="bg-blue-600/10"/>
              <StatCard icon={<FlaskConical className="text-yellow-400" size={22}/>}  label="Latest Yield (kg/ha)" value={history[0]?.predicted_yield ? (+history[0].predicted_yield).toFixed(0) : '—'} color="bg-yellow-600/10"/>
            </div>

            {/* Quick actions */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="glass-card p-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 to-transparent pointer-events-none"/>
                <Leaf className="text-primary-400 mb-3" size={28}/>
                <h2 className="text-xl font-bold text-white mb-2">New Prediction</h2>
                <p className="text-gray-400 text-sm mb-4">Enter soil & weather data to predict your crop yield instantly.</p>
                <Link to="/predict" className="btn-primary inline-flex items-center gap-2">
                  Start Predicting <ChevronRight size={16}/>
                </Link>
              </div>

              <div className="glass-card p-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-transparent pointer-events-none"/>
                <History className="text-blue-400 mb-3" size={28}/>
                <h2 className="text-xl font-bold text-white mb-2">Prediction History</h2>
                <p className="text-gray-400 text-sm mb-4">View all your past predictions with charts and detailed results.</p>
                <Link to="/history" className="btn-outline inline-flex items-center gap-2 !border-blue-600/50 !text-blue-400 hover:!bg-blue-600 hover:!text-white">
                  View History <ChevronRight size={16}/>
                </Link>
              </div>
            </div>

            {/* Recent predictions */}
            {latestPredictions.length > 0 && (
              <div className="glass-card p-6 animate-fade-in">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-white">Recent Predictions</h2>
                  <Link to="/history" className="text-primary-400 text-sm hover:text-primary-300">View all →</Link>
                </div>
                <div className="space-y-3">
                  {latestPredictions.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-white/3 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                      <div>
                        <p className="text-white font-medium">{item.crop_name}</p>
                        <p className="text-gray-500 text-xs mt-0.5">{item.season} • {new Date(item.date || item.created_at).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-primary-400 font-semibold">{item.predicted_yield ? (+item.predicted_yield).toFixed(0) + ' kg/ha' : 'Pending'}</p>
                        <p className="text-gray-500 text-xs">{item.area} ha</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {history.length === 0 && (
              <div className="glass-card p-12 text-center animate-fade-in">
                <Leaf className="text-gray-600 mx-auto mb-4" size={48}/>
                <h3 className="text-white font-semibold text-lg mb-2">No predictions yet</h3>
                <p className="text-gray-400 text-sm mb-6">Make your first crop yield prediction to get started.</p>
                <Link to="/predict" className="btn-primary inline-flex items-center gap-2">
                  Make a Prediction <ChevronRight size={16}/>
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
