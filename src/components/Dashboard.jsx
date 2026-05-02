import { useState, useEffect } from 'react';
import { callAPI, campaignAPI } from '../services/api';
import { Phone, Users, CheckCircle, XCircle, TrendingUp, Activity, Target, Clock } from 'lucide-react';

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
            <TrendingUp className="w-4 h-4 text-green-600" />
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
          <Activity className="w-16 h-16 text-purple-600 animate-spin mx-auto mb-4" />
          <p className="text-xl text-gray-600 font-semibold">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const successRate = stats.totalCalls > 0 
    ? ((stats.interested / stats.totalCalls) * 100).toFixed(1) 
    : 0;

  return (
    <div className="min-h-screen pt-28 pb-12 px-8">
      <div className="w-full">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-black text-gray-900 mb-3">Dashboard</h1>
          <p className="text-xl text-gray-600">Monitor your AI calling campaigns in real-time</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <StatCard
            icon={Phone}
            label="Total Calls"
            value={stats.totalCalls}
            color="text-white"
            bgColor="bg-white/20"
            gradient="from-blue-500 to-blue-600"
            trend="+12%"
          />
          <StatCard
            icon={Users}
            label="Active Calls"
            value={stats.activeCalls}
            color="text-white"
            bgColor="bg-white/20"
            gradient="from-green-500 to-green-600"
          />
          <StatCard
            icon={CheckCircle}
            label="Interested"
            value={stats.interested}
            color="text-white"
            bgColor="bg-white/20"
            gradient="from-purple-500 to-purple-600"
            trend="+8%"
          />
          <StatCard
            icon={XCircle}
            label="Not Interested"
            value={stats.notInterested}
            color="text-white"
            bgColor="bg-white/20"
            gradient="from-red-500 to-red-600"
          />
        </div>

        {/* Additional Info Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Campaign Overview */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-10 shadow-xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-purple-100 rounded-xl">
                <Target className="w-7 h-7 text-purple-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Campaign Overview</h2>
            </div>
            
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-white rounded-2xl border border-purple-100">
                <p className="text-gray-600 font-semibold mb-2">Total Campaigns</p>
                <p className="text-5xl font-black text-purple-600">{stats.campaigns}</p>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-green-50 to-white rounded-2xl border border-green-100">
                <p className="text-gray-600 font-semibold mb-2">Success Rate</p>
                <p className="text-5xl font-black text-green-600">{successRate}%</p>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-white rounded-2xl border border-blue-100">
                <p className="text-gray-600 font-semibold mb-2">Avg. Duration</p>
                <p className="text-5xl font-black text-blue-600">2:30</p>
              </div>
            </div>

            {/* Performance Bars */}
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-3">
                  <span className="text-gray-700 font-bold text-lg">Interested</span>
                  <span className="text-gray-900 font-black text-lg">{stats.interested}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-green-600 h-4 rounded-full transition-all duration-500 shadow-lg"
                    style={{ width: `${stats.totalCalls > 0 ? (stats.interested / stats.totalCalls) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-3">
                  <span className="text-gray-700 font-bold text-lg">Not Interested</span>
                  <span className="text-gray-900 font-black text-lg">{stats.notInterested}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-red-500 to-red-600 h-4 rounded-full transition-all duration-500 shadow-lg"
                    style={{ width: `${stats.totalCalls > 0 ? (stats.notInterested / stats.totalCalls) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-3">
                  <span className="text-gray-700 font-bold text-lg">Callback Requested</span>
                  <span className="text-gray-900 font-black text-lg">
                    {stats.totalCalls - stats.interested - stats.notInterested}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-yellow-500 to-yellow-600 h-4 rounded-full transition-all duration-500 shadow-lg"
                    style={{ 
                      width: `${stats.totalCalls > 0 ? ((stats.totalCalls - stats.interested - stats.notInterested) / stats.totalCalls) * 100 : 0}%` 
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-3xl p-10 text-white shadow-xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-white/20 rounded-xl">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Quick Stats</h2>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <p className="text-purple-100 text-sm font-semibold mb-2">Today's Calls</p>
                <p className="text-5xl font-black">{stats.totalCalls}</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <p className="text-purple-100 text-sm font-semibold mb-2">Active Now</p>
                <p className="text-5xl font-black">{stats.activeCalls}</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <p className="text-purple-100 text-sm font-semibold mb-2">Conversion</p>
                <p className="text-5xl font-black">{successRate}%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

