import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Leaf, LayoutDashboard, History, LogOut, Menu, X, BookOpen, ScanLine } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { isLoggedIn, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); };

  const navLinks = isLoggedIn
    ? [
        { to: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={16} /> },
        { to: '/predict',   label: 'Predict',   icon: <Leaf size={16} /> },
        { to: '/history',   label: 'History',   icon: <History size={16} /> },
      ]
    : [];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/10 rounded-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <Leaf size={18} className="text-white" />
            </div>
            <span className="font-bold text-white text-lg">CropYield<span className="text-primary-400">.AI</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {/* Always-visible nav links */}
            <Link
              to="/crops"
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                ${isActive('/crops') ? 'bg-primary-600/20 text-primary-400' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
              <BookOpen size={16}/> Crops
            </Link>
            <Link
              to="/scan"
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                ${isActive('/scan') ? 'bg-primary-600/20 text-primary-400' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
              <ScanLine size={16}/> Scan Plant
            </Link>
            {navLinks.map(({ to, label, icon }) => (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${isActive(to) ? 'bg-primary-600/20 text-primary-400' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
              >
                {icon}{label}
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                <div className="text-sm text-gray-400">
                  Hey, <span className="text-white font-medium">{user?.name?.split(' ')[0]}</span>
                </div>
                <button onClick={handleLogout}
                  className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-red-400 transition-colors px-3 py-2 rounded-lg hover:bg-red-500/10">
                  <LogOut size={16}/> Logout
                </button>
              </div>
            ) : (
              <>
                <Link to="/login"  className="text-sm text-gray-400 hover:text-white transition-colors px-4 py-2">Login</Link>
                <Link to="/signup" className="btn-primary text-sm !py-2 !px-4">Get Started</Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden text-gray-400 hover:text-white" onClick={() => setOpen(!open)}>
            {open ? <X size={24}/> : <Menu size={24}/>}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden pb-4 pt-2 border-t border-white/10 animate-fade-in">
            {/* Always-visible links */}
            <Link to="/crops" onClick={() => setOpen(false)}
              className={`flex items-center gap-2 px-4 py-3 hover:text-white ${ isActive('/crops') ? 'text-primary-400' : 'text-gray-400'}`}>
              <BookOpen size={16}/> Crops
            </Link>
            <Link to="/scan" onClick={() => setOpen(false)}
              className={`flex items-center gap-2 px-4 py-3 hover:text-white ${ isActive('/scan') ? 'text-primary-400' : 'text-gray-400'}`}>
              <ScanLine size={16}/> Scan Plant
            </Link>
            {navLinks.map(({ to, label, icon }) => (
              <Link key={to} to={to} onClick={() => setOpen(false)}
                className="flex items-center gap-2 px-4 py-3 text-gray-400 hover:text-white">
                {icon}{label}
              </Link>
            ))}
            {isLoggedIn
              ? <button onClick={() => { handleLogout(); setOpen(false); }}
                  className="flex items-center gap-2 px-4 py-3 text-red-400 w-full">
                  <LogOut size={16}/> Logout
                </button>
              : <div className="flex gap-3 px-4 pt-3">
                  <Link to="/login"  onClick={() => setOpen(false)} className="btn-outline flex-1 text-center !py-2">Login</Link>
                  <Link to="/signup" onClick={() => setOpen(false)} className="btn-primary flex-1 text-center !py-2">Sign Up</Link>
                </div>
            }
          </div>
        )}
      </div>
    </nav>
  );
}
