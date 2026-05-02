import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Phone, BarChart3, FileText, Settings as SettingsIcon, Radio, Home as HomeIcon, FileSpreadsheet } from 'lucide-react';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import CampaignSetup from './components/CampaignSetup';
import LiveMonitoring from './components/LiveMonitoring';
import CallLogs from './components/CallLogs';
import Settings from './components/Settings';
import ExcelManager from './components/ExcelManager';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 animate-gradient">
        {/* Navigation */}
        <Navigation />

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/campaign" element={<CampaignSetup />} />
          <Route path="/live" element={<LiveMonitoring />} />
          <Route path="/logs" element={<CallLogs />} />
          <Route path="/excel" element={<ExcelManager />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

function Navigation() {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect shadow-xl border-b border-white/20">
      <div className="w-full px-8 py-4">
        <div className="flex items-center justify-between max-w-[1920px] mx-auto">
          <Link to="/" className="flex items-center gap-4 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="relative p-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                <Phone className="w-8 h-8 text-white" />
              </div>
            </div>
            <div>
              <span className="text-3xl font-black gradient-text">
                AI Calling System
              </span>
              <p className="text-xs text-gray-500 font-semibold">Intelligent Voice Automation</p>
            </div>
          </Link>
          
          <div className="flex gap-3">
            <NavLink to="/" icon={HomeIcon} label="Home" />
            <NavLink to="/dashboard" icon={BarChart3} label="Dashboard" />
            <NavLink to="/campaign" icon={Phone} label="Campaign" />
            <NavLink to="/live" icon={Radio} label="Live" />
            <NavLink to="/logs" icon={FileText} label="Logs" />
            <NavLink to="/excel" icon={FileSpreadsheet} label="Excel" />
            <NavLink to="/settings" icon={SettingsIcon} label="Settings" />
          </div>
        </div>
      </div>
    </nav>
  );
}

function NavLink({ to, icon: Icon, label }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link
      to={to}
      className={`relative flex items-center gap-3 px-6 py-3 rounded-2xl font-bold transition-all ${
        isActive
          ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-2xl shadow-purple-500/50 scale-105'
          : 'text-gray-700 hover:bg-white/60 hover:text-purple-600 hover:scale-105'
      }`}
    >
      {isActive && (
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur-xl opacity-50 animate-pulse"></div>
      )}
      <Icon className={`w-6 h-6 relative z-10 ${isActive ? 'animate-pulse' : ''}`} />
      <span className="relative z-10">{label}</span>
    </Link>
  );
}

export default App;
