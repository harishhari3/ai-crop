import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Leaf, Droplets, CloudRain, ChevronRight, RefreshCw } from 'lucide-react';

const FIELD = (id, label, placeholder, step = 'any', min, max) => ({ id, label, placeholder, step, min, max });

const soilFields = [
  FIELD('nitrogen',   'Nitrogen (N) kg/ha',   '0–300',  'any', 0, 300),
  FIELD('phosphorus', 'Phosphorus (P) kg/ha', '0–200',  'any', 0, 200),
  FIELD('potassium',  'Potassium (K) kg/ha',  '0–300',  'any', 0, 300),
  FIELD('ph',         'Soil pH',              '0–14',   'any', 0, 14),
  FIELD('moisture',   'Moisture (%)',         '0–100',  'any', 0, 100),
];

const weatherFields = [
  FIELD('rainfall',    'Rainfall (mm)',    '0–500',  'any', 0),
  FIELD('temperature', 'Temperature (°C)', '-20–60', 'any', -20, 60),
  FIELD('humidity',    'Humidity (%)',     '0–100',  'any', 0, 100),
];

const defaultForm = {
  crop_id: '', area: '',
  nitrogen: '', phosphorus: '', potassium: '', ph: '', moisture: '',
  rainfall: '', temperature: '', humidity: '',
};

export default function PredictPage() {
  const navigate = useNavigate();
  const [form, setForm]       = useState(defaultForm);
  const [crops, setCrops]     = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const [step, setStep]       = useState(1); // 1=Soil, 2=Weather, 3=Crop

  useEffect(() => { api.get('/api/crops').then(r => setCrops(r.data.data || [])).catch(console.error); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = {
        crop_id:     +form.crop_id,
        area:        +form.area,
        nitrogen:    +form.nitrogen,
        phosphorus:  +form.phosphorus,
        potassium:   +form.potassium,
        ph:          +form.ph,
        moisture:    +form.moisture,
        rainfall:    +form.rainfall,
        temperature: +form.temperature,
        humidity:    +form.humidity,
      };
      const { data } = await api.post('/api/predictions', payload);
      navigate('/result', { state: { prediction: data.data, cropName: crops.find(c => c.id === +form.crop_id)?.crop_name } });
    } catch (err) {
      setError(err.response?.data?.message || 'Prediction failed. Check all fields and try again.');
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { num: 1, label: 'Soil Data',    icon: <Droplets size={16}/> },
    { num: 2, label: 'Weather Data', icon: <CloudRain size={16}/> },
    { num: 3, label: 'Crop & Area',  icon: <Leaf size={16}/> },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="section-title text-3xl">Crop Yield Prediction</h1>
          <p className="section-sub">Fill in soil, weather, and crop details to get your AI prediction.</p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {steps.map(({ num, label, icon }, i) => (
            <div key={num} className="flex items-center gap-2">
              <button onClick={() => setStep(num)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all
                  ${step === num ? 'bg-primary-600 text-white' : step > num ? 'bg-primary-600/20 text-primary-400' : 'bg-white/5 text-gray-500'}`}>
                {icon} {label}
              </button>
              {i < steps.length - 1 && <div className={`w-8 h-px ${step > num ? 'bg-primary-600' : 'bg-white/10'}`}/>}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="glass-card p-8 animate-slide-up">
            {error && (
              <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">{error}</div>
            )}

            {/* Step 1 — Soil */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-6">
                  <Droplets className="text-primary-400" size={20}/>
                  <h2 className="text-white font-semibold text-lg">Soil Parameters</h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {soilFields.map(f => (
                    <div key={f.id}>
                      <label className="label">{f.label}</label>
                      <input id={`soil-${f.id}`} name={f.id} type="number" step={f.step}
                        min={f.min} max={f.max} required
                        value={form[f.id]} onChange={handleChange}
                        className="input-field" placeholder={f.placeholder}/>
                    </div>
                  ))}
                </div>
                <button type="button" onClick={() => setStep(2)} className="btn-primary w-full mt-4 flex items-center justify-center gap-2">
                  Next: Weather Data <ChevronRight size={16}/>
                </button>
              </div>
            )}

            {/* Step 2 — Weather */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-6">
                  <CloudRain className="text-primary-400" size={20}/>
                  <h2 className="text-white font-semibold text-lg">Weather Parameters</h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {weatherFields.map(f => (
                    <div key={f.id}>
                      <label className="label">{f.label}</label>
                      <input id={`weather-${f.id}`} name={f.id} type="number" step={f.step}
                        min={f.min} max={f.max} required
                        value={form[f.id]} onChange={handleChange}
                        className="input-field" placeholder={f.placeholder}/>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3 mt-4">
                  <button type="button" onClick={() => setStep(1)} className="btn-outline flex-1">← Back</button>
                  <button type="button" onClick={() => setStep(3)} className="btn-primary flex-1 flex items-center justify-center gap-2">
                    Next: Crop & Area <ChevronRight size={16}/>
                  </button>
                </div>
              </div>
            )}

            {/* Step 3 — Crop & Area */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-6">
                  <Leaf className="text-primary-400" size={20}/>
                  <h2 className="text-white font-semibold text-lg">Crop & Farm Area</h2>
                </div>

                <div>
                  <label className="label">Select Crop</label>
                  <select id="predict-crop" name="crop_id" required value={form.crop_id} onChange={handleChange}
                    className="input-field">
                    <option value="">— Choose a crop —</option>
                    {crops.map(c => (
                      <option key={c.id} value={c.id}>{c.crop_name} ({c.season})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="label">Farm Area (hectares)</label>
                  <input id="predict-area" name="area" type="number" step="0.01" min="0.01" required
                    value={form.area} onChange={handleChange}
                    className="input-field" placeholder="e.g. 2.5"/>
                </div>

                <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => setStep(2)} className="btn-outline flex-1">← Back</button>
                  <button id="predict-submit" type="submit" disabled={loading} className="btn-primary flex-1 flex items-center justify-center gap-2">
                    {loading ? <><RefreshCw size={16} className="animate-spin"/> Predicting…</> : '🌾 Predict Yield'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
