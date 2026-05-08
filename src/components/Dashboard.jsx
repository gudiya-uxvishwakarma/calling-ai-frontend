import { useState, useEffect } from 'react';
import { callAPI, campaignAPI } from '../services/api';
import { FiPhone, FiUsers, FiCheckCircle, FiXCircle, FiTrendingUp, FiActivity, FiTarget, FiClock } from 'react-icons/fi';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalCalls: 0,
    activeCalls: 0,
    interested: 0,
    notInterested: 0,
    campaigns: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchStats = async () => {
    try {
      const [callsRes, campaignsRes, liveRes] = await Promise.all([
        callAPI.getAll(),
        campaignAPI.getAll(),
        callAPI.getLive()
      ]);

      const calls = callsRes.data.data;
      const interested = calls.filter(c => c.result === 'interested').length;
      const notInterested = calls.filter(c => c.result === 'not-interested').length;

      setStats({
        totalCalls: calls.length,
        activeCalls: liveRes.data.data.length,
        interested,
        notInterested,
        campaigns: campaignsRes.data.data.length
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ icon: Icon, label, value, color, bgColor, gradient, trend }) => (
    <div className={`bg-gradient-to-br ${gradient} rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2`}>
      <div className="flex items-start justify-between mb-6">
        <div className={`p-5 ${bgColor} rounded-2xl shadow-lg`}>
          <Icon className={`w-10 h-10 ${color}`} />
        </div>
        {trend && (
          <div className="flex items-center gap-2 bg-white/90 px-4 py-2 rounded-full shadow-md">
            <FiTrendingUp className="w-4 h-4 text-green-600" />
            <span className="text-sm font-bold text-green-600">{trend}</span>
          </div>
        )}
      </div>
      <div>
        <p className="text-white/80 text-sm font-semibold mb-2 uppercase tracking-wide">{label}</p>
        <p className="text-6xl font-black text-white">{value}</p>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <FiActivity className="w-16 h-16 text-[#1975cf] animate-spin mx-auto mb-4" />
          <p className="text-xl text-gray-600 font-semibold">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const successRate = stats.totalCalls > 0 
    ? ((stats.interested / stats.totalCalls) * 100).toFixed(1) 
    : 0;

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-2 sm:mb-3">Dashboard</h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600">Monitor your AI calling campaigns in real-time</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12">
          <StatCard
            icon={FiPhone}
            label="Total Calls"
            value={stats.totalCalls}
            color="text-white"
            bgColor="bg-white/20"
            gradient="from-[#1975cf] to-[#1f3f68]"
            trend="+12%"
          />
          <StatCard
            icon={FiUsers}
            label="Active Calls"
            value={stats.activeCalls}
            color="text-white"
            bgColor="bg-white/20"
            gradient="from-green-500 to-green-600"
          />
          <StatCard
            icon={FiCheckCircle}
            label="Interested"
            value={stats.interested}
            color="text-white"
            bgColor="bg-white/20"
            gradient="from-[#1975cf] to-blue-600"
            trend="+8%"
          />
          <StatCard
            icon={FiXCircle}
            label="Not Interested"
            value={stats.notInterested}
            color="text-white"
            bgColor="bg-white/20"
            gradient="from-red-500 to-red-600"
          />
        </div>

        {/* Additional Info Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
          {/* Campaign Overview */}
          <div className="lg:col-span-2 bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl">
            <div className="flex items-center gap-3 mb-6 sm:mb-8">
              <div className="p-2 sm:p-3 bg-blue-100 rounded-xl">
                <FiTarget className="w-5 h-5 sm:w-7 sm:h-7 text-[#1975cf]" />
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Campaign Overview</h2>
            </div>
            
            <div className="grid grid-cols-3 gap-3 sm:gap-6 mb-6 sm:mb-8">
              <div className="text-center p-3 sm:p-6 bg-gradient-to-br from-blue-50 to-white rounded-xl sm:rounded-2xl border border-blue-100">
                <p className="text-gray-600 font-semibold mb-1 sm:mb-2 text-xs sm:text-sm">Total Campaigns</p>
                <p className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#1975cf]">{stats.campaigns}</p>
              </div>
              <div className="text-center p-3 sm:p-6 bg-gradient-to-br from-green-50 to-white rounded-xl sm:rounded-2xl border border-green-100">
                <p className="text-gray-600 font-semibold mb-1 sm:mb-2 text-xs sm:text-sm">Success Rate</p>
                <p className="text-2xl sm:text-4xl lg:text-5xl font-black text-green-600">{successRate}%</p>
              </div>
              <div className="text-center p-3 sm:p-6 bg-gradient-to-br from-blue-50 to-white rounded-xl sm:rounded-2xl border border-blue-100">
                <p className="text-gray-600 font-semibold mb-1 sm:mb-2 text-xs sm:text-sm">Avg. Duration</p>
                <p className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#1f3f68]">2:30</p>
              </div>
            </div>

            {/* Performance Bars */}
            <div className="space-y-4 sm:space-y-6">
              <div>
                <div className="flex justify-between mb-2 sm:mb-3">
                  <span className="text-gray-700 font-bold text-sm sm:text-base lg:text-lg">Interested</span>
                  <span className="text-gray-900 font-black text-sm sm:text-base lg:text-lg">{stats.interested}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 sm:h-4 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-green-600 h-3 sm:h-4 rounded-full transition-all duration-500 shadow-lg"
                    style={{ width: `${stats.totalCalls > 0 ? (stats.interested / stats.totalCalls) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2 sm:mb-3">
                  <span className="text-gray-700 font-bold text-sm sm:text-base lg:text-lg">Not Interested</span>
                  <span className="text-gray-900 font-black text-sm sm:text-base lg:text-lg">{stats.notInterested}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 sm:h-4 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-red-500 to-red-600 h-3 sm:h-4 rounded-full transition-all duration-500 shadow-lg"
                    style={{ width: `${stats.totalCalls > 0 ? (stats.notInterested / stats.totalCalls) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2 sm:mb-3">
                  <span className="text-gray-700 font-bold text-sm sm:text-base lg:text-lg">Callback Requested</span>
                  <span className="text-gray-900 font-black text-sm sm:text-base lg:text-lg">
                    {stats.totalCalls - stats.interested - stats.notInterested}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 sm:h-4 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-yellow-500 to-yellow-600 h-3 sm:h-4 rounded-full transition-all duration-500 shadow-lg"
                    style={{ 
                      width: `${stats.totalCalls > 0 ? ((stats.totalCalls - stats.interested - stats.notInterested) / stats.totalCalls) * 100 : 0}%` 
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-gradient-to-br from-[#1975cf] to-[#1f3f68] rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 text-white shadow-xl">
            <div className="flex items-center gap-3 mb-6 sm:mb-8">
              <div className="p-2 sm:p-3 bg-white/20 rounded-xl">
                <FiClock className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">Quick Stats</h2>
            </div>
            
            <div className="space-y-4 sm:space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6">
                <p className="text-blue-100 text-xs sm:text-sm font-semibold mb-1 sm:mb-2">Today's Calls</p>
                <p className="text-3xl sm:text-4xl lg:text-5xl font-black">{stats.totalCalls}</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6">
                <p className="text-blue-100 text-xs sm:text-sm font-semibold mb-1 sm:mb-2">Active Now</p>
                <p className="text-3xl sm:text-4xl lg:text-5xl font-black">{stats.activeCalls}</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6">
                <p className="text-blue-100 text-xs sm:text-sm font-semibold mb-1 sm:mb-2">Conversion</p>
                <p className="text-3xl sm:text-4xl lg:text-5xl font-black">{successRate}%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

