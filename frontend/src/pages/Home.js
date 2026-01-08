import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, Wifi, ArrowRight, Facebook, Twitter, Instagram, Mail } from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Home() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await axios.get(`${API}/settings`);
      setSettings(response.data);
    } catch (error) {
      console.error('Failed to load settings:', error);
    }
  };

  const networks = [
    {
      id: 'mtn',
      name: 'MTN Ghana',
      color: '#FFCC00',
      gradientFrom: '#FFCC00',
      gradientTo: '#FFB700',
      textColor: '#000000'
    },
    {
      id: 'telecel',
      name: 'Telecel Ghana',
      color: '#E60000',
      gradientFrom: '#E60000',
      gradientTo: '#CC0000',
      textColor: '#FFFFFF'
    },
    {
      id: 'airteltigo',
      name: 'AirtelTigo',
      color: '#003399',
      gradientFrom: '#0055CC',
      gradientTo: '#CC0066',
      textColor: '#FFFFFF'
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#001a4d] via-[#002266] to-[#001133]">
        {/* Animated Network Lines */}
        <div className="absolute inset-0 opacity-30">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="glow1" cx="50%" cy="50%" r="50%">
                <stop offset="0%" style={{ stopColor: '#00BFFF', stopOpacity: 0.8 }} />
                <stop offset="100%" style={{ stopColor: '#00BFFF', stopOpacity: 0 }} />
              </radialGradient>
              <radialGradient id="glow2" cx="50%" cy="50%" r="50%">
                <stop offset="0%" style={{ stopColor: '#1E90FF', stopOpacity: 0.6 }} />
                <stop offset="100%" style={{ stopColor: '#1E90FF', stopOpacity: 0 }} />
              </radialGradient>
            </defs>
            <circle cx="20%" cy="30%" r="150" fill="url(#glow1)" className="animate-pulse" style={{ animationDuration: '3s' }} />
            <circle cx="80%" cy="60%" r="200" fill="url(#glow2)" className="animate-pulse" style={{ animationDuration: '4s' }} />
            <circle cx="50%" cy="80%" r="180" fill="url(#glow1)" className="animate-pulse" style={{ animationDuration: '3.5s' }} />
            <circle cx="15%" cy="70%" r="120" fill="url(#glow2)" className="animate-pulse" style={{ animationDuration: '4.5s' }} />
            <circle cx="85%" cy="20%" r="140" fill="url(#glow1)" className="animate-pulse" style={{ animationDuration: '3.8s' }} />
          </svg>
        </div>

        {/* Network Grid Pattern */}
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto w-full">
          {/* Hero Text */}
          <div className="text-center mb-16">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Buy Mobile <span className="text-white">Data</span><br />
              <span className="italic bg-gradient-to-r from-[#00BFFF] via-[#1E90FF] to-[#4169E1] bg-clip-text text-transparent">
                Instantly
              </span> in Ghana
            </h1>
            <p className="text-xl text-slate-300 mt-6">
              Fast • Secure • Trusted by 50,000+ Customers
            </p>
          </div>

          {/* Network Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-20">
            {networks.map((network) => (
              <div
                key={network.id}
                data-testid={`network-card-${network.id}`}
                onClick={() => navigate(`/bundles/${network.id}`)}
                className="group relative overflow-hidden rounded-3xl p-8 h-72 flex flex-col justify-between cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                style={{
                  background: network.id === 'airteltigo' 
                    ? `linear-gradient(135deg, ${network.gradientFrom} 0%, ${network.gradientTo} 100%)`
                    : network.color
                }}
              >
                {/* Icon */}
                <div className="flex justify-center items-center">
                  <div 
                    className="w-24 h-24 rounded-full flex items-center justify-center backdrop-blur-sm"
                    style={{
                      backgroundColor: network.id === 'mtn' ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.2)'
                    }}
                  >
                    <Wifi className="w-12 h-12" style={{ color: network.textColor }} />
                  </div>
                </div>

                {/* Network Name */}
                <div className="text-center">
                  <h3 
                    className="text-3xl font-bold mb-4"
                    style={{ color: network.textColor }}
                  >
                    {network.name}
                  </h3>
                  <button
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all group-hover:gap-4"
                    style={{
                      backgroundColor: network.id === 'mtn' ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.2)',
                      color: network.textColor
                    }}
                  >
                    View Bundles
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-3xl"></div>
              </div>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="max-w-6xl mx-auto px-4 pb-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all">
                <div className="flex justify-center mb-4">
                  <svg className="w-16 h-16 text-[#10B981]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-2">Instant</h3>
                <p className="text-lg text-[#0F172A]">Delivery</p>
              </div>

              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all">
                <div className="flex justify-center mb-4">
                  <svg className="w-16 h-16 text-[#10B981]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-2">Secure</h3>
                <p className="text-lg text-[#0F172A]">Payment</p>
              </div>

              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all">
                <div className="flex justify-center mb-4">
                  <svg className="w-16 h-16 text-[#10B981]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-2">24/7</h3>
                <p className="text-lg text-[#0F172A]">Support</p>
              </div>

              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all">
                <div className="flex justify-center mb-4">
                  <svg className="w-16 h-16 text-[#10B981]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-2">All</h3>
                <p className="text-lg text-[#0F172A]">Networks</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* About Section */}
            <div>
              <h3 className="text-xl font-bold mb-4">Ghana Data Store</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Your trusted partner for instant mobile data bundles across all major networks in Ghana. Fast, secure, and reliable.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="/bundles/mtn" className="hover:text-[#FFCC00] transition-colors">MTN Bundles</a></li>
                <li><a href="/bundles/telecel" className="hover:text-[#E60000] transition-colors">Telecel Bundles</a></li>
                <li><a href="/bundles/airteltigo" className="hover:text-[#003399] transition-colors">AirtelTigo Bundles</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-bold mb-4">Support</h3>
              <ul className="space-y-2 text-slate-400">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <a href={`tel:${settings?.support_phone || '+233200000000'}`} className="hover:text-white transition-colors">
                    {settings?.support_phone || '+233 20 000 0000'}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <a href="mailto:support@ghanadatastore.com" className="hover:text-white transition-colors">
                    support@ghanadatastore.com
                  </a>
                </li>
                {settings?.whatsapp_link && (
                  <li>
                    <a href={settings.whatsapp_link} target="_blank" rel="noopener noreferrer" className="text-[#10B981] hover:text-[#059669] transition-colors">
                      WhatsApp Support →
                    </a>
                  </li>
                )}
              </ul>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-lg font-bold mb-4">Connect With Us</h3>
              <div className="flex gap-4">
                {settings?.facebook_url && (
                  <a
                    href={settings.facebook_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-[#1877F2] transition-colors"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                )}
                {settings?.twitter_url && (
                  <a
                    href={settings.twitter_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-[#1DA1F2] transition-colors"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                )}
                <a
                  href="#"
                  className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-gradient-to-r hover:from-[#F58529] hover:to-[#C13584] transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
              <p className="text-slate-400 text-sm mt-4">
                Follow us for updates, promotions, and data bundle deals!
              </p>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © 2025 Ghana Data Bundle Store. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-slate-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
