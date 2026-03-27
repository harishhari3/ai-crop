import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { History, Leaf, TrendingUp, ChevronRight, RefreshCw, Search, Calendar } from 'lucide-react';

export default function HistoryPage() {
  const [history, setHistory]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search,  setSearch]    = useState('');
  const [error,   setError]     = useState('');

  useEffect(() => {
    api.get('/api/history')
      .then(r => setHistory(r.data.data || []))
      .catch(() => setError('Failed to load prediction history.'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = history.filter(item =>
    (item.crop_name || '').toLowerCase().includes(search.toLowerCase()) ||
    (item.season    || '').toLowerCase().includes(search.toLowerCase())
  );

  const totalYield = history.reduce((sum, h) => sum + (+(h.predicted_yield) || 0), 0);
  const avgYield   = history.length ? (totalYield / history.length).toFixed(0) : 0;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 animate-fade-in">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <History className="text-primary-400" size={28}/> Prediction History
            </h1>
            <p className="text-gray-400 mt-1">All your past crop yield predictions.</p>
          </div>
          <Link to="/predict" className="btn-primary inline-flex items-center gap-2 self-start sm:self-auto">
            New Prediction <ChevronRight size={16}/>
          </Link>
        </div>

        {/* Summary stats */}
        {!loading && history.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8 animate-slide-up">
            <div className="glass-card p-5">
              <p className="text-gray-400 text-sm">Total Predictions</p>
              <p className="text-3xl font-extrabold text-white mt-1">{history.length}</p>
            </div>
            <div className="glass-card p-5">
              <p className="text-gray-400 text-sm">Avg Yield (kg/ha)</p>
              <p className="text-3xl font-extrabold text-primary-400 mt-1">{avgYield}</p>
            </div>
            <div className="glass-card p-5 col-span-2 sm:col-span-1">
              <p className="text-gray-400 text-sm">Latest Crop</p>
              <p className="text-xl font-bold text-white mt-1 truncate">{history[0]?.crop_name || '—'}</p>
            </div>
          </div>
        )}

        {/* Search */}
        {!loading && history.length > 0 && (
          <div className="relative mb-6">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"/>
            <input
              id="history-search"
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by crop or season…"
              className="input-field pl-10"
            />
          </div>
        )}

        {/* Content */}
        {loading ? (
          <div className="flex justify-center py-24">
            <RefreshCw className="animate-spin text-primary-400" size={32}/>
          </div>
        ) : error ? (
          <div className="glass-card p-8 text-center text-red-400">{error}</div>
        ) : filtered.length === 0 ? (
          <div className="glass-card p-16 text-center animate-fade-in">
            <Leaf className="text-gray-600 mx-auto mb-4" size={52}/>
            <h2 className="text-white font-semibold text-xl mb-2">
              {history.length === 0 ? 'No predictions yet' : 'No results found'}
            </h2>
            <p className="text-gray-400 text-sm mb-6">
              {history.length === 0
                ? 'Make your first crop yield prediction to see it here.'
                : 'Try a different search term.'}
            </p>
            {history.length === 0 && (
              <Link to="/predict" className="btn-primary inline-flex items-center gap-2">
                Make a Prediction <ChevronRight size={16}/>
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-3 animate-slide-up">
            {filtered.map((item, idx) => (
              <div
                key={item.id ?? idx}
                className="glass-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4
                           hover:border-primary-600/30 transition-all duration-200 group"
              >
                {/* Left */}
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 bg-primary-600/10 rounded-xl flex items-center justify-center
                                  group-hover:bg-primary-600/20 transition-colors shrink-0">
                    <Leaf className="text-primary-400" size={20}/>
                  </div>
                  <div>
                    <p className="text-white font-semibold">{item.crop_name || 'Unknown Crop'}</p>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="text-gray-500 text-xs">{item.season || '—'}</span>
                      <span className="text-gray-600 text-xs">•</span>
                      <span className="flex items-center gap-1 text-gray-500 text-xs">
                        <Calendar size={11}/>{new Date(item.date || item.created_at).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' })}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right */}
                <div className="flex items-center gap-6 sm:gap-8 pl-15 sm:pl-0">
                  <div className="text-right">
                    <p className="text-gray-400 text-xs">Area</p>
                    <p className="text-white font-medium">{item.area ?? '—'} ha</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-400 text-xs">Yield</p>
                    <p className="text-primary-400 font-bold text-lg flex items-center gap-1">
                      <TrendingUp size={15}/>
                      {item.predicted_yield ? (+item.predicted_yield).toFixed(0) + ' kg/ha' : <span className="text-gray-500 text-sm font-normal">Pending</span>}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
