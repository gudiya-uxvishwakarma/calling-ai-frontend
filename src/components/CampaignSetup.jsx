import { useState } from 'react';
import { campaignAPI } from '../services/api';
import { Sparkles, Save, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function CampaignSetup() {
  const [formData, setFormData] = useState({
    name: '',
    script: '',
    language: 'english',
    voice: 'maya',
    triggerType: 'manual'
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await campaignAPI.create(formData);
      setMessage('Campaign created successfully!');
      setMessageType('success');
      setFormData({
        name: '',
        script: '',
        language: 'english',
        voice: 'maya',
        triggerType: 'manual'
      });
      
      setTimeout(() => setMessage(''), 5000);
    } catch (error) {
      setMessage('Error: ' + (error.response?.data?.error || error.message));
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 px-6 py-3 rounded-full mb-6 shadow-lg">
            <Sparkles className="w-5 h-5" />
            <span className="font-semibold">Create New Campaign</span>
          </div>
          <h1 className="text-5xl font-black text-gray-900 mb-4">AI Campaign Setup</h1>
          <p className="text-xl text-gray-600">Configure your intelligent calling campaign</p>
        </div>
        
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-2xl p-10 space-y-8">
          {/* Campaign Name */}
          <div className="group">
            <label className="block text-lg font-bold text-gray-900 mb-3">
              Campaign Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-lg font-medium"
              placeholder="Enter campaign name"
              required
            />
          </div>

          {/* Call Script */}
          <div className="group">
            <label className="block text-lg font-bold text-gray-900 mb-3">
              Call Script
            </label>
            <textarea
              value={formData.script}
              onChange={(e) => setFormData({ ...formData, script: e.target.value })}
              className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-lg font-medium h-40 resize-none"
              placeholder="Hello {name}, we are calling from {company}..."
              required
            />
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 bg-purple-50 text-purple-700 px-3 py-1 rounded-lg text-sm font-semibold">
                <code>{'{name}'}</code>
              </span>
              <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-lg text-sm font-semibold">
                <code>{'{phone}'}</code>
              </span>
              <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 px-3 py-1 rounded-lg text-sm font-semibold">
                <code>{'{company}'}</code>
              </span>
            </div>
          </div>

          {/* Language & Voice Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Language */}
            <div>
              <label className="block text-lg font-bold text-gray-900 mb-3">
                Language
              </label>
              <select
                value={formData.language}
                onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-lg font-medium appearance-none bg-white cursor-pointer"
              >
                <option value="english">🇬🇧 English</option>
                <option value="hindi">🇮🇳 Hindi (हिंदी)</option>
                <option value="tamil">🇮🇳 Tamil (தமிழ்)</option>
                <option value="kannada">🇮🇳 Kannada (ಕನ್ನಡ)</option>
              </select>
            </div>

            {/* Voice */}
            <div>
              <label className="block text-lg font-bold text-gray-900 mb-3">
                AI Voice
              </label>
              <select
                value={formData.voice}
                onChange={(e) => setFormData({ ...formData, voice: e.target.value })}
                className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-lg font-medium appearance-none bg-white cursor-pointer"
              >
                <option value="maya">👩 Maya - Female (Natural, Multilingual)</option>
                <option value="ryan">👨 Ryan - Male (Professional)</option>
                <option value="sarah">👩 Sarah - Female (Friendly)</option>
                <option value="john">👨 John - Male (Authoritative)</option>
              </select>
              <p className="mt-2 text-sm text-gray-500">Powered by Bland.ai - Natural AI voices</p>
            </div>
          </div>

          {/* Trigger Type */}
          <div>
            <label className="block text-lg font-bold text-gray-900 mb-4">
              Trigger Type
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, triggerType: 'manual' })}
                className={`p-6 rounded-2xl border-2 transition-all ${
                  formData.triggerType === 'manual'
                    ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-purple-100 shadow-lg'
                    : 'border-gray-200 hover:border-purple-300 bg-white'
                }`}
              >
                <div className="text-center">
                  <div className={`text-4xl mb-2 ${formData.triggerType === 'manual' ? 'scale-110' : ''} transition-transform`}>
                    👆
                  </div>
                  <p className="font-bold text-lg text-gray-900">Manual</p>
                  <p className="text-sm text-gray-600 mt-1">Trigger calls manually</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setFormData({ ...formData, triggerType: 'auto' })}
                className={`p-6 rounded-2xl border-2 transition-all ${
                  formData.triggerType === 'auto'
                    ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-blue-100 shadow-lg'
                    : 'border-gray-200 hover:border-blue-300 bg-white'
                }`}
              >
                <div className="text-center">
                  <div className={`text-4xl mb-2 ${formData.triggerType === 'auto' ? 'scale-110' : ''} transition-transform`}>
                    ⚡
                  </div>
                  <p className="font-bold text-lg text-gray-900">Auto</p>
                  <p className="text-sm text-gray-600 mt-1">Automatic triggering</p>
                </div>
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-5 rounded-2xl hover:shadow-2xl hover:shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-bold text-xl flex items-center justify-center gap-3 group"
          >
            {loading ? (
              <>
                <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                Creating Campaign...
              </>
            ) : (
              <>
                <Save className="w-6 h-6 group-hover:scale-110 transition-transform" />
                Create Campaign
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
      </div>
    </div>
  );
}
