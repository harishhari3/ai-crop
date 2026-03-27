import { useState, useRef, useCallback } from 'react';
import {
  Camera, Upload, Leaf, Droplets, Sun, Thermometer, AlertTriangle,
  CheckCircle2, XCircle, RefreshCw, Sparkles, ChevronDown, FlaskConical, X,
} from 'lucide-react';
import api from '../api/axios';

/* ── Health badge colour ── */
const HEALTH_STYLES = {
  Healthy:  { bar: 'bg-green-500',  text: 'text-green-400',  bg: 'bg-green-500/10 border-green-500/30',  icon: <CheckCircle2 size={16}/> },
  Stressed: { bar: 'bg-yellow-500', text: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/30', icon: <AlertTriangle size={16}/> },
  Diseased: { bar: 'bg-orange-500', text: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/30', icon: <AlertTriangle size={16}/> },
  Critical: { bar: 'bg-red-500',    text: 'text-red-400',    bg: 'bg-red-500/10 border-red-500/30',       icon: <XCircle size={16}/> },
};

/* ── Result card ── */
function InfoCard({ icon, label, children, accent = 'text-primary-400' }) {
  return (
    <div className="glass-card p-5">
      <p className={`text-xs font-semibold uppercase tracking-widest ${accent} flex items-center gap-1.5 mb-3`}>
        {icon} {label}
      </p>
      {children}
    </div>
  );
}

export default function PlantScanPage() {
  const [image, setImage]       = useState(null);   // { base64, dataUrl, mimeType }
  const [result, setResult]     = useState(null);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [dragging, setDragging] = useState(false);
  const fileRef  = useRef();
  const dropRef  = useRef();

  /* ── Process file ── */
  const processFile = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, WEBP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl   = e.target.result;
      const base64    = dataUrl.split(',')[1];
      const mimeType  = file.type;
      setImage({ base64, dataUrl, mimeType });
      setResult(null);
      setError('');
    };
    reader.readAsDataURL(file);
  };

  /* ── Drag & drop ── */
  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    processFile(e.dataTransfer.files[0]);
  }, []);

  const onDragOver = (e) => { e.preventDefault(); setDragging(true); };
  const onDragLeave = () => setDragging(false);

  /* ── Analyse ── */
  const handleAnalyse = async () => {
    if (!image) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const { data } = await api.post('/api/plant-scan', {
        imageBase64: image.base64,
        mimeType:    image.mimeType,
      });
      setResult(data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => { setImage(null); setResult(null); setError(''); };

  const healthStyle = result ? (HEALTH_STYLES[result.healthStatus] || HEALTH_STYLES.Healthy) : null;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-3xl mx-auto">

        {/* ── Header ── */}
        <div className="text-center mb-10 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-primary-600/10 border border-primary-600/30 rounded-full px-4 py-1.5 text-primary-400 text-sm font-medium mb-5">
            <Sparkles size={14}/> AI Plant Scanner
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Snap &amp; Learn{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
              About Any Plant
            </span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Upload or capture a plant photo — our Gemini Vision AI instantly identifies it and
            analyses health, water needs, soil, and care tips.
          </p>
        </div>

        {/* ── Upload area ── */}
        {!image && (
          <div
            ref={dropRef}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            className={`glass-card p-10 text-center transition-all duration-300 cursor-pointer animate-slide-up
              ${dragging ? 'border-primary-500/60 bg-primary-600/10 scale-[1.01]' : 'hover:border-primary-600/30 hover:bg-white/5'}`}
            onClick={() => fileRef.current.click()}
          >
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 transition-all
              ${dragging ? 'bg-primary-600/30' : 'bg-primary-600/10'}`}>
              <Camera className="text-primary-400" size={36}/>
            </div>
            <h2 className="text-white font-bold text-xl mb-2">
              {dragging ? 'Drop it here!' : 'Drop your plant photo here'}
            </h2>
            <p className="text-gray-400 text-sm mb-6">or click to browse from your device</p>
            <div className="flex gap-3 justify-center flex-wrap">
              <button
                id="upload-file-btn"
                onClick={(e) => { e.stopPropagation(); fileRef.current.click(); }}
                className="btn-primary flex items-center gap-2"
              >
                <Upload size={16}/> Upload Photo
              </button>
              <button
                id="capture-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  fileRef.current.setAttribute('capture', 'environment');
                  fileRef.current.click();
                }}
                className="btn-outline flex items-center gap-2"
              >
                <Camera size={16}/> Use Camera
              </button>
            </div>
            <p className="text-gray-600 text-xs mt-4">Supports JPG, PNG, WEBP</p>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => processFile(e.target.files[0])}
            />
          </div>
        )}

        {/* ── Preview + Analyse ── */}
        {image && !result && (
          <div className="glass-card overflow-hidden animate-slide-up">
            <div className="relative">
              <img
                src={image.dataUrl}
                alt="Plant preview"
                className="w-full max-h-80 object-cover"
              />
              <button
                onClick={reset}
                className="absolute top-3 right-3 w-9 h-9 bg-black/60 rounded-full flex items-center justify-center text-white hover:bg-black/80 transition-colors"
              >
                <X size={18}/>
              </button>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"/>
              <div className="absolute bottom-4 left-4 text-white text-sm font-medium">
                ✅ Photo ready for analysis
              </div>
            </div>
            <div className="p-6 text-center">
              {error && (
                <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
                  {error}
                </div>
              )}
              <button
                id="analyse-btn"
                onClick={handleAnalyse}
                disabled={loading}
                className="btn-primary text-base flex items-center gap-2 mx-auto"
              >
                {loading
                  ? <><RefreshCw size={18} className="animate-spin"/> Analysing with AI…</>
                  : <><Sparkles size={18}/> Analyse Plant</>}
              </button>
              {loading && (
                <p className="text-gray-500 text-xs mt-3 animate-pulse">
                  Gemini Vision is identifying your plant…
                </p>
              )}
            </div>
          </div>
        )}

        {/* ── Results ── */}
        {result && (
          <div className="space-y-4 animate-slide-up">

            {/* Plant identity + health banner */}
            <div className={`glass-card p-6 border ${healthStyle.bg}`}>
              <div className="flex flex-col sm:flex-row gap-5">
                {/* Image thumbnail */}
                <img src={image.dataUrl} alt="plant" className="w-full sm:w-36 h-36 object-cover rounded-xl shrink-0"/>

                {/* Identity */}
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <div>
                      <h2 className="text-2xl font-extrabold text-white">{result.plantName}</h2>
                      <p className="text-gray-400 text-sm italic">{result.scientificName}</p>
                    </div>
                    <span className="text-xs bg-white/10 text-gray-300 px-3 py-1 rounded-full shrink-0">
                      {result.confidence} confidence
                    </span>
                  </div>

                  {/* Health status */}
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold border mt-2 mb-4 ${healthStyle.bg} ${healthStyle.text}`}>
                    {healthStyle.icon} {result.healthStatus}
                  </div>

                  {/* Health score bar */}
                  <div>
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>Health Score</span>
                      <span className={healthStyle.text}>{result.healthScore}/100</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${healthStyle.bar}`}
                        style={{ width: `${result.healthScore}%` }}
                      />
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm mt-3 leading-relaxed">{result.healthDetails}</p>
                </div>
              </div>

              {/* Issues */}
              {result.issues?.length > 0 && (
                <div className="mt-4 pt-4 border-t border-white/10">
                  <p className="text-orange-400 text-xs font-semibold uppercase tracking-widest mb-2 flex items-center gap-1">
                    <AlertTriangle size={13}/> Issues Detected
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {result.issues.map((issue, i) => (
                      <span key={i} className="text-xs bg-orange-500/10 border border-orange-500/30 text-orange-300 px-3 py-1 rounded-full">
                        {issue}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Care cards grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {/* Water */}
              <InfoCard icon={<Droplets size={13}/>} label="Water Needs" accent="text-blue-400">
                <p className="text-white font-semibold text-sm mb-1">{result.waterNeeds?.frequency}</p>
                <p className="text-gray-400 text-sm mb-2">{result.waterNeeds?.amount}</p>
                <p className="text-blue-300 text-xs bg-blue-500/10 border border-blue-500/20 rounded-lg px-3 py-1.5">
                  💧 {result.waterNeeds?.tip}
                </p>
              </InfoCard>

              {/* Soil */}
              <InfoCard icon={<FlaskConical size={13}/>} label="Soil Requirements" accent="text-amber-400">
                <p className="text-white font-semibold text-sm mb-1">{result.soilNeeds?.type}</p>
                <div className="flex gap-2 flex-wrap mt-2">
                  <span className="text-xs bg-amber-500/10 border border-amber-500/20 text-amber-300 px-2.5 py-1 rounded-full">pH {result.soilNeeds?.pH}</span>
                  <span className="text-xs bg-white/5 border border-white/10 text-gray-300 px-2.5 py-1 rounded-full">{result.soilNeeds?.nutrients}</span>
                </div>
              </InfoCard>

              {/* Light */}
              <InfoCard icon={<Sun size={13}/>} label="Light & Climate" accent="text-yellow-400">
                <p className="text-white text-sm font-medium mb-2">{result.lightNeeds}</p>
                <div className="flex gap-2 flex-wrap">
                  <span className="flex items-center gap-1 text-xs text-gray-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
                    <Thermometer size={11}/> {result.temperature}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-gray-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
                    <Droplets size={11}/> {result.humidity}
                  </span>
                </div>
              </InfoCard>

              {/* Fun fact */}
              <InfoCard icon={<Sparkles size={13}/>} label="Fun Fact" accent="text-violet-400">
                <p className="text-gray-300 text-sm leading-relaxed">{result.funFact}</p>
              </InfoCard>
            </div>

            {/* Care tips */}
            <InfoCard icon={<Leaf size={13}/>} label="Care Tips" accent="text-primary-400">
              <ul className="space-y-2">
                {result.careTips?.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-gray-300">
                    <span className="text-primary-400 font-bold shrink-0">{i + 1}.</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </InfoCard>

            {/* Scan another */}
            <button
              onClick={reset}
              className="btn-outline w-full flex items-center justify-center gap-2"
            >
              <Camera size={16}/> Scan Another Plant
            </button>
          </div>
        )}

        {/* Error state (no result yet) */}
        {error && !result && image && (
          <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm text-center">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}
