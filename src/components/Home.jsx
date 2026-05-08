import { Link } from 'react-router-dom';
import { FiPhone, FiZap, FiGlobe, FiBarChart2, FiClock, FiShield, FiArrowRight, FiTrendingUp } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';

export default function Home() {
  return (
    <div className="min-h-screen w-full">
      {/* Hero Section */}
      <div className="pt-32 pb-24 px-8 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="max-w-[1920px] mx-auto relative z-10">
          <div className="text-center mb-20 animate-slide-up">
            <div className="inline-flex items-center gap-3 glass-effect px-8 py-4 rounded-full mb-10 shadow-2xl border border-purple-200">
              <HiSparkles className="w-6 h-6 text-purple-600 animate-pulse" />
              <span className="font-bold text-lg bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                AI-Powered Calling System
              </span>
            </div>
            
            <h1 className="text-8xl font-black text-gray-900 mb-10 leading-tight">
              Automate Your
              <br />
              <span className="gradient-text animate-gradient">
                Customer Calls
              </span>
            </h1>
            
            <p className="text-3xl text-gray-600 max-w-5xl mx-auto mb-14 leading-relaxed font-medium">
              AI-powered calling engine that handles conversations in multiple languages, 
              tracks results in real-time, and automates follow-ups intelligently.
            </p>
            
            <div className="flex gap-8 justify-center">
              <Link
                to="/signup"
                className="group relative flex items-center gap-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-12 py-6 rounded-3xl font-black text-2xl shadow-2xl hover:shadow-purple-500/50 transform hover:-translate-y-2 transition-all btn-ripple overflow-hidden"
              >
                <span className="relative z-10">Get Started Free</span>
                <FiArrowRight className="w-7 h-7 relative z-10 group-hover:translate-x-2 transition-transform" />
              </Link>
              <Link
                to="/login"
                className="flex items-center gap-4 glass-effect text-gray-700 px-12 py-6 rounded-3xl font-black text-2xl border-2 border-gray-200 hover:border-purple-600 hover:text-purple-600 hover:shadow-2xl transform hover:-translate-y-2 transition-all"
              >
                Login
              </Link>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto mb-24">
            {[
              { icon: FiPhone, label: 'Calls Made', value: '10K+', color: 'from-purple-500 to-purple-600', delay: '0s' },
              { icon: FiTrendingUp, label: 'Success Rate', value: '85%', color: 'from-green-500 to-green-600', delay: '0.1s' },
              { icon: FiGlobe, label: 'Languages', value: '4', color: 'from-blue-500 to-blue-600', delay: '0.2s' },
              { icon: FiClock, label: 'Available', value: '24/7', color: 'from-orange-500 to-orange-600', delay: '0.3s' }
            ].map((stat, index) => (
              <div 
                key={index}
                className="glass-effect rounded-3xl p-10 shadow-2xl hover:shadow-purple-500/30 transition-all transform hover:-translate-y-3 card-hover animate-slide-up"
                style={{ animationDelay: stat.delay }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className={`p-5 bg-gradient-to-br ${stat.color} rounded-3xl shadow-xl`}>
                    <stat.icon className="w-10 h-10 text-white" />
                  </div>
                  <span className="text-6xl font-black text-gray-900">{stat.value}</span>
                </div>
                <p className="text-gray-600 font-bold text-xl">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 px-8 relative">
        <div className="max-w-[1920px] mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-7xl font-black text-gray-900 mb-8">
              Powerful Features
            </h2>
            <p className="text-2xl text-gray-600 max-w-4xl mx-auto font-medium">
              Everything you need to automate your calling campaigns
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { icon: FiPhone, title: 'AI Conversations', desc: 'Natural AI-powered conversations that understand context and respond intelligently in multiple languages.', color: 'from-purple-500 to-purple-600', bg: 'from-purple-50 to-purple-100' },
              { icon: FiBarChart2, title: 'Real-time Analytics', desc: 'Monitor live calls, track performance metrics, and get instant insights into campaign effectiveness.', color: 'from-blue-500 to-blue-600', bg: 'from-blue-50 to-blue-100' },
              { icon: FiZap, title: 'Auto Follow-ups', desc: 'Intelligent follow-up system that automatically retries, schedules callbacks, and manages leads.', color: 'from-green-500 to-green-600', bg: 'from-green-50 to-green-100' },
              { icon: FiGlobe, title: 'Multi-language', desc: 'Support for Hindi, English, Tamil, and Kannada with automatic language detection and response.', color: 'from-orange-500 to-orange-600', bg: 'from-orange-50 to-orange-100' },
              { icon: FiClock, title: 'Smart Scheduling', desc: 'Configure calling hours, retry logic, and timing preferences for optimal results.', color: 'from-pink-500 to-pink-600', bg: 'from-pink-50 to-pink-100' },
              { icon: FiShield, title: 'Secure & Reliable', desc: 'Enterprise-grade security with encrypted data storage and reliable call delivery.', color: 'from-indigo-500 to-indigo-600', bg: 'from-indigo-50 to-indigo-100' }
            ].map((feature, index) => (
              <div 
                key={index}
                className={`group glass-effect bg-gradient-to-br ${feature.bg} rounded-3xl p-12 shadow-2xl hover:shadow-purple-500/30 transition-all transform hover:-translate-y-4 border-2 border-white/50 card-hover animate-slide-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${feature.color} rounded-3xl flex items-center justify-center mb-8 shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                  <feature.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-black text-gray-900 mb-5">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-xl font-medium">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-24 px-8 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 animate-gradient"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
        </div>

        {/* Particles Effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full opacity-10 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 10}s`
              }}
            ></div>
          ))}
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="glass-effect bg-white/10 backdrop-blur-xl rounded-[3rem] p-20 text-center text-white shadow-2xl border border-white/20 transform hover:scale-105 transition-all duration-500 animate-pulse-glow">
            <div className="mb-8 animate-float">
              <HiSparkles className="w-20 h-20 mx-auto mb-6 text-yellow-300 animate-pulse" />
            </div>
            <h2 className="text-7xl font-black mb-8 leading-tight animate-slide-up">
              Ready to Get Started?
            </h2>
            <p className="text-3xl mb-12 text-blue-500 font-medium animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Create your first AI calling campaign in minutes
            </p>
            <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <Link
                to="/signup"
                className="inline-flex items-center gap-4 bg-gradient-to-r from-white to-blue-50 text-purple-600 px-14 py-7 rounded-3xl font-black text-2xl shadow-2xl hover:shadow-white/50 transform hover:-translate-y-3 hover:scale-110 transition-all duration-300 btn-ripple overflow-hidden group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                <span className="relative z-10 group-hover:scale-110 transition-transform duration-300">Get Started Now</span>
                <FiArrowRight className="w-8 h-8 relative z-10 group-hover:translate-x-3 group-hover:scale-125 transition-all duration-300" />
              </Link>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-yellow-300 rounded-full blur-3xl opacity-10 animate-pulse"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-pink-300 rounded-full blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
