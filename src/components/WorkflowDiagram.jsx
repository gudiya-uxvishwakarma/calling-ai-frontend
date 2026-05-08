import { useState } from 'react';
import { FiFileText, FiServer, FiCpu, FiPhone, FiMic, FiCheckCircle, FiArrowDown, FiRefreshCw, FiZap, FiTrendingUp, FiUsers, FiGlobe } from 'react-icons/fi';

export default function WorkflowDiagram() {
  const [activeStep, setActiveStep] = useState(null);

  const steps = [
    {
      id: 1,
      title: 'Excel / Google Sheets',
      subtitle: 'Data Source',
      icon: FiFileText,
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      description: 'Import lead data with names, phone numbers, and campaign details',
      details: [
        'Upload Excel/CSV files',
        'Google Sheets integration',
        'Bulk data import',
        'Real-time sync'
      ]
    },
    {
      id: 2,
      title: 'Backend API',
      subtitle: 'Node.js Server',
      icon: FiServer,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      description: 'Process data, manage campaigns, and orchestrate calls',
      details: [
        'REST API endpoints',
        'MongoDB database',
        'Campaign management',
        'Call scheduling & queuing'
      ]
    },
    {
      id: 3,
      title: 'OpenAI',
      subtitle: 'AI Intelligence',
      icon: FiCpu,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      description: 'Generate intelligent responses and sales conversation logic',
      details: [
        'Natural language processing',
        'Dynamic script generation',
        'Context-aware responses',
        'Multi-language support'
      ]
    },
    {
      id: 4,
      title: 'Twilio / Bland.ai',
      subtitle: 'Voice Calling',
      icon: FiPhone,
      color: 'from-[#1975cf] to-[#1f3f68]',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-300',
      description: 'Make actual phone calls with AI-powered voice',
      details: [
        'Outbound calling',
        'Voice synthesis',
        'Call recording',
        'Real-time monitoring'
      ]
    },
    {
      id: 5,
      title: 'Speech APIs',
      subtitle: 'Voice ↔ Text',
      icon: FiMic,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      description: 'Convert speech to text and text to speech in real-time',
      details: [
        'Speech-to-Text (STT)',
        'Text-to-Speech (TTS)',
        'Real-time transcription',
        'Voice recognition'
      ]
    },
    {
      id: 6,
      title: 'Response Analysis',
      subtitle: 'AI Feedback',
      icon: FiCheckCircle,
      color: 'from-teal-500 to-teal-600',
      bgColor: 'bg-teal-50',
      borderColor: 'border-teal-200',
      description: 'Analyze call results and customer responses',
      details: [
        'Call outcome detection',
        'Sentiment analysis',
        'Lead scoring',
        'Callback scheduling'
      ]
    },
    {
      id: 7,
      title: 'Auto Update',
      subtitle: 'Back to Sheets',
      icon: FiRefreshCw,
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      description: 'Automatically update Google Sheets with call results',
      details: [
        'Real-time sync',
        'Call status updates',
        'Result logging',
        'Analytics dashboard'
      ]
    }
  ];

  const StepCard = ({ step, index }) => {
    const Icon = step.icon;
    const isActive = activeStep === step.id;

    return (
      <div
        className="relative group"
        onMouseEnter={() => setActiveStep(step.id)}
        onMouseLeave={() => setActiveStep(null)}
      >
        {/* Connection Line */}
        {index < steps.length - 1 && (
          <div className="absolute left-1/2 -translate-x-1/2 top-full w-0.5 h-8 bg-gradient-to-b from-[#1975cf] to-[#1f3f68] z-0"></div>
        )}

        {/* Step Card */}
        <div
          className={`
            relative bg-white rounded-2xl p-6 shadow-lg border-2 transition-all duration-300 z-10
            ${isActive ? `${step.borderColor} shadow-2xl scale-105` : 'border-gray-200 hover:border-gray-300'}
          `}
        >
          <div className="flex items-start gap-4">
            {/* Icon Section */}
            <div className="flex-shrink-0">
              {/* Step Number Badge */}
              <div className="absolute -top-3 -left-3 w-8 h-8 bg-gradient-to-br from-[#1975cf] to-[#1f3f68] rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg z-20">
                {index + 1}
              </div>

              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                <Icon className="w-8 h-8 text-white" />
              </div>
            </div>

            {/* Content Section */}
            <div className="flex-1 min-w-0">
              <div className="mb-2">
                <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                <p className="text-sm font-semibold text-[#1975cf]">{step.subtitle}</p>
              </div>
              <p className="text-sm text-gray-600 mb-3">{step.description}</p>

              {/* Details List */}
              <div className={`grid grid-cols-1 sm:grid-cols-2 gap-2 transition-all duration-300 ${isActive ? 'opacity-100' : 'opacity-70'}`}>
                {step.details.map((detail, idx) => (
                  <div key={idx} className={`flex items-start gap-2 ${step.bgColor} rounded-lg p-2`}>
                    <FiCheckCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 bg-gradient-to-br ${step.color} bg-clip-text text-transparent`} style={{WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}} />
                    <span className="text-xs text-gray-700 font-medium">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="w-full max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#1975cf] to-[#1f3f68] text-white px-6 py-2 rounded-full font-bold text-sm mb-6 shadow-lg">
            <FiZap className="w-4 h-4" />
            <span>AI-Powered Automation</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 mb-4">
            AI Calling Workflow
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Complete end-to-end automated calling system with intelligent AI conversations
          </p>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-4 shadow-lg border-2 border-gray-200">
              <div className="text-3xl font-black text-[#1975cf] mb-1">7</div>
              <div className="text-sm text-gray-600 font-semibold">Steps</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-lg border-2 border-gray-200">
              <div className="text-3xl font-black text-[#1975cf] mb-1">100%</div>
              <div className="text-sm text-gray-600 font-semibold">Automated</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-lg border-2 border-gray-200">
              <div className="text-3xl font-black text-[#1975cf] mb-1">24/7</div>
              <div className="text-sm text-gray-600 font-semibold">Available</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-lg border-2 border-gray-200">
              <div className="text-3xl font-black text-[#1975cf] mb-1">4+</div>
              <div className="text-sm text-gray-600 font-semibold">Languages</div>
            </div>
          </div>
        </div>

        {/* Workflow Steps */}
        <div className="space-y-8 mb-12">
          {steps.map((step, index) => (
            <StepCard key={step.id} step={step} index={index} />
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200 hover:border-[#1975cf] transition-all group">
            <div className="w-14 h-14 bg-gradient-to-br from-[#1975cf] to-[#1f3f68] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
              <FiTrendingUp className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">High Conversion</h3>
            <p className="text-gray-600">AI-powered conversations that understand context and respond naturally</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200 hover:border-[#1975cf] transition-all group">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
              <FiUsers className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Scale Easily</h3>
            <p className="text-gray-600">Handle thousands of calls simultaneously without human intervention</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200 hover:border-[#1975cf] transition-all group">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
              <FiGlobe className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Multi-Language</h3>
            <p className="text-gray-600">Support for English, Hindi, Tamil, Kannada and more languages</p>
          </div>
        </div>

        {/* Summary Section */}
        <div className="bg-gradient-to-br from-[#1975cf] to-[#1f3f68] rounded-3xl p-8 lg:p-12 text-white shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-black mb-4">Complete Automation</h2>
              <p className="text-blue-100 text-lg mb-6">
                From data import to call results, everything is automated and synced in real-time.
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 font-semibold">
                  ✓ Zero Manual Work
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 font-semibold">
                  ✓ Real-time Updates
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 font-semibold">
                  ✓ AI-Powered
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                  <FiFileText className="w-5 h-5" />
                  Input
                </h3>
                <ul className="space-y-2 text-blue-100 text-sm">
                  <li>• Excel/Google Sheets</li>
                  <li>• Lead data</li>
                  <li>• Campaign config</li>
                  <li>• AI scripts</li>
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                  <FiCheckCircle className="w-5 h-5" />
                  Output
                </h3>
                <ul className="space-y-2 text-blue-100 text-sm">
                  <li>• Automated calls</li>
                  <li>• AI conversations</li>
                  <li>• Call results</li>
                  <li>• Updated sheets</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 text-center">
          <button className="bg-gradient-to-r from-[#1975cf] to-[#1f3f68] text-white px-10 py-5 rounded-2xl font-black text-xl shadow-2xl hover:shadow-[#1975cf]/50 hover:scale-105 transition-all">
            Start Your AI Campaign Now
          </button>
          <p className="mt-4 text-gray-600">No credit card required • Setup in 5 minutes</p>
        </div>
      </div>
    </div>
  );
}
