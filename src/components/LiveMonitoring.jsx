import { useState, useEffect } from 'react';
import { callAPI } from '../services/api';
import { Phone, Clock, Radio, Wifi } from 'lucide-react';

export default function LiveMonitoring() {
  const [liveCalls, setLiveCalls] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLiveCalls();
    const interval = setInterval(fetchLiveCalls, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchLiveCalls = async () => {
    try {
      const response = await callAPI.getLive();
      setLiveCalls(response.data.data);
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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Radio className="w-16 h-16 text-purple-600 animate-pulse mx-auto mb-4" />
          <p className="text-xl text-gray-600 font-semibold">Loading live calls...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-12 px-8">
      <div className="w-full max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-5xl font-black text-gray-900 mb-3">Live Monitoring</h1>
            <p className="text-xl text-gray-600">Real-time call tracking and monitoring</p>
          </div>
          <div className="flex items-center gap-3 bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-2xl shadow-xl">
            <div className="relative">
              <Wifi className="w-8 h-8" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full animate-ping"></span>
            </div>
            <div>
              <p className="text-sm font-semibold opacity-90">Active Calls</p>
              <p className="text-3xl font-black">{liveCalls.length}</p>
            </div>
          </div>
        </div>

        {liveCalls.length === 0 ? (
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-3xl p-20 text-center border-2 border-dashed border-purple-200">
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-12 h-12 text-purple-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-3">No Active Calls</h3>
              <p className="text-lg text-gray-600">
                There are no ongoing calls at the moment. Active calls will appear here in real-time.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid gap-6">
            {liveCalls.map((call, index) => (
              <div 
                key={call._id} 
                className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all border-l-8 border-green-500 animate-in slide-in-from-left"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6 flex-1">
                    {/* Avatar */}
                    <div className="relative">
                      <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                        <Phone className="w-10 h-10 text-white" />
                      </div>
                      <span className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-white animate-pulse"></span>
                    </div>

                    {/* Call Info */}
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{call.name}</h3>
                      <div className="flex items-center gap-4">
                        <span className="inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-xl text-gray-700 font-semibold">
                          <Phone className="w-4 h-4" />
                          {call.phone}
                        </span>
                        <span className="inline-flex items-center gap-2 bg-purple-100 px-4 py-2 rounded-xl text-purple-700 font-semibold">
                          📞 {call.campaignId?.name || 'N/A'}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Duration & Status */}
                  <div className="text-right">
                    <div className="flex items-center gap-3 justify-end mb-3">
                      <Clock className="w-6 h-6 text-gray-400" />
                      <span className="text-4xl font-black text-gray-900 font-mono">
                        {formatDuration(call.duration)}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg">
                      <span className="w-3 h-3 bg-white rounded-full animate-pulse"></span>
                      {call.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
