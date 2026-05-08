import { useState, useEffect } from 'react';
import { FileSpreadsheet, Download, Upload, FileDown, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import * as XLSX from 'xlsx';

const API_BASE = 'http://localhost:5000/api';

export default function ExcelManager() {
  const [campaigns, setCampaigns] = useState([]);
  const [selectedCampaign, setSelectedCampaign] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    try {
      const response = await fetch(`${API_BASE}/ai/campaign`);
      const data = await response.json();
      setCampaigns(data.data || []);
    } catch (error) {
      console.error('Error fetching campaigns:', error);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
          selectedFile.type === 'application/vnd.ms-excel') {
        setFile(selectedFile);
        setMessage('');
      } else {
        setMessage('Please select a valid Excel file (.xlsx or .xls)');
        setMessageType('error');
        setFile(null);
      }
    }
  };

  const handleImport = async () => {
    if (!file) {
      setMessage('Please select a file first');
      setMessageType('error');
      return;
    }

    if (!selectedCampaign) {
      setMessage('Please select a campaign');
      setMessageType('error');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('campaignId', selectedCampaign);

      const response = await fetch(`${API_BASE}/excel/import/leads`, {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);
        setMessageType('success');
        setFile(null);
        document.getElementById('fileInput').value = '';
      } else {
        setMessage(data.error || 'Import failed');
        setMessageType('error');
      }
    } catch (error) {
      setMessage('Error: ' + error.message);
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  };

  const handleExportCallLogs = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/excel/export/call-logs`);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `call-logs-${Date.now()}.xlsx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      setMessage('Call logs exported successfully!');
      setMessageType('success');
    } catch (error) {
      setMessage('Export failed: ' + error.message);
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  };

  const handleExportCampaigns = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/excel/export/campaigns`);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `campaigns-${Date.now()}.xlsx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      setMessage('Campaigns exported successfully!');
      setMessageType('success');
    } catch (error) {
      setMessage('Export failed: ' + error.message);
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadTemplate = async () => {
    try {
      const response = await fetch(`${API_BASE}/excel/template/leads`);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'leads-template.xlsx';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      setMessage('Template downloaded successfully!');
      setMessageType('success');
    } catch (error) {
      setMessage('Download failed: ' + error.message);
      setMessageType('error');
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 px-6 py-3 rounded-full mb-6 shadow-lg">
            <FileSpreadsheet className="w-6 h-6" />
            <span className="font-semibold">Excel Data Management</span>
          </div>
          <h1 className="text-5xl font-black text-gray-900 mb-4">Excel Manager</h1>
          <p className="text-xl text-gray-600">Import leads and export data using Excel files</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Import Section */}
          <div className="bg-white rounded-3xl shadow-2xl p-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-xl">
                <Upload className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-black text-gray-900">Import Leads</h2>
            </div>

            <div className="space-y-6">
              {/* Download Template */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border-2 border-purple-200">
                <p className="text-purple-900 font-bold mb-4 flex items-center gap-2">
                  <FileDown className="w-5 h-5" />
                  Step 1: Download Template
                </p>
                <button
                  onClick={handleDownloadTemplate}
                  className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 rounded-xl font-bold hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download Excel Template
                </button>
              </div>

              {/* Select Campaign */}
              <div>
                <label className="block text-lg font-bold text-gray-900 mb-3">
                  Step 2: Select Campaign
                </label>
                <select
                  value={selectedCampaign}
                  onChange={(e) => setSelectedCampaign(e.target.value)}
                  className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-lg font-medium"
                >
                  <option value="">Choose a campaign...</option>
                  {campaigns.map(campaign => (
                    <option key={campaign._id} value={campaign._id}>
                      {campaign.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Upload File */}
              <div>
                <label className="block text-lg font-bold text-gray-900 mb-3">
                  Step 3: Upload Excel File
                </label>
                <input
                  id="fileInput"
                  type="file"
                  accept=".xlsx,.xls"
                  onChange={handleFileChange}
                  className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-lg font-medium file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-gradient-to-r file:from-blue-600 file:to-blue-700 file:text-white file:font-bold file:cursor-pointer hover:file:shadow-lg"
                />
                {file && (
                  <p className="mt-3 text-green-600 font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5" />
                    Selected: {file.name}
                  </p>
                )}
              </div>

              {/* Import Button */}
              <button
                onClick={handleImport}
                disabled={loading || !file || !selectedCampaign}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-5 rounded-2xl font-bold text-xl hover:shadow-2xl hover:shadow-blue-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    Importing...
                  </>
                ) : (
                  <>
                    <Upload className="w-6 h-6" />
                    Import Leads
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Export Section */}
          <div className="bg-white rounded-3xl shadow-2xl p-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-xl">
                <Download className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-black text-gray-900">Export Data</h2>
            </div>

            <div className="space-y-6">
              {/* Export Call Logs */}
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 border-2 border-green-200 hover:shadow-xl transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <FileSpreadsheet className="w-8 h-8 text-green-600" />
                  <h3 className="text-2xl font-black text-green-900">Call Logs</h3>
                </div>
                <p className="text-green-700 mb-6 font-medium">
                  Export all call logs with complete details including status, duration, and responses
                </p>
                <button
                  onClick={handleExportCallLogs}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Export Call Logs
                </button>
              </div>

              {/* Export Campaigns */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border-2 border-blue-200 hover:shadow-xl transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <FileSpreadsheet className="w-8 h-8 text-blue-600" />
                  <h3 className="text-2xl font-black text-blue-900">Campaigns</h3>
                </div>
                <p className="text-blue-700 mb-6 font-medium">
                  Export all campaigns with scripts, settings, and performance metrics
                </p>
                <button
                  onClick={handleExportCampaigns}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Export Campaigns
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Message */}
        {message && (
          <div className={`mt-8 p-6 rounded-2xl flex items-center gap-4 animate-in slide-in-from-top max-w-4xl mx-auto ${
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

        {/* Info Section */}
        <div className="mt-12 bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-10 border-2 border-gray-200">
          <h3 className="text-2xl font-black text-gray-900 mb-6">📋 Excel Format Guidelines</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-lg text-gray-900 mb-3">Required Columns for Import:</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  <span className="font-semibold">Lead Name</span> - Full name of the lead
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  <span className="font-semibold">Phone Number</span> - 10-digit mobile number
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  <span className="font-semibold">Language</span> - english/hindi/tamil/kannada
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg text-gray-900 mb-3">Tips:</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  Download template for correct format
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  Use .xlsx or .xls file format
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  Ensure phone numbers are valid
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  Select campaign before importing
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
