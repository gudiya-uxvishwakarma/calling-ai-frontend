import { useState, useEffect } from 'react';
import { settingsAPI } from '../services/api';
import { Settings as SettingsIcon, Save, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Settings() {
  const [settings, setSettings] = useState({
    defaultLanguage: 'english',
    retryCount: 3,
    callTimingStart: '09:00',
    callTimingEnd: '18:00',
    voiceSpeed: 1.0
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await settingsAPI.get();
      setSettings(response.data.data);
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      await settingsAPI.update(settings);
      setMessage('Settings saved successfully!');
      setMessageType('success');
      setTimeout(() => setMessage(''), 5000);
    } catch (error) {
      setMessage('Error: ' + (error.response?.data?.error || error.message));
      setMessageType('error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <SettingsIcon className="w-16 h-16 text-purple-600 animate-spin mx-auto mb-4" />
          <p className="text-xl text-gray-600 font-semibold">Loading settings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 px-4 sm:px-6 py-2 sm:py-3 rounded-full mb-4 sm:mb-6 shadow-lg text-sm sm:text-base">
            <SettingsIcon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
            <span className="font-semibold">System Configuration</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-3 sm:mb-4">AI Settings</h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600">Configure your AI calling system preferences</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-10 space-y-6 sm:space-y-8">
          {/* Default Language */}
          <div className="group">
            <label className="block text-lg font-bold text-gray-900 mb-3">
              Default Language
            </label>
            <select
              value={settings.defaultLanguage}
              onChange={(e) => setSettings({ ...settings, defaultLanguage: e.target.value })}
              className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-lg font-medium appearance-none bg-white cursor-pointer"
            >
              <option value="english">🇬🇧 English</option>
              <option value="hindi">🇮🇳 Hindi (हिंदी)</option>
              <option value="tamil">🇮🇳 Tamil (தமிழ்)</option>
              <option value="kannada">🇮🇳 Kannada (ಕನ್ನಡ)</option>
            </select>
          </div>

          {/* Retry Count */}
          <div className="group">
            <label className="block text-lg font-bold text-gray-900 mb-3">
              Retry Count
              <span className="text-sm font-normal text-gray-500 ml-2">
                (Maximum attempts for no response)
              </span>
            </label>
            <div className="relative">
              <input
                type="number"
                min="0"
                max="10"
                value={settings.retryCount}
                onChange={(e) => setSettings({ ...settings, retryCount: parseInt(e.target.value) })}
                className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-lg font-bold"
              />
              <div className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 font-semibold">
                attempts
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              {[1, 2, 3, 5, 10].map(num => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setSettings({ ...settings, retryCount: num })}
                  className={`px-4 py-2 rounded-xl font-bold transition-all ${
                    settings.retryCount === num
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          {/* Call Timing */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-lg font-bold text-gray-900 mb-3">
                Call Start Time
              </label>
              <input
                type="time"
                value={settings.callTimingStart}
                onChange={(e) => setSettings({ ...settings, callTimingStart: e.target.value })}
                className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-lg font-bold"
              />
            </div>
            <div>
              <label className="block text-lg font-bold text-gray-900 mb-3">
                Call End Time
              </label>
              <input
                type="time"
                value={settings.callTimingEnd}
                onChange={(e) => setSettings({ ...settings, callTimingEnd: e.target.value })}
                className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-lg font-bold"
              />
            </div>
          </div>

          {/* Voice Speed */}
          <div className="group">
            <label className="block text-lg font-bold text-gray-900 mb-4">
              Voice Speed: <span className="text-purple-600">{settings.voiceSpeed}x</span>
            </label>
            <input
              type="range"
              min="0.5"
              max="2.0"
              step="0.1"
              value={settings.voiceSpeed}
              onChange={(e) => setSettings({ ...settings, voiceSpeed: parseFloat(e.target.value) })}
              className="w-full h-3 bg-gradient-to-r from-purple-200 to-blue-200 rounded-full appearance-none cursor-pointer accent-purple-600"
              style={{
                background: `linear-gradient(to right, rgb(147 51 234) 0%, rgb(147 51 234) ${((settings.voiceSpeed - 0.5) / 1.5) * 100}%, rgb(226 232 240) ${((settings.voiceSpeed - 0.5) / 1.5) * 100}%, rgb(226 232 240) 100%)`
              }}
            />
            <div className="flex justify-between text-sm text-gray-500 mt-3 font-semibold">
              <span>0.5x (Slow)</span>
              <span>1.0x (Normal)</span>
              <span>2.0x (Fast)</span>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={saving}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-5 rounded-2xl hover:shadow-2xl hover:shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-bold text-xl flex items-center justify-center gap-3 group"
          >
            {saving ? (
              <>
                <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                Saving Settings...
              </>
            ) : (
              <>
                <Save className="w-6 h-6 group-hover:scale-110 transition-transform" />
                Save Settings
              </>
            )}
          </button>

          {/* Message */}
          {message && (
            <div className={`p-6 rounded-2xl flex items-center gap-4 animate-in slide-in-from-top ${
              messageType === 'success' 
                ? 'bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-500' 
                : 'bg-gradient-to-r from-red-50 to-red-100 border-2 border-red-500'
            }`}>
              {messageType === 'success' ? (
                <CheckCircle2 className="w-8 h-8 text-green-600 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-8 h-8 text-red-600 flex-shrink-0" />
              )}
              <p className={`font-semibold text-lg ${
                messageType === 'success' ? 'text-green-800' : 'text-red-800'
              }`}>
                {message}
              </p>
            </div>
          )}
        </form>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border-2 border-purple-200">
            <p className="text-purple-600 font-bold mb-2">🌍 Languages</p>
            <p className="text-3xl font-black text-purple-700">4</p>
            <p className="text-sm text-purple-600 mt-1">Supported</p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border-2 border-blue-200">
            <p className="text-blue-600 font-bold mb-2">🔄 Max Retries</p>
            <p className="text-3xl font-black text-blue-700">{settings.retryCount}</p>
            <p className="text-sm text-blue-600 mt-1">Attempts</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border-2 border-green-200">
            <p className="text-green-600 font-bold mb-2">⏰ Working Hours</p>
            <p className="text-3xl font-black text-green-700">
              {settings.callTimingStart} - {settings.callTimingEnd}
            </p>
            <p className="text-sm text-green-600 mt-1">Daily</p>
          </div>
        </div>
      </div>
    </div>
  );
}
