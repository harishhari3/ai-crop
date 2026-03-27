import { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { CheckCircle2, Leaf, FlaskConical, TrendingUp, ChevronRight, RotateCcw } from 'lucide-react';

export default function ResultPage() {
  const { state }  = useLocation();
  const navigate   = useNavigate();
  const prediction = state?.prediction;
  const cropName   = state?.cropName || prediction?.crop_name || 'Unknown';

  const [fertilizers, setFertilizers] = useState([]);

  useEffect(() => {
    if (!prediction) { navigate('/predict'); return; }
    if (prediction.crop_id) {
      api.get(`/api/fertilizers/crop/${prediction.crop_id}`)
        .then(r => setFertilizers(r.data.data || []))
        .catch(console.error);
    }
  }, [prediction, navigate]);

  if (!prediction) return null;

  const yield_val   = prediction.predicted_yield ? (+prediction.predicted_yield).toFixed(1) : null;
  const total_yield = yield_val && prediction.area ? (yield_val * prediction.area).toFixed(0) : null;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-3xl mx-auto animate-slide-up">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="inline-flex w-16 h-16 bg-primary-600/20 border-2 border-primary-600/40 rounded-full items-center justify-center mb-4 animate-pulse-slow">
            <CheckCircle2 className="text-primary-400" size={32}/>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Prediction Complete!</h1>
          <p className="text-gray-400">AI analysis completed for <span className="text-primary-400 font-medium">{cropName}</span></p>
        </div>

        <div className="space-y-4">
          {/* Yield Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="glass-card p-6 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 to-transparent pointer-events-none"/>
              <TrendingUp className="text-primary-400 mb-3" size={24}/>
              <p className="text-gray-400 text-sm">Predicted Yield</p>
              <p className="text-4xl font-extrabold text-white mt-1">
                {yield_val ? <>{yield_val}<span className="text-lg text-gray-400 font-normal ml-1">kg/ha</span></> : <span className="text-gray-500 text-2xl">ML Service Offline</span>}
              </p>
            </div>
            <div className="glass-card p-6">
              <Leaf className="text-emerald-400 mb-3" size={24}/>
              <p className="text-gray-400 text-sm">Total Expected (from {prediction.area} ha)</p>
              <p className="text-4xl font-extrabold text-white mt-1">
                {total_yield ? <>{total_yield}<span className="text-lg text-gray-400 font-normal ml-1">kg</span></> : <span className="text-gray-500 text-2xl">—</span>}
              </p>
            </div>
          </div>

          {/* Recommendation */}
          {prediction.recommendation && (
            <div className="glass-card p-6">
              <div className="flex items-center gap-2 mb-3">
                <Leaf className="text-primary-400" size={20}/>
                <h2 className="text-white font-semibold">AI Recommendation</h2>
              </div>
              <p className="text-gray-300 leading-relaxed">{prediction.recommendation}</p>
            </div>
          )}

          {/* Fertilizers */}
          {fertilizers.length > 0 && (
            <div className="glass-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <FlaskConical className="text-yellow-400" size={20}/>
                <h2 className="text-white font-semibold">Recommended Fertilizers</h2>
              </div>
              <div className="space-y-2">
                {fertilizers.map(f => (
                  <div key={f.id} className="flex items-center justify-between p-3 bg-white/3 rounded-xl border border-white/5">
                    <span className="text-gray-200 text-sm font-medium">{f.fertilizer_name}</span>
                    <span className="text-yellow-400 text-sm">{f.recommended_amount} kg/ha</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Soil & Weather Summary */}
          <div className="glass-card p-6">
            <h2 className="text-white font-semibold mb-4">Input Summary</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              {[
                { label: 'Nitrogen',    value: `${prediction.nitrogen ?? '—'} kg/ha` },
                { label: 'Phosphorus',  value: `${prediction.phosphorus ?? '—'} kg/ha` },
                { label: 'Potassium',   value: `${prediction.potassium ?? '—'} kg/ha` },
                { label: 'pH',          value: prediction.ph ?? '—' },
                { label: 'Moisture',    value: `${prediction.moisture ?? '—'}%` },
                { label: 'Rainfall',    value: `${prediction.rainfall ?? '—'} mm` },
                { label: 'Temperature', value: `${prediction.temperature ?? '—'}°C` },
                { label: 'Humidity',    value: `${prediction.humidity ?? '—'}%` },
              ].map(({ label, value }) => (
                <div key={label} className="bg-white/3 rounded-lg p-3 border border-white/5">
                  <p className="text-gray-500 text-xs">{label}</p>
                  <p className="text-white font-medium mt-0.5">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link to="/predict" className="btn-primary flex-1 flex items-center justify-center gap-2">
              <RotateCcw size={16}/> New Prediction
            </Link>
            <Link to="/history" className="btn-outline flex-1 flex items-center justify-center gap-2">
              View History <ChevronRight size={16}/>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
