import { useState, useEffect } from 'react';
import { callAPI } from '../services/api';
import { Phone, Clock, CheckCircle, XCircle, PhoneCall, Filter, Search } from 'lucide-react';

export default function CallLogs() {
  const [calls, setCalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCalls();
  }, [filter]);

  const fetchCalls = async () => {
    try {
      const params = filter !== 'all' ? { status: filter } : {};
      const response = await callAPI.getAll(params);
      setCalls(response.data.data);
    } catch (error) {
      console.error('Error fetching calls:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      case 'failed':
        return <XCircle className="w-6 h-6 text-red-500" />;
      case 'calling':
        return <Phone className="w-6 h-6 text-blue-500 animate-pulse" />;
      default:
        return <PhoneCall className="w-6 h-6 text-gray-500" />;
    }
  };

  const getResultBadge = (result) => {
    const styles = {
      interested: 'bg-gradient-to-r from-green-500 to-green-600 text-white',
      'not-interested': 'bg-gradient-to-r from-red-500 to-red-600 text-white',
      callback: 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white',
      'no-response': 'bg-gradient-to-r from-gray-400 to-gray-500 text-white'
    };
    return styles[result] || 'bg-gray-100 text-gray-700';
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const filteredCalls = calls.filter(call =>
    call.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    call.phone.includes(searchTerm)
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Phone className="w-16 h-16 text-purple-600 animate-bounce mx-auto mb-4" />
          <p className="text-xl text-gray-600 font-semibold">Loading call logs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-12 px-8">
      <div className="w-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-5xl font-black text-gray-900 mb-3">Call Logs</h1>
            <p className="text-xl text-gray-600">Complete history of all calls</p>
          </div>
          
          {/* Filters */}
          <div className="flex gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-6 py-3 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all font-medium w-80"
              />
            </div>

            {/* Filter Dropdown */}
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="pl-12 pr-6 py-3 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all font-semibold appearance-none bg-white cursor-pointer"
              >
                <option value="all">All Calls</option>
                <option value="completed">Completed</option>
                <option value="calling">Ongoing</option>
                <option value="failed">Failed</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
                <tr>
                  <th className="px-8 py-5 text-left text-sm font-bold uppercase tracking-wider">Name</th>
                  <th className="px-8 py-5 text-left text-sm font-bold uppercase tracking-wider">Phone</th>
                  <th className="px-8 py-5 text-left text-sm font-bold uppercase tracking-wider">Status</th>
                  <th className="px-8 py-5 text-left text-sm font-bold uppercase tracking-wider">Duration</th>
                  <th className="px-8 py-5 text-left text-sm font-bold uppercase tracking-wider">Result</th>
                  <th className="px-8 py-5 text-left text-sm font-bold uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredCalls.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-8 py-12 text-center">
                      <Phone className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 text-lg font-semibold">No calls found</p>
                    </td>
                  </tr>
                ) : (
                  filteredCalls.map((call, index) => (
                    <tr 
                      key={call._id} 
                      className="hover:bg-purple-50 transition-colors animate-in fade-in"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <td className="px-8 py-5 font-bold text-gray-900 text-lg">{call.name}</td>
                      <td className="px-8 py-5 text-gray-600 font-mono font-semibold">{call.phone}</td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          {getStatusIcon(call.status)}
                          <span className="capitalize font-semibold text-gray-700">{call.status}</span>
                        </div>
                      </td>
                      <td className="px-8 py-5 font-mono font-bold text-gray-900 text-lg">
                        {formatDuration(call.duration)}
                      </td>
                      <td className="px-8 py-5">
                        <span className={`px-4 py-2 rounded-xl text-sm font-bold shadow-lg ${getResultBadge(call.result)}`}>
                          {call.result.replace('-', ' ').toUpperCase()}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-gray-600 font-medium">
                        {new Date(call.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stats Footer */}
        {filteredCalls.length > 0 && (
          <div className="mt-8 grid grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border-2 border-blue-200">
              <p className="text-blue-600 font-semibold mb-1">Total Calls</p>
              <p className="text-4xl font-black text-blue-700">{filteredCalls.length}</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border-2 border-green-200">
              <p className="text-green-600 font-semibold mb-1">Completed</p>
              <p className="text-4xl font-black text-green-700">
                {filteredCalls.filter(c => c.status === 'completed').length}
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border-2 border-purple-200">
              <p className="text-purple-600 font-semibold mb-1">Interested</p>
              <p className="text-4xl font-black text-purple-700">
                {filteredCalls.filter(c => c.result === 'interested').length}
              </p>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 border-2 border-red-200">
              <p className="text-red-600 font-semibold mb-1">Failed</p>
              <p className="text-4xl font-black text-red-700">
                {filteredCalls.filter(c => c.status === 'failed').length}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
