import { Link } from 'react-router-dom';
import { Leaf, TrendingUp, Droplets, CloudRain, ChevronRight, BarChart3, Shield, Zap } from 'lucide-react';

const features = [
  { icon: <Leaf className="text-primary-400" size={24}/>,      title: 'Smart Crop Recommendation', desc: 'AI-powered suggestions based on soil composition and climate conditions.' },
  { icon: <TrendingUp className="text-primary-400" size={24}/>, title: 'Yield Prediction',           desc: 'Accurate yield forecasts using machine learning trained on real farm data.' },
  { icon: <Droplets className="text-primary-400" size={24}/>,   title: 'Soil Analysis',              desc: 'Input nitrogen, phosphorus, potassium, pH and moisture for precise results.' },
  { icon: <CloudRain className="text-primary-400" size={24}/>,  title: 'Weather Integration',        desc: 'Factor in rainfall, temperature and humidity for comprehensive predictions.' },
  { icon: <BarChart3 className="text-primary-400" size={24}/>,  title: 'History & Analytics',        desc: 'Track all your predictions over time with beautiful charts.' },
  { icon: <Shield className="text-primary-400" size={24}/>,     title: 'Fertilizer Guidance',        desc: 'Get recommended fertilizer types and amounts for each crop.' },
];

const stats = [
  { value: '95%',  label: 'Prediction Accuracy' },
  { value: '50+',  label: 'Supported Crops' },
  { value: '10K+', label: 'Farmers Using' },
  { value: '24/7', label: 'AI Availability' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
        {/* Background glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-600/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary-800/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-600/10 border border-primary-600/30 rounded-full px-4 py-1.5 text-primary-400 text-sm font-medium mb-8">
            <Zap size={14}/> AI-Powered Agriculture
          </div>

          <h1 className="text-5xl sm:text-7xl font-extrabold text-white leading-tight mb-6">
            Predict Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
              Crop Yield
            </span>
            {' '}with AI
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Enter your soil and weather data and get instant AI-powered predictions for crop yield, 
            optimal crops to grow, and fertilizer recommendations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup" className="btn-primary flex items-center justify-center gap-2 text-base !px-8 !py-4">
              Get Started Free <ChevronRight size={18}/>
            </Link>
            <Link to="/login" className="btn-outline flex items-center justify-center gap-2 text-base !px-8 !py-4">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-16 border-y border-white/5">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-4xl font-extrabold text-primary-400 mb-1">{value}</div>
              <div className="text-sm text-gray-500">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Everything You Need</h2>
            <p className="text-gray-400 text-lg">One platform to analyze, predict, and optimize your farm's potential.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon, title, desc }) => (
              <div key={title} className="glass-card p-6 hover:border-primary-600/30 transition-all duration-300 hover:-translate-y-1 group">
                <div className="w-12 h-12 bg-primary-600/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-600/20 transition-colors">
                  {icon}
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto glass-card p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 to-transparent pointer-events-none"/>
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Grow Smarter?</h2>
          <p className="text-gray-400 mb-8">Join thousands of farmers using AI to maximize their yield.</p>
          <Link to="/signup" className="btn-primary inline-flex items-center gap-2 text-base !px-10 !py-4">
            Start for Free <ChevronRight size={18}/>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 text-center text-gray-500 text-sm">
        © 2026 CropYield.AI — Built with ❤️ for farmers
      </footer>
    </div>
  );
}
