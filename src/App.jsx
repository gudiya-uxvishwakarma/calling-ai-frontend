import { BrowserRouter, Routes, Route, Link, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { FiPhone, FiBarChart2, FiFileText, FiSettings, FiRadio, FiHome, FiFile, FiLogOut, FiUser, FiGitBranch } from 'react-icons/fi';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import CampaignSetup from './components/CampaignSetup';
import LiveMonitoring from './components/LiveMonitoring';
import CallLogs from './components/CallLogs';
import Settings from './components/Settings';
import ExcelManager from './components/ExcelManager';
import WorkflowDiagram from './components/WorkflowDiagram';
import Login from './components/Login';
import Signup from './components/Signup';

// Protected Route Component
function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 animate-gradient">
        {/* Navigation */}
        <Navigation />

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/workflow" element={<WorkflowDiagram />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/campaign" element={<ProtectedRoute><CampaignSetup /></ProtectedRoute>} />
          <Route path="/live" element={<ProtectedRoute><LiveMonitoring /></ProtectedRoute>} />
          <Route path="/logs" element={<ProtectedRoute><CallLogs /></ProtectedRoute>} />
          <Route path="/excel" element={<ProtectedRoute><ExcelManager /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const token = localStorage.getItem('token');

  // Hide navigation on login/signup pages
  if (location.pathname === '/login' || location.pathname === '/signup') {
    return null;
  }

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect shadow-xl border-b border-white/20">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex items-center justify-between max-w-[1920px] mx-auto gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group flex-shrink-0">
            <div className="relative">
              <div className="absolute inset-0 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" style={{background: 'linear-gradient(to right, #1975cf, #1f3f68)'}}></div>
              <div className="relative p-1.5 bg-white rounded-xl shadow-lg group-hover:scale-110 transition-transform overflow-hidden">
                <img src="/logo.jpg" alt="Logo" className="w-10 h-10 sm:w-12 sm:h-12 object-cover rounded-lg" />
              </div>
            </div>
            <div>
              <span className="text-lg sm:text-xl lg:text-2xl font-black block" style={{background: 'linear-gradient(135deg, #1975cf 0%, #1f3f68 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'}}>
                AI Calling System
              </span>
              <p className="text-[10px] sm:text-xs text-gray-500 font-semibold hidden sm:block">Intelligent Voice Automation</p>
            </div>
          </Link>
          
          {/* Navigation Links */}
          <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto mobile-nav-scroll flex-1 justify-end">
            {token ? (
              <>
                <div className="flex items-center gap-1 sm:gap-2">
                  <NavLink to="/" icon={FiHome} label="Home" />
                  <NavLink to="/dashboard" icon={FiBarChart2} label="Dashboard" />
                  <NavLink to="/campaign" icon={FiPhone} label="Campaign" />
                  <NavLink to="/live" icon={FiRadio} label="Live" />
                  <NavLink to="/logs" icon={FiFileText} label="Logs" />
                  <NavLink to="/excel" icon={FiFile} label="Excel" />
                  <NavLink to="/settings" icon={FiSettings} label="Settings" />
                  <NavLink to="/workflow" icon={FiGitBranch} label="Workflow" />
                </div>
                
                {/* User Menu */}
                <div className="flex items-center gap-2 ml-3 pl-3 border-l-2 border-gray-200 flex-shrink-0">
                  <div className="hidden xl:flex items-center gap-2 px-3 py-2 rounded-xl" style={{background: 'linear-gradient(to right, rgba(25, 117, 207, 0.1), rgba(31, 63, 104, 0.1))'}}>
                    <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{background: 'linear-gradient(to right, #1975cf, #1f3f68)'}}>
                      <FiUser className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-gray-900 text-sm leading-tight">{user?.name || 'User'}</p>
                      <p className="text-xs text-gray-500 leading-tight">{user?.email}</p>
                    </div>
                  </div>
                  <div className="xl:hidden w-9 h-9 rounded-full flex items-center justify-center" style={{background: 'linear-gradient(to right, #1975cf, #1f3f68)'}}>
                    <FiUser className="w-5 h-5 text-white" />
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-red-500/50 transition-all text-sm"
                  >
                    <FiLogOut className="w-4 h-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <NavLink to="/" icon={FiHome} label="Home" />
                <NavLink to="/workflow" icon={FiGitBranch} label="Workflow" />
                <Link
                  to="/login"
                  className="px-4 sm:px-6 py-2 sm:py-2.5 text-gray-700 font-bold rounded-xl hover:bg-white/60 transition-all text-sm whitespace-nowrap"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 sm:px-6 py-2 sm:py-2.5 text-white font-bold rounded-xl hover:shadow-lg transition-all text-sm whitespace-nowrap"
                  style={{background: 'linear-gradient(to right, #1975cf, #1f3f68)', boxShadow: '0 4px 6px -1px rgba(25, 117, 207, 0.5)'}}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

function NavLink({ to, icon: Icon, label, isMobile }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link
      to={to}
      className={`relative flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold transition-all text-xs sm:text-sm whitespace-nowrap ${
        isActive
          ? 'text-white shadow-lg'
          : 'text-gray-700 hover:bg-white/60'
      }`}
      style={isActive ? {
        background: 'linear-gradient(to right, #1975cf, #1f3f68)',
        boxShadow: '0 4px 6px -1px rgba(25, 117, 207, 0.5)'
      } : {}}
    >
      {isActive && (
        <div className="absolute inset-0 rounded-lg sm:rounded-xl blur-lg opacity-50 animate-pulse" style={{background: 'linear-gradient(to right, #1975cf, #1f3f68)'}}></div>
      )}
      <Icon className={`w-3 h-3 sm:w-4 sm:h-4 relative z-10 ${isActive ? 'animate-pulse' : ''}`} />
      <span className="relative z-10 hidden md:inline">{label}</span>
    </Link>
  );
}

export default App;
