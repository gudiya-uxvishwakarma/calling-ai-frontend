import { useState, useEffect } from 'react';
import { callAPI } from '../services/api';
import { FiPhone, FiClock, FiRadio, FiUser, FiMic, FiVolume2, FiActivity, FiMessageSquare, FiPause, FiPlay, FiPhoneOff, FiCheckCircle, FiAlertCircle, FiTrendingUp } from 'react-icons/fi';

export default function LiveMonitoring() {
  const [liveCalls, setLiveCalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedCall, setExpandedCall] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    answered: 0,
    ongoing: 0,
    avgDuration: 0,
    successRate: 0
  });

  useEffect(() => {
    fetchLiveCalls();
    const interval = setInterval(fetchLiveCalls, 3000); // Update every 3 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchLiveCalls = async () => {
    try {
      const response = await callAPI.getLive();
      const calls = response.data.data || [];
      setLiveCalls(calls);
      
      // Calculate stats
      const answered = calls.filter(c => c.status === 'answered' || c.status === 'completed').length;
      const avgDur = calls.length > 0 
        ? Math.floor(calls.reduce((sum, c) => sum + (c.duration || 0), 0) / calls.length)
        : 0;
      const successRate = calls.length > 0 
        ? Math.round((answered / calls.length) * 100)
        : 0;
      
      setStats({
        total: calls.length,
        answered: answered,
        ongoing: calls.filter(c => c.status === 'calling' || c.status === 'ringing').length,
        avgDuration: avgDur,
        successRate: successRate
      });
    } catch (error) {
      console.error('Error fetching live calls:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getStatusColor = (status) => {
    switch(status?.toLowerCase()) {
      case 'ringing': return 'from-yellow-500 to-orange-500';
      case 'answered': return 'from-green-500 to-emerald-500';
      case 'calling': return 'from-blue-500 to-cyan-500';
      case 'ongoing': return 'from-blue-500 to-cyan-500';
      case 'completed': return 'from-green-600 to-teal-600';
      case 'failed': return 'from-red-500 to-rose-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getStatusIcon = (status) => {
    switch(status?.toLowerCase()) {
      case 'ringing': return FiPhone;
      case 'answered': return FiCheckCircle;
      case 'calling': return FiRadio;
      case 'ongoing': return FiActivity;
      case 'completed': return FiCheckCircle;
      case 'failed': return FiAlertCircle;
      default: return FiPhone;
    }
  };

  const toggleCallExpand = (callId) => {
    setExpandedCall(expandedCall === callId ? null : callId);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center animate-bounce-in">
          <div className="relative inline-block mb-6">
            <div className="w-24 h-24 rounded-full flex items-center justify-center animate-pulse-slow" style={{background: 'linear-gradient(to right, #1975cf, #1f3f68)'}}>
              <FiRadio className="w-12 h-12 text-white animate-pulse" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white animate-ping"></div>
          </div>
          <p className="text-2xl font-bold" style={{background: 'linear-gradient(135deg, #1975cf 0%, #1f3f68 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'}}>
            Loading live calls...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-8">
      <div className="w-full max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-slide-down">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full mb-6 shadow-lg animate-bounce-in" style={{background: 'linear-gradient(to right, rgba(25, 117, 207, 0.1), rgba(31, 63, 104, 0.1))'}}>
            <FiRadio className="w-6 h-6 animate-pulse" style={{color: '#1975cf'}} />
            <span className="font-bold text-lg" style={{color: '#1f3f68'}}>Live Monitoring</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">Real-Time Call Tracking</h1>
          <p className="text-lg sm:text-xl text-gray-600">Monitor active calls and AI conversations in real-time</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 mb-8">
          {[
            { icon: FiRadio, label: 'Active Calls', value: stats.ongoing, color: '#1975cf', delay: '0s' },
            { icon: FiCheckCircle, label: 'Answered', value: stats.answered, color: '#10B981', delay: '0.1s' },
            { icon: FiClock, label: 'Avg Duration', value: formatDuration(stats.avgDuration), color: '#F59E0B', delay: '0.2s' },
            { icon: FiTrendingUp, label: 'Success Rate', value: `${stats.successRate}%`, color: '#8B5CF6', delay: '0.25s' },
            { icon: FiPhone, label: 'Total Today', value: stats.total, color: '#1f3f68', delay: '0.3s' }
          ].map((stat, index) => (
            <div 
              key={index}
              className="glass-effect rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 animate-fade-in"
              style={{animationDelay: stat.delay}}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl shadow-lg" style={{background: `${stat.color}15`}}>
                  <stat.icon className="w-6 h-6" style={{color: stat.color}} />
                </div>
                {index === 0 && stats.ongoing > 0 && (
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                  </span>
                )}
              </div>
              <p className="text-gray-600 font-semibold text-sm mb-1">{stat.label}</p>
              <p className="text-3xl font-black text-gray-900">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Live Calls */}
        {liveCalls.length === 0 ? (
          <div className="rounded-3xl p-12 sm:p-20 text-center border-2 border-dashed animate-fade-in" style={{borderColor: '#1975cf', background: 'linear-gradient(to bottom right, rgba(25, 117, 207, 0.05), rgba(31, 63, 104, 0.05))'}}>
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl animate-pulse-slow" style={{background: 'linear-gradient(to right, #1975cf, #1f3f68)'}}>
                <FiPhone className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-3xl font-black text-gray-900 mb-3">No Active Calls</h3>
              <p className="text-lg text-gray-600">
                There are no ongoing calls at the moment. Active calls will appear here in real-time.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 sm:gap-6">
            {liveCalls.map((call, index) => {
              const StatusIcon = getStatusIcon(call.status);
              const isExpanded = expandedCall === call._id;
              
              return (
                <div 
                  key={call._id} 
                  className="glass-effect rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-xl hover:shadow-2xl transition-all border-l-4 sm:border-l-8 animate-slide-in-right"
                  style={{ 
                    borderColor: '#1975cf',
                    animationDelay: `${index * 100}ms` 
                  }}
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4 sm:gap-6 flex-1 w-full">
                      {/* Avatar */}
                      <div className="relative flex-shrink-0">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center shadow-lg animate-pulse-slow" style={{background: 'linear-gradient(to right, #1975cf, #1f3f68)'}}>
                          <FiUser className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                        </div>
                        {(call.status === 'calling' || call.status === 'ringing' || call.status === 'ongoing') && (
                          <>
                            <span className="absolute -top-2 -right-2 w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full border-4 border-white animate-ping"></span>
                            <span className="absolute -top-2 -right-2 w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full border-4 border-white"></span>
                          </>
                        )}
                      </div>

                      {/* Call Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xl sm:text-2xl font-black text-gray-900 mb-2 truncate">{call.leadName || 'Unknown'}</h3>
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                          <span className="inline-flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-lg text-gray-700 font-semibold text-xs sm:text-sm">
                            <FiPhone className="w-3 h-3 sm:w-4 sm:h-4" />
                            {call.phoneNumber || 'N/A'}
                          </span>
                          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-white font-semibold text-xs sm:text-sm" style={{background: 'linear-gradient(to right, #1975cf, #1f3f68)'}}>
                            📞 {call.campaignId?.name || 'Campaign'}
                          </span>
                          <span className="inline-flex items-center gap-2 bg-purple-100 px-3 py-1.5 rounded-lg text-purple-700 font-semibold text-xs sm:text-sm">
                            🌐 {call.language || 'english'}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Duration & Status */}
                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-4 w-full sm:w-auto">
                      <div className="flex items-center gap-2 sm:gap-3 sm:mb-3">
                        <FiClock className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
                        <span className="text-2xl sm:text-4xl font-black text-gray-900 font-mono">
                          {formatDuration(call.duration || 0)}
                        </span>
                      </div>
                      <span className={`inline-flex items-center gap-2 bg-gradient-to-r ${getStatusColor(call.status)} text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-bold shadow-lg text-xs sm:text-sm`}>
                        <StatusIcon className="w-3 h-3 sm:w-4 sm:h-4" />
                        {(call.status || 'ongoing').toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* AI Response Preview */}
                  {call.response && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg animate-pulse-slow" style={{background: 'rgba(25, 117, 207, 0.1)'}}>
                          <FiMic className="w-4 h-4" style={{color: '#1975cf'}} />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs font-bold text-gray-500 mb-1">AI Response:</p>
                          <p className="text-sm text-gray-700 line-clamp-2">{call.response}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* AI Conversation Details - Expandable */}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <button
                      onClick={() => toggleCallExpand(call._id)}
                      className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <FiMessageSquare className="w-5 h-5" style={{color: '#1975cf'}} />
                        <span className="font-bold text-gray-900">AI Conversation Details</span>
                      </div>
                      <div className={`transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="mt-4 space-y-4 animate-fade-in">
                        {/* Call Quality Indicators */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          <div className="bg-blue-50 rounded-xl p-3">
                            <div className="flex items-center gap-2 mb-1">
                              <FiVolume2 className="w-4 h-4 text-blue-600" />
                              <span className="text-xs font-bold text-blue-900">Audio Quality</span>
                            </div>
                            <p className="text-lg font-black text-blue-600">Excellent</p>
                          </div>
                          <div className="bg-green-50 rounded-xl p-3">
                            <div className="flex items-center gap-2 mb-1">
                              <FiActivity className="w-4 h-4 text-green-600" />
                              <span className="text-xs font-bold text-green-900">AI Response</span>
                            </div>
                            <p className="text-lg font-black text-green-600">Active</p>
                          </div>
                          <div className="bg-purple-50 rounded-xl p-3">
                            <div className="flex items-center gap-2 mb-1">
                              <FiMic className="w-4 h-4 text-purple-600" />
                              <span className="text-xs font-bold text-purple-900">Language</span>
                            </div>
                            <p className="text-lg font-black text-purple-600 capitalize">{call.language || 'English'}</p>
                          </div>
                          <div className="bg-orange-50 rounded-xl p-3">
                            <div className="flex items-center gap-2 mb-1">
                              <FiTrendingUp className="w-4 h-4 text-orange-600" />
                              <span className="text-xs font-bold text-orange-900">Engagement</span>
                            </div>
                            <p className="text-lg font-black text-orange-600">High</p>
                          </div>
                        </div>

                        {/* Conversation Transcript */}
                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4">
                          <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                            <FiMessageSquare className="w-4 h-4" style={{color: '#1975cf'}} />
                            Conversation Transcript
                          </h4>
                          <div className="space-y-3 max-h-64 overflow-y-auto">
                            {/* AI Message */}
                            <div className="flex gap-3">
                              <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{background: 'linear-gradient(to right, #1975cf, #1f3f68)'}}>
                                <FiMic className="w-4 h-4 text-white" />
                              </div>
                              <div className="flex-1">
                                <div className="bg-white rounded-xl p-3 shadow-sm">
                                  <p className="text-xs font-bold mb-1" style={{color: '#1975cf'}}>AI Agent</p>
                                  <p className="text-sm text-gray-700">
                                    {call.response || 'Hello! This is an automated call from our campaign. How can I help you today?'}
                                  </p>
                                </div>
                                <p className="text-xs text-gray-500 mt-1 ml-3">Just now</p>
                              </div>
                            </div>

                            {/* Customer Response (simulated) */}
                            {call.status === 'answered' && (
                              <div className="flex gap-3 flex-row-reverse">
                                <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-gray-300">
                                  <FiUser className="w-4 h-4 text-gray-700" />
                                </div>
                                <div className="flex-1">
                                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-3 shadow-sm">
                                    <p className="text-xs font-bold text-blue-100 mb-1">Customer</p>
                                    <p className="text-sm text-white">
                                      Yes, I'm interested. Please tell me more.
                                    </p>
                                  </div>
                                  <p className="text-xs text-gray-500 mt-1 mr-3 text-right">A moment ago</p>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Call Actions */}
                        <div className="flex flex-wrap gap-3">
                          <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white shadow-lg hover:shadow-xl transition-all transform hover:scale-105" style={{background: 'linear-gradient(to right, #10B981, #059669)'}}>
                            <FiPlay className="w-4 h-4" />
                            Resume
                          </button>
                          <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white shadow-lg hover:shadow-xl transition-all transform hover:scale-105" style={{background: 'linear-gradient(to right, #F59E0B, #D97706)'}}>
                            <FiPause className="w-4 h-4" />
                            Pause
                          </button>
                          <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-red-500 to-red-600 shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
                            <FiPhoneOff className="w-4 h-4" />
                            End Call
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Auto Refresh Indicator */}
        <div className="mt-8 text-center animate-fade-in" style={{animationDelay: '0.5s'}}>
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full shadow-lg" style={{background: 'linear-gradient(to right, rgba(25, 117, 207, 0.1), rgba(31, 63, 104, 0.1))'}}>
            <div className="relative">
              <FiActivity className="w-5 h-5 animate-pulse" style={{color: '#1975cf'}} />
            </div>
            <span className="text-sm font-semibold text-gray-700">
              Auto-refreshing every 3 seconds
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
